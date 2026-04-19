# Test Cases: User Management API

## 1. Functional Test Cases

| Test Case ID | Title | Preconditions | Steps | Expected Result | Priority | Test Data |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AUTH-01** | Login Success | Valid credentials | 1. Send `POST /login.php` with valid email/password. | Returns `200 OK` and a `token`. | High | `admin@example.com` / `password` |
| **AUTH-02** | Login Failure - Invalid Password | Registered email | 1. Send `POST /login.php` with incorrect password. | Returns `401 Unauthorized`. | High | `admin@example.com` / `wrong` |
| **AUTH-03** | Login Failure - Unregistered Email | None | 1. Send `POST /login.php` with unregistered email. | Returns `401 Unauthorized`. | Medium | `nonexistent@test.com` |
| **USER-01** | Create User Success (Admin) | Admin token | 1. Send `POST /users.php` with full user details. | Returns `201 Created` and user info. | High | `{ "name": "Test User", "role": "user" ... }` |
| **USER-02** | Create User Failure (Non-Admin) | Regular user token | 1. Login as regular user.<br>2. Attempt `POST /users.php`. | Returns `403 Forbidden`. | High | Regular User Token |
| **USER-03** | Get All Users (Admin) | Admin token | 1. Send `GET /users.php` with admin token. | Returns `200 OK` with list of users. | High | Admin Token |
| **USER-04** | Update User Success | Admin token / User own ID | 1. Send `PUT /users.php` with matching ID. | Returns `200 OK` with updated status. | High | `{ "id": 2, "name": "Updated" }` |
| **USER-05** | Delete User Success (Admin) | Admin token | 1. Send `DELETE /users.php` with valid user ID. | Returns `200 OK`. | High | `{ "id": 3 }` |
| **PROF-01** | Get Self Profile | Valid token | 1. Send `GET /profile.php`. | Returns `200 OK` with current user details. | High | Valid Token |
| **PROF-02** | Update Self Profile | Valid token | 1. Send `PUT /profile.php` with new hobbies/avatar. | Returns `200 OK` and updated profile. | High | `{ "hobbies": "Coding" }` |
| **SYS-01** | Database Reset (Admin) | Admin token | 1. Send `POST /reset.php`. | Returns `200 OK`, DB restored to seed data. | Medium | Admin Token |

---

## 2. Performance Test Cases

| Test Case ID | Scenario Description | Type | Concurrent Users / Request Rate | Duration | Steps | Expected Result | Metrics to Monitor |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **PERF-01** | Normal Load Test - Get Users | Load | 10 Users / 5 RPS | 5 mins | 1. Keep fetching `/users.php`. | Response time < 500ms, 99.9% Success rate. | Latency, CPU |
| **PERF-02** | Stress Test - Login | Stress | 50 -> 200 Users | 10 mins | 1. Gradually increase login requests. | Identify breaking point (> 2s response). | Error rate, Memory leakage |
| **PERF-03** | Spike Test - Profile Update | Spike | 0 -> 100 Users in 10s | 2 mins | 1. Sudden surge in profile updates. | System remains stable, no 503 errors. | DB Connection pool |
| **PERF-04** | Endurance Test - CRUD Loop | Endurance | 2 Users / 1 RPS | 2 hours | 1. Create -> Get -> Update -> Delete loop. | No memory leaks, resource usage remains flat. | Memory Usage, Open Handles |

---

## 3. Ngữ cảnh hệ thống

* **Loại app**: API (RESTful)
* **Nền tảng**: Web Service
* **Người dùng**: Admin, Regular User, Guest (Unauthorized)
* **Xác thực**: Bearer Token
* **Tích hợp**: Database state reset hỗ trợ automation

---

## 4. Yêu cầu bổ sung

* **Validation**: Kiểm tra input rỗng, định dạng email sai, password quá ngắn.
* **Network failure**: Kiểm tra behavior khi API server timeout.
* **Concurrency**: 2 Admins xóa cùng 1 user đồng thời (Race conditions).
* **Bottleneck**: Database query `/users.php` khi list user lớn.
