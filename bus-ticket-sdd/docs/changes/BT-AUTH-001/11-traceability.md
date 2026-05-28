# 🔗 Traceability Matrix: BT-AUTH-001

---

## 1. Requirements to Implementation (R2I)

| Req ID | Requirement | Spec Section | Implementation Artifacts |
|--------|-------------|--------------|-------------------------|
| **REQ-AUTH-01** | User Registration | Section 2 | `AuthController.register`, `User.java`, `UserRepository` |
| **REQ-AUTH-02** | User Login (JWT) | Section 2 | `AuthController.login`, `AuthService.java`, `JwtService` |
| **REQ-AUTH-03** | Stateless Authentication | Section 1 | `JwtAuthenticationFilter`, `SecurityConfig.java` |
| **REQ-AUTH-04** | Role-based Access | Section 3 | `Role.java`, `SecurityConfig.java` |
| **REQ-AUTH-05** | Sensitive Data Protection | Section 3 | `UserResponseDTO` (excluding password) |
| **REQ-AUTH-06** | Get Current User Info | Section 2 | `AuthController.me`, `AuthService.getCurrentUser` |

---

## 2. Specification to Verification (S2V)

| Spec Section | Validation Scenario | Status | Evidence |
|--------------|---------------------|--------|----------|
| Section 2 | Register Success / Duplicate | ✅ PASS | `10-test-results.md` (TC-01, TC-02) |
| Section 2 | Login Success / Auth Failure | ✅ PASS | `10-test-results.md` (TC-03, TC-04) |
| Section 1 | JWT Lifecycle & Security | ✅ PASS | `10-test-results.md` (Section 3) |
| Section 3 | Protected Endpoint Access | ✅ PASS | `10-test-results.md` (TC-05, TC-06) |
| Section 3 | Data Exposure Check | ✅ PASS | `10-test-results.md` (Section 3) |

---

## 3. Implementation Log & Compliance

- **BCrypt Hashing**: All passwords stored are hashed using BCrypt. No raw passwords hit the database.
- **JWT Standards**: Follows RFC 7519. Secret key is externally managed via environment variables.
- **API Consistency**: All responses wrapped in `ApiResponse<T>` to maintain frontend compatibility.
- **Traceability Status**: 100% of defined requirements in `02-spec.md` are covered by tests in `10-test-results.md`.
