/**
 * VIN Inquiry Validation & Extensible Decoder Architecture
 *
 * IMPORTANT: CarMagic does NOT simulate or fabricate automatic vehicle part
 * identification without a real external VIN decoding API. This module provides:
 *  1) Strict 17-character ISO 3779 VIN validation.
 *  2) A clean VinDecoderProvider interface for future external API integration.
 *  3) The current ManualReviewVinDecoderProvider that routes inquiries to the
 *     store administrator via Firestore for manual verification.
 */

export interface VinValidationResult {
  valid: boolean;
  normalized: string;
  reason?: 'empty' | 'length' | 'forbidden_chars';
}

export interface DecodedVehicleSummary {
  make?: string;
  model?: string;
  year?: string;
  engine?: string;
  trim?: string;
  rawSource?: string;
}

export interface VinDecodeResponse {
  decoded: boolean;
  mode: 'manual_review' | 'api_decoded';
  normalizedVin: string;
  vehicle?: DecodedVehicleSummary;
}

export interface VinDecoderProvider {
  readonly id: string;
  readonly isExternalApiConfigured: boolean;
  decode(vin: string): Promise<VinDecodeResponse>;
}

const ISO_VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/;

export function normalizeVin(input: string): string {
  return input.trim().toUpperCase().replace(/\s+/g, '');
}

export function validateVin17(input: string): VinValidationResult {
  const normalized = normalizeVin(input);
  if (!normalized) {
    return { valid: false, normalized, reason: 'empty' };
  }
  if (normalized.length !== 17) {
    return { valid: false, normalized, reason: 'length' };
  }
  if (!ISO_VIN_REGEX.test(normalized)) {
    return { valid: false, normalized, reason: 'forbidden_chars' };
  }
  return { valid: true, normalized };
}

export class ManualReviewVinDecoderProvider implements VinDecoderProvider {
  public readonly id = 'manual-admin-review';
  public readonly isExternalApiConfigured = false;

  public async decode(vin: string): Promise<VinDecodeResponse> {
    const normalizedVin = normalizeVin(vin);
    return {
      decoded: false,
      mode: 'manual_review',
      normalizedVin,
    };
  }
}

export const activeVinDecoder: VinDecoderProvider = new ManualReviewVinDecoderProvider();
