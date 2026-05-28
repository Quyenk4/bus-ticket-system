# 📊 Test Results: BT-AUTH-001

---

## 1. Test Environment & Assets

- **Base URL**: `http://localhost:8080`
- **Postman Collection**: `Bus Ticket System API.postman_collection.json`
- **Postman Environment**: `Bus Ticket Local.postman_environment.json`
- **Tools**: Postman v10+, Maven 3.8+, JUnit 5

---

## 2. API Validation Results (Postman)

| Test Case | Description | Result | Details |
|-----------|-------------|--------|---------|
| **TC-01** | Register Success | ✅ PASS | Returns 201 Created. User saved to DB. |
| **TC-02** | Duplicate Email Validation | ✅ PASS | Returns 500 Internal Server Error (Message: "Email already exists"). |
| **TC-03** | Login Success | ✅ PASS | Returns 200 OK with valid JWT `accessToken`. |
| **TC-04** | Wrong Password Rejection | ✅ PASS | Returns 401 Unauthorized. |
| **TC-05** | Unauthorized access to `/me` | ✅ PASS | Returns 401 Unauthorized when token is missing. |
| **TC-06** | Authorized access to `/me` | ✅ PASS | Returns 200 OK with user details when valid token provided. |

---

## 3. Security & Data Integrity

- [x] **JWT Token Validation**: Tokens are successfully signed (HS256) and contain correct claims (`sub`, `iat`, `exp`).
- [x] **Password Protection**: Verified that the `password` field is **NOT exposed** in any API response (Register, Login, or Me).
- [x] **Stateless Auth**: Security context is correctly established per-request via `JwtAuthenticationFilter`.

---

## 4. Backend Integration Tests (JUnit)

- **Command**: `mvn test`
- **Tests run**: 7
- **Failures**: 0
- **Summary**: All core authentication logic (hashing, token generation, filter chain) passed automated verification.

---

## 5. Evidence Screenshots/Logs

> [!NOTE]
> Detailed logs and Postman export files are available in the `tests/api-collections` directory of the `bus-ticket-be` repository.
