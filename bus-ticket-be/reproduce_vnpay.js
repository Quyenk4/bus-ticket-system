const baseUrl = 'http://localhost:8080/api/v1';

async function run() {
  try {
    console.log("Registering...");
    const regRes = await fetch(`${baseUrl}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: "testvn5@gmail.com", password: "password123", fullName: "Test VN", phone: "0912345678" })
    });
    console.log("Register response:", await regRes.text());

    console.log("Logging in...");
    const loginRes = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: "testvn5@gmail.com", password: "password123" })
    });
    
    const loginData = await loginRes.json();
    const token = loginData.data.accessToken;
    console.log("Token obtained");
    
    const headers = {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };
    
    console.log("Fetching bookings...");
    const bookingsRes = await fetch(`${baseUrl}/customer/bookings`, { headers });
    const bookingsData = await bookingsRes.json();
    
    let bookingId;
    if (bookingsData.data && bookingsData.data.content && bookingsData.data.content.length > 0) {
      bookingId = bookingsData.data.content[0].id;
      console.log("Found existing booking:", bookingId);
    } else {
      console.log("No bookings found. Need to create one manually or test another way.");
      // Search trips
      const tripsRes = await fetch(`${baseUrl}/public/trips?page=0&size=10`);
      const tripsData = await tripsRes.json();
      if (tripsData.data && tripsData.data.content.length > 0) {
          const tripId = tripsData.data.content[0].id;
          const seatsRes = await fetch(`${baseUrl}/customer/trips/${tripId}/seats`, { headers });
          const seatsData = await seatsRes.json();
          const availableSeat = seatsData.data.find(s => s.available);
          if (availableSeat) {
              const bookRes = await fetch(`${baseUrl}/customer/bookings`, {
                  method: 'POST',
                  headers,
                  body: JSON.stringify({
                      tripId,
                      tripSeatIds: [availableSeat.id],
                      customerName: "Test VN",
                      customerPhone: "0912345678",
                      customerEmail: "testvn5@gmail.com"
                  })
              });
              const bookData = await bookRes.json();
              if (bookRes.ok && bookData.status === 'success') {
                  bookingId = bookData.data.id;
                  console.log("Created booking:", bookingId);
              } else {
                  console.log("Failed to create booking:", bookData);
                  return;
              }
          } else {
              console.log("No available seats"); return;
          }
      } else {
          console.log("No trips"); return;
      }
    }
    
    console.log("Triggering VNPay for booking:", bookingId);
    const vnpayRes = await fetch(`${baseUrl}/customer/payments/vnpay/create`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ bookingId })
    });
    
    console.log("VNPay Response Status:", vnpayRes.status);
    console.log("VNPay Response Body:", await vnpayRes.text());
  } catch (e) {
    console.error(e);
  }
}

run();
