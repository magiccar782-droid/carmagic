# CarMagic Firestore & Storage Security Specification

## Data Invariants
1. **Admin Authority (`magiccar782@gmail.com` ONLY)**: Only an authenticated Google user with `request.auth.token.email == 'magiccar782@gmail.com'` AND `request.auth.token.email_verified == true` may create, update, or delete `/products/{productId}`, `/categories/{categoryId}`, `/carBrands/{brandId}`, read/update/delete `/vinInquiries/{inquiryId}`, write `/siteSettings/store`, or upload/delete Firebase Storage files under `/products/{productId}/{fileName}`. Self-registration in `/admins/{uid}` is completely blocked (`allow read, write: if false`).
2. **PII Isolation on `/vinInquiries/{inquiryId}`**: Customer phone numbers, VIN codes, names, and inquiry messages are strictly isolated. Public users can ONLY `create` a new inquiry with `status == 'new'`, `adminNotes == ''`, server timestamp `createdAt == request.time`, and bounded schema keys (`hasAll` + `hasOnly`). They can NEVER `get`, `list`, `update`, or `delete` any inquiry.
3. **Zero-Price Public Catalog (`/products/{productId}`, `/categories/{categoryId}`, `/carBrands/{brandId}`)**: Public visitors can `get` and `list` published catalog entities, with strict `hasOnly` key enforcement blocking any unexpected pricing fields. All mutations require `isAdmin()`.
4. **Configurable Store Settings (`/siteSettings/store`)**: Public visitors can `get` only `/siteSettings/store` (and legacy `/settings/store` read-only) to render configurable contact info, working hours, and map configuration. Only `isAdmin()` can create or update `/siteSettings/store`.
5. **Path & Size Hardening**: Every document ID passes `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars). Every string and array enforces explicit bounds (`images` 1..6, `fitment` 1..25, `specs` 0..25, `crossNumbers` 0..15, `popularModels` 1..30). Firebase Storage restricts product images to `<= 5MB` and `image/(jpeg|jpg|png|webp)`.

## The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unverified Admin Email Spoof**: Signed-in token `{ email: "magiccar782@gmail.com", email_verified: false }` attempting `create`/`update` on `/products/p1` -> DENIED.
2. **Non-Admin User Catalog Write**: Signed-in user `{ email: "other@gmail.com", email_verified: true }` attempting `create` on `/products/p1` -> DENIED.
3. **Shadow Price Field Injection on Product**: Admin payload for `/products/p1` containing ghost field `price: 25000` -> DENIED via `hasOnly`.
4. **Invalid Document ID Poisoning**: Admin attempting `create` at `/products/..%2Fevil` or 200-char ID -> DENIED via `isValidId`.
5. **Unbounded Arrays Exhaustion**: Admin payload with >6 `images` or >30 `popularModels` -> DENIED.
6. **Public PII `get` on VIN Inquiry**: Unauthenticated or non-admin user attempting `get` on `/vinInquiries/inq-1` -> DENIED.
7. **Public PII `list` Scraping on VIN Inquiries**: Unauthenticated or non-admin user attempting `list` on `/vinInquiries` -> DENIED.
8. **Inquiry Status Escalation on Create**: Customer creating `/vinInquiries/inq-2` with `status: "completed"` instead of `"new"` -> DENIED.
9. **Inquiry Admin Notes Spoofing on Create**: Customer creating `/vinInquiries/inq-2` with non-empty `adminNotes` or ghost field `isApproved: true` -> DENIED.
10. **Invalid 17-Char VIN Format**: Customer submitting `/vinInquiries/inq-3` with `vin: "INVALID_VIN_IOQ_123"` -> DENIED via regex guard.
11. **Timestamp Forgery on Create**: Payload with client-supplied past timestamp `createdAt` (`!= request.time`) -> DENIED.
12. **Unauthorized Site Settings / Category / Brand Tampering**: Non-admin updating `/siteSettings/store`, `/categories/engine`, or `/carBrands/toyota`, or admin writing `/siteSettings/other` -> DENIED.
