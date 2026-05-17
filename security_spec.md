# Firestore Security Specification

## Data Invariants
1. A Task must belong to an `ownerId` which matches the creator's UID.
2. A Deal must belong to an `ownerId`.
3. Users can only read and write their own User profile.
4. Tasks and Deals are globally readable by authenticated users (team collaboration), but only editable by the owner or an admin.

## The Dirty Dozen Payloads (Target: DENY)

1. **Identity Spoofing**: Create a task with `ownerId` of another user.
2. **Shadow Field Injection**: Update a deal with an undocumented `isVerified` field.
3. **Invalid ID**: Create a document with a 2KB junk string as ID.
4. **PII Breach**: Authenticated user trying to read another user's private data (if any).
5. **Type Poisoning**: Sending a string for a `value` (number) field in Deals.
6. **Immutable Field Tampering**: Attempting to change `createdAt` on update.
7. **Temporal Fraud**: Sending a future timestamp for `updatedAt` instead of `request.time`.
8. **Orphaned Write**: Creating a Task without a required `title`.
9. **Status Shortcut**: Jumping from 'New' to 'Completed' without intermediate states (if enforced).
10. **Enumeration Attack**: Attempting to list all users without proper filtering.
11. **Size Violation**: Sending a 1MB string for the `notes` field.
12. **Unverified Write**: Writing to the database without `email_verified == true`.

## Test Runner (firestore.rules.test.ts)
(To be implemented if requested, using firebase-js-sdk/testing)
