package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.CounterPaymentRequest;
import com.quyen.bus_ticket_be.dto.request.VnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.PaymentResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.PaymentRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import com.quyen.bus_ticket_be.service.PaymentService;
import com.quyen.bus_ticket_be.service.TicketService;
import com.quyen.bus_ticket_be.config.VnpayConfig;
import jakarta.persistence.criteria.Predicate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final TripSeatRepository tripSeatRepository;
    private final TicketService ticketService;
    private final VnpayConfig vnpayConfig;

    @Override
    @Transactional(readOnly = true)
    public Page<PaymentResponse> getPayments(int page, int size, String keyword, UUID bookingId,
                                             PaymentMethod method, PaymentProvider provider, PaymentStatus status,
                                             LocalDateTime createdDateFrom, LocalDateTime createdDateTo) {
        
        // Sort newest payments first by default: createdAt DESC
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));

        Specification<Payment> spec = (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (keyword != null && !keyword.trim().isEmpty()) {
                String kw = "%" + keyword.trim().toLowerCase() + "%";
                Predicate codeMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("code")), kw);
                Predicate transactionRefMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("transactionRef")), kw);
                Predicate bookingCodeMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("booking").get("code")), kw);
                Predicate customerNameMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("booking").get("customerName")), kw);
                Predicate customerPhoneMatch = criteriaBuilder.like(criteriaBuilder.lower(root.get("booking").get("customerPhone")), kw);
                predicates.add(criteriaBuilder.or(codeMatch, transactionRefMatch, bookingCodeMatch, customerNameMatch, customerPhoneMatch));
            }

            if (bookingId != null) {
                predicates.add(criteriaBuilder.equal(root.get("booking").get("id"), bookingId));
            }

            if (method != null) {
                predicates.add(criteriaBuilder.equal(root.get("method"), method));
            }

            if (provider != null) {
                predicates.add(criteriaBuilder.equal(root.get("provider"), provider));
            }

            if (status != null) {
                predicates.add(criteriaBuilder.equal(root.get("status"), status));
            }

            if (createdDateFrom != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("createdAt"), createdDateFrom));
            }

            if (createdDateTo != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("createdAt"), createdDateTo));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };

        return paymentRepository.findAll(spec, pageable).map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(UUID id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PAYMENT_NOT_FOUND));
        return mapToResponse(payment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentsByBooking(UUID bookingId) {
        return paymentRepository.findByBookingId(bookingId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public PaymentResponse confirmCounterPayment(CounterPaymentRequest request) {
        // 1. Load Booking from database
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));

        // 2. Booking Protection Rules
        if (booking.getStatus() == BookingStatus.CANCELLED || booking.getStatus() == BookingStatus.EXPIRED) {
            throw new AppException(ErrorCode.BOOKING_NOT_PAYABLE);
        }
        if (booking.getStatus() == BookingStatus.PAID) {
            throw new AppException(ErrorCode.PAYMENT_ALREADY_SUCCESS);
        }

        // 3. Validate payment method (only allow CASH or BANK_TRANSFER for counter)
        if (request.getMethod() != PaymentMethod.CASH && request.getMethod() != PaymentMethod.BANK_TRANSFER) {
            throw new AppException(ErrorCode.INVALID_PAYMENT_METHOD);
        }

        // 4. Validate amount equals booking.totalAmount
        if (booking.getTotalAmount() == null || request.getAmount() == null ||
                booking.getTotalAmount().compareTo(request.getAmount()) != 0) {
            throw new AppException(ErrorCode.PAYMENT_AMOUNT_MISMATCH);
        }

        // 5. Check if booking already has any SUCCESS payment to prevent double billing
        if (paymentRepository.existsByBookingIdAndStatus(booking.getId(), PaymentStatus.SUCCESS)) {
            throw new AppException(ErrorCode.PAYMENT_ALREADY_SUCCESS);
        }

        // 6. Create new Payment entity
        Payment payment = Payment.builder()
                .code(generatePaymentCode())
                .booking(booking)
                .amount(request.getAmount())
                .method(request.getMethod())
                .provider(PaymentProvider.COUNTER) // Auto-set
                .status(PaymentStatus.SUCCESS)      // Auto-set
                .paidAt(LocalDateTime.now())       // Auto-set to now
                .transactionRef(request.getTransactionRef())
                .note(request.getNote())
                .build();

        // 7. Update booking status
        booking.setStatus(BookingStatus.PAID);

        // 8. TripSeat Protection: Fetch all booking seats and transition HOLDING -> BOOKED
        List<BookingSeat> bookingSeats = bookingSeatRepository.findByBookingId(booking.getId());
        for (BookingSeat bs : bookingSeats) {
            TripSeat ts = bs.getTripSeat();
            if (ts != null) {
                if (ts.getStatus() == TripSeatStatus.HOLDING) {
                    ts.setStatus(TripSeatStatus.BOOKED);
                    tripSeatRepository.save(ts);
                }
                // Never modify other statuses (AVAILABLE, BLOCKED, BOOKED)
            }
        }

        // 9. Save and commit
        bookingRepository.save(booking);
        Payment savedPayment = paymentRepository.save(payment);

        // 10. Generate tickets automatically under the active transaction scope
        ticketService.generateTicketsForBooking(booking.getId());

        return mapToResponse(savedPayment);
    }

    @Override
    @Transactional
    public VnpayCreateResponse createVnpayPayment(VnpayCreateRequest request) {
        log.info("createVnpayPayment request received for bookingId: {}", request.getBookingId());
        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));

        log.info("Booking found. Status: {}, TotalAmount: {}", booking.getStatus(), booking.getTotalAmount());

        if (booking.getStatus() == BookingStatus.CANCELLED || booking.getStatus() == BookingStatus.EXPIRED) {
            throw new AppException(ErrorCode.BOOKING_NOT_PAYABLE);
        }
        if (booking.getStatus() == BookingStatus.PAID) {
            throw new AppException(ErrorCode.PAYMENT_ALREADY_SUCCESS);
        }

        // Create pending payment as token generation placeholder
        Payment payment = Payment.builder()
                .code(generatePaymentCode())
                .booking(booking)
                .amount(booking.getTotalAmount())
                .method(PaymentMethod.VNPAY)
                .provider(PaymentProvider.VNPAY)
                .status(PaymentStatus.PENDING)
                .note("Khởi tạo thanh toán trực tuyến qua cổng VNPay")
                .build();

        Payment savedPayment = paymentRepository.save(payment);
        log.info("Saved pending payment with ID: {}, Code: {}", savedPayment.getId(), savedPayment.getCode());

        long amount = booking.getTotalAmount().multiply(new BigDecimal(100)).longValue();
        String vnp_TxnRef = savedPayment.getCode();
        String vnp_IpAddr = "127.0.0.1"; // Default or get from request context
        String vnp_TmnCode = vnpayConfig.getTmnCode();
        log.info("Generating VNPay params. TmnCode: {}, ReturnUrl: {}, PayUrl: {}", vnp_TmnCode, vnpayConfig.getReturnUrl(), vnpayConfig.getPayUrl());

        Map<String, String> vnp_Params = new HashMap<>();
        vnp_Params.put("vnp_Version", "2.1.0");
        vnp_Params.put("vnp_Command", "pay");
        vnp_Params.put("vnp_TmnCode", vnp_TmnCode);
        vnp_Params.put("vnp_Amount", String.valueOf(amount));
        vnp_Params.put("vnp_CurrCode", "VND");
        vnp_Params.put("vnp_TxnRef", vnp_TxnRef);
        vnp_Params.put("vnp_OrderInfo", "Thanh toan don hang " + booking.getCode());
        vnp_Params.put("vnp_OrderType", "other");
        vnp_Params.put("vnp_Locale", "vn");
        vnp_Params.put("vnp_ReturnUrl", vnpayConfig.getReturnUrl());
        vnp_Params.put("vnp_IpAddr", vnp_IpAddr);

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
        String vnp_CreateDate = LocalDateTime.now().format(formatter);
        vnp_Params.put("vnp_CreateDate", vnp_CreateDate);
        String vnp_ExpireDate = LocalDateTime.now().plusMinutes(15).format(formatter);
        vnp_Params.put("vnp_ExpireDate", vnp_ExpireDate);

        // Build URL
        List<String> fieldNames = new ArrayList<>(vnp_Params.keySet());
        Collections.sort(fieldNames);
        StringBuilder hashData = new StringBuilder();
        StringBuilder query = new StringBuilder();
        Iterator<String> itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = itr.next();
            String fieldValue = vnp_Params.get(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                try {
                    hashData.append(fieldName);
                    hashData.append('=');
                    hashData.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                    query.append(URLEncoder.encode(fieldName, StandardCharsets.US_ASCII.toString()));
                    query.append('=');
                    query.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                    if (itr.hasNext()) {
                        query.append('&');
                        hashData.append('&');
                    }
                } catch (Exception e) {
                    log.error("URL encode error", e);
                }
            }
        }
        String queryUrl = query.toString();
        log.info("VNPay hash data: {}", hashData.toString());
        String vnp_SecureHash = VnpayConfig.hmacSHA512(vnpayConfig.getHashSecret(), hashData.toString());
        log.info("Generated SecureHash: {}", vnp_SecureHash);
        queryUrl += "&vnp_SecureHash=" + vnp_SecureHash;
        String paymentUrl = vnpayConfig.getPayUrl() + "?" + queryUrl;
        log.info("Final Payment URL generated successfully.");

        return VnpayCreateResponse.builder()
                .paymentId(savedPayment.getId())
                .paymentUrl(paymentUrl)
                .paymentCode(savedPayment.getCode())
                .status(savedPayment.getStatus())
                .build();
    }

    @Override
    @Transactional
    public PaymentResponse processVnpayReturn(Map<String, String> vnpayParams) {
        String vnp_SecureHash = vnpayParams.get("vnp_SecureHash");
        if (vnp_SecureHash == null) {
            throw new AppException(ErrorCode.VNPAY_HASH_INVALID); // Define or use generic, we will throw runtime for now or map to generic
        }

        // Remove hash from params for signature verification
        Map<String, String> signParams = new HashMap<>();
        for (Map.Entry<String, String> entry : vnpayParams.entrySet()) {
            if (entry.getValue() != null && entry.getValue().length() > 0 && !entry.getKey().startsWith("vnp_SecureHash")) {
                signParams.put(entry.getKey(), entry.getValue());
            }
        }

        List<String> fieldNames = new ArrayList<>(signParams.keySet());
        Collections.sort(fieldNames);
        StringBuilder hashData = new StringBuilder();
        Iterator<String> itr = fieldNames.iterator();
        while (itr.hasNext()) {
            String fieldName = itr.next();
            String fieldValue = signParams.get(fieldName);
            if ((fieldValue != null) && (fieldValue.length() > 0)) {
                try {
                    hashData.append(fieldName);
                    hashData.append('=');
                    hashData.append(URLEncoder.encode(fieldValue, StandardCharsets.US_ASCII.toString()));
                    if (itr.hasNext()) {
                        hashData.append('&');
                    }
                } catch (Exception e) {
                    log.error("URL encode error", e);
                }
            }
        }

        String secureHash = VnpayConfig.hmacSHA512(vnpayConfig.getHashSecret(), hashData.toString());
        if (!secureHash.equals(vnp_SecureHash)) {
            throw new AppException(ErrorCode.VNPAY_HASH_INVALID); // Signature mismatch
        }

        String paymentCode = vnpayParams.get("vnp_TxnRef");
        Payment payment = paymentRepository.findByCode(paymentCode)
                .orElseThrow(() -> new AppException(ErrorCode.PAYMENT_NOT_FOUND));

        // Idempotency check
        if (payment.getStatus() == PaymentStatus.SUCCESS || payment.getStatus() == PaymentStatus.FAILED) {
            return mapToResponse(payment);
        }

        String responseCode = vnpayParams.get("vnp_ResponseCode");
        Booking booking = payment.getBooking();

        if ("00".equals(responseCode)) {
            payment.setStatus(PaymentStatus.SUCCESS);
            payment.setPaidAt(LocalDateTime.now());
            payment.setTransactionRef(vnpayParams.get("vnp_TransactionNo"));
            paymentRepository.save(payment);

            if (booking.getStatus() != BookingStatus.PAID) {
                booking.setStatus(BookingStatus.PAID);
                bookingRepository.save(booking);

                // Update TripSeats
                List<BookingSeat> bookingSeats = bookingSeatRepository.findByBookingId(booking.getId());
                for (BookingSeat bs : bookingSeats) {
                    TripSeat ts = bs.getTripSeat();
                    if (ts != null && ts.getStatus() == TripSeatStatus.HOLDING) {
                        ts.setStatus(TripSeatStatus.BOOKED);
                        tripSeatRepository.save(ts);
                    }
                }
                
                // Generate Tickets
                ticketService.generateTicketsForBooking(booking.getId());
            }
        } else {
            payment.setStatus(PaymentStatus.FAILED);
            payment.setNote("VNPay Response Code: " + responseCode);
            paymentRepository.save(payment);
            // On VNPay failure, keep Booking as PENDING_PAYMENT as requested
            // so user can retry payment. 
        }

        return mapToResponse(payment);
    }

    private String generatePaymentCode() {
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        long count = paymentRepository.countByCreatedAtBetween(startOfDay, endOfDay);
        long sequence = count + 1;
        String datePart = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));

        String code;
        do {
            code = String.format("PAY-%s-%04d", datePart, sequence);
            sequence++;
        } while (paymentRepository.existsByCode(code));

        return code;
    }

    private PaymentResponse mapToResponse(Payment payment) {
        Booking booking = payment.getBooking();
        return PaymentResponse.builder()
                .id(payment.getId())
                .code(payment.getCode())
                .bookingId(booking != null ? booking.getId() : null)
                .bookingCode(booking != null ? booking.getCode() : null)
                .customerName(booking != null ? booking.getCustomerName() : null)
                .customerPhone(booking != null ? booking.getCustomerPhone() : null)
                .amount(payment.getAmount())
                .method(payment.getMethod())
                .methodLabel(mapMethodLabel(payment.getMethod()))
                .provider(payment.getProvider())
                .providerLabel(mapProviderLabel(payment.getProvider()))
                .status(payment.getStatus())
                .statusLabel(mapStatusLabel(payment.getStatus()))
                .transactionRef(payment.getTransactionRef())
                .paidAt(payment.getPaidAt())
                .note(payment.getNote())
                .createdAt(payment.getCreatedAt())
                .updatedAt(payment.getUpdatedAt())
                .bookingStatus(booking != null && booking.getStatus() != null ? booking.getStatus().name() : null)
                .bookingType(booking != null && booking.getBookingType() != null ? booking.getBookingType().name() : null)
                .tripCode(booking != null && booking.getTrip() != null ? booking.getTrip().getCode() : null)
                .routeName(booking != null && booking.getTrip() != null && booking.getTrip().getRoute() != null ?
                        booking.getTrip().getRoute().getName() : null)
                .build();
    }

    private String mapMethodLabel(PaymentMethod method) {
        if (method == null) return null;
        switch (method) {
            case CASH: return "Tiền mặt";
            case BANK_TRANSFER: return "Chuyển khoản ngân hàng";
            case VNPAY: return "Thanh toán VNPay";
            default: return method.name();
        }
    }

    private String mapProviderLabel(PaymentProvider provider) {
        if (provider == null) return null;
        switch (provider) {
            case COUNTER: return "Tại quầy";
            case VNPAY: return "Cổng VNPay";
            default: return provider.name();
        }
    }

    private String mapStatusLabel(PaymentStatus status) {
        if (status == null) return null;
        switch (status) {
            case PENDING: return "Chờ thanh toán";
            case SUCCESS: return "Thành công";
            case FAILED: return "Thất bại";
            case CANCELLED: return "Đã hủy";
            default: return status.name();
        }
    }
}
