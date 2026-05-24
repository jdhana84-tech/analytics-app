# EduInsight Security Specification

## Data Invariants
1. A Student profile must be linked to a valid User document with role 'student'.
2. Marks can only be recorded by users with the 'teacher' or 'admin' role.
3. Users cannot modify their own 'role' field after initialization.
4. Attendance summaries are read-only for students.

## The Dirty Dozen Payloads (Deny Cases)
1. **Role Escalation**: Student attempting to update their role to 'admin'.
2. **Identity Spoofing**: User A trying to update User B's profile.
3. **Ghost Marks**: Student trying to create a 'Mark' document for themselves.
4. **Teacher Impersonation**: Student trying to create an 'Assignment'.
5. **PII Leak**: Student A trying to read Student B's private student profile.
6. **Malicious ID**: Using a 2KB string as a document ID.
7. **Future Marks**: Setting 'date' to a future year 3000.
8. **Negative Score**: Creating a mark with score -50.
9. **Oversized Field**: Sending a 500KB string for 'description'.
10. **Shadow Update**: Adding `isVerified: true` to a mark.
11. **Admin Lockdown**: Trying to delete the 'admins' list (not applicable here, but general risk).
12. **Attendance Manipulation**: Student trying to increment their own `presentDays`.

## Security Strategy
- **Master Gate**: Access to sub-resources (marks, attendance) checks the user's role in the `users` collection.
- **Validation Blueprints**: `isValidUser`, `isValidMark`, etc.
- **Action-Based Updates**: Tiered permissions for different roles.
