/**
 * Phase 0: Payload-First Security Test Specification for CarMagic Firestore Rules.
 * Verifies that all "Dirty Dozen" adversarial payloads and unauthorized reads/writes
 * across products, categories, carBrands, vinInquiries, and siteSettings return PERMISSION_DENIED.
 */

export interface SecurityTestCase {
  id: string;
  description: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  payload?: Record<string, unknown>;
  expected: 'ALLOW' | 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_TESTS: SecurityTestCase[] = [
  {
    id: 'DD-01',
    description: 'Email Spoofing: admin email with email_verified=false cannot write products',
    collectionPath: '/products/cm-test-1',
    operation: 'create',
    auth: { uid: 'spoof-uid', email: 'magiccar782@gmail.com', email_verified: false },
    payload: { id: 'cm-test-1', sku: 'SKU-1' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-02',
    description: 'Non-admin authenticated user cannot create products, categories, or carBrands',
    collectionPath: '/categories/engine',
    operation: 'create',
    auth: { uid: 'user-2', email: 'customer@example.com', email_verified: true },
    payload: { id: 'engine', order: 1 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-03',
    description: 'Shadow price field injection on product is rejected by hasOnly()',
    collectionPath: '/products/cm-test-3',
    operation: 'create',
    auth: { uid: 'admin-uid', email: 'magiccar782@gmail.com', email_verified: true },
    payload: { id: 'cm-test-3', sku: 'SKU-3', price: 15000 },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-04',
    description: 'Oversized/invalid product document ID is rejected by isValidId()',
    collectionPath: `/products/${'x'.repeat(140)}`,
    operation: 'create',
    auth: { uid: 'admin-uid', email: 'magiccar782@gmail.com', email_verified: true },
    payload: { id: 'x'.repeat(140) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-05',
    description: 'Unbounded images array (>6) on product is rejected',
    collectionPath: '/products/cm-test-5',
    operation: 'create',
    auth: { uid: 'admin-uid', email: 'magiccar782@gmail.com', email_verified: true },
    payload: { images: ['1', '2', '3', '4', '5', '6', '7'] },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-06',
    description: 'Non-admin cannot read a single VIN inquiry containing PII',
    collectionPath: '/vinInquiries/inq-001',
    operation: 'get',
    auth: { uid: 'user-2', email: 'customer@example.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-07',
    description: 'Unauthenticated user cannot list VIN inquiries',
    collectionPath: '/vinInquiries',
    operation: 'list',
    auth: null,
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08',
    description: 'Public inquiry create cannot bypass initial status="new"',
    collectionPath: '/vinInquiries/inq-002',
    operation: 'create',
    auth: null,
    payload: { status: 'completed', phone: '+37499112233' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09',
    description: 'Public inquiry create cannot inject ghost fields or prefill adminNotes',
    collectionPath: '/vinInquiries/inq-003',
    operation: 'create',
    auth: null,
    payload: { status: 'new', adminNotes: 'Approved free', isAdmin: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10',
    description: 'Public VIN inquiry with forbidden VIN letters I/O/Q or wrong length is rejected',
    collectionPath: '/vinInquiries/inq-004',
    operation: 'create',
    auth: null,
    payload: { inquiryType: 'vin', vin: 'JTDKN3DUO00000001', phone: '+37499112233' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11',
    description: 'Client-forged createdAt timestamp (!= request.time) is rejected',
    collectionPath: '/vinInquiries/inq-005',
    operation: 'create',
    auth: null,
    payload: { status: 'new', createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-12',
    description: 'Non-admin cannot modify /siteSettings/store or write arbitrary siteSettings docs',
    collectionPath: '/siteSettings/store',
    operation: 'update',
    auth: { uid: 'user-2', email: 'customer@example.com', email_verified: true },
    payload: { phoneDisplay: '+37400000000' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-13',
    description: 'Authenticated user cannot self-register as admin in /admins/{uid}',
    collectionPath: '/admins/user-2',
    operation: 'create',
    auth: { uid: 'user-2', email: 'attacker@gmail.com', email_verified: true },
    payload: { role: 'admin', email: 'attacker@gmail.com' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-14',
    description: 'Non-admin authenticated account cannot update or delete products or inquiries',
    collectionPath: '/vinInquiries/inq-001',
    operation: 'delete',
    auth: { uid: 'user-3', email: 'another.valid.user@gmail.com', email_verified: true },
    expected: 'PERMISSION_DENIED',
  },
];
