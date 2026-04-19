# User Management API Test Plan

## 1. Introduction
This document outlines the test strategy and plan for the User Management API, ensuring it meets functional, security, and performance requirements.

## 2. Test Objective
- Verify all API endpoints function as defined in the Swagger documentation.
- Ensure only authenticated users can access protected resources.
- Validate role-based access control (RBAC) where certain operations require Admin privileges.
- Test the system's performance under load.

## 3. Scope
### Functional Testing
- Authentication (`POST /login.php`)
- User CRUD (`GET`, `POST`, `PUT`, `DELETE` on `/users.php`)
- Profile Management (`GET`, `PUT` on `/profile.php`)
- System Utilities (`POST /reset.php`)

### Security Testing
- Token validation and expiration.
- Unauthorized access attempts.
- Privilege escalation (User attempting Admin actions).

### Performance Testing
- Load, Stress, and Spike tests on key endpoints like Login and User retrieval.

## 4. Test Environment
- **Base URL**: `https://material.playwrightvn.com/api/user-management`
- **Tools**: Playwright (API Testing), Node.js.
- **Reporting**: Playwright HTML Report.

## 5. Test Data
- **Admin**: `admin@example.com` / `password`
- **Default User**: `user@example.com` / `password`
- **New User samples**: Generated dynamically.

## 6. Execution Schedule
1. **Manual/Documentation Strategy**: Documenting all scenarios.
2. **Automated Setup**: Implementing core CRUD tests.
3. **Advanced Scenarios**: Edge cases and RBAC.
4. **Performance Execution**: Running load scripts.

## 7. Pass/Fail Criteria
- **Pass**: All Functional tests return the expected status codes and data structures.
- **Fail**: Any security breach, 5xx errors, or performance degradation exceeding 2 seconds for standard requests.
