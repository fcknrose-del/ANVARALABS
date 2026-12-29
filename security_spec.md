# ANVARALABS Firestore Security Specification

## 1. Data Invariants
1. **No PII in public reviews**: `/reviews/{reviewId}` stores only public display fields (`name`, `role`, `city`, `packageName`, `rating`, `beforeText`, `comment`, `helpfulCount`, `visibility`, `authorId`, `createdAt`, `updatedAt`). Emails, phone numbers, and addresses are strictly forbidden.
2. **Verified Identity on Write**: Only Google-authenticated users with `request.auth.token.email_verified == true` may create reviews, edit their own reviews, delete their own reviews, or toggle their helpful vote.
3. **Immutable Ownership & Timestamps**: `authorId`, `createdAt`, and `visibility` cannot be mutated after creation. Both `createdAt` (create) and `updatedAt` (create/update) must equal `request.time`.
4. **Atomic Helpful Votes**: Incrementing or decrementing `helpfulCount` on `/reviews/{reviewId}` requires creating or deleting `/reviews/{reviewId}/votes/{request.auth.uid}` in the exact same batched write (`existsAfter`/`getAfter`).
5. **Strict Key Allowlists**: Shadow/ghost fields are rejected on create (`hasAll` + `hasOnly`) and on update (`affectedKeys().hasOnly(...)`).
6. **Path & Field Bounds**: Document IDs must match `^[a-zA-Z0-9_\-]+$` with length `<= 128`. Every string field has explicit min/max length bounds.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Create**: Creating `/reviews/rev_test` with `request.auth == null`.
2. **Unverified Email Create**: Creating a review where `request.auth.token.email_verified == false`.
3. **Identity Spoofing**: Creating a review where `authorId != request.auth.uid`.
4. **Shadow/Ghost Field Injection**: Creating a review with an extra field `{ "isVerified": true }`.
5. **PII Leak Field**: Creating a review with `{ "email": "victim@example.com" }`.
6. **Inflated Initial Vote Count**: Creating a review with `helpfulCount: 999`.
7. **Client Timestamp Forgery**: Creating a review with a backdated client timestamp (`createdAt != request.time`).
8. **Rating Out of Bounds / Wrong Type**: Creating or updating a review with `rating: 6` or `rating: "5"`.
9. **Comment Resource Exhaustion**: Submitting a 20KB string into `comment` (`> 1000` chars).
10. **ID Poisoning**: Creating `/reviews/bad id with spaces!` or a 200-char document ID.
11. **Non-Owner Edit / Delete**: User B attempting to modify `comment` or delete a review owned by User A.
12. **Unpaired Vote Tampering**: Updating `helpfulCount: existing + 10` or updating `helpfulCount: existing + 1` without creating `/reviews/{reviewId}/votes/{uid}` in the same atomic batch.
