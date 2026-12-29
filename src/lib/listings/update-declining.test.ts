import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { UpdateListingData } from './types';

const mockCreateClient = vi.fn();
const mockCreateServiceClient = vi.fn();
const mockLogAuditEvent = vi.fn();

vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/supabase/server', () => ({
  createClient: (...args: unknown[]) => mockCreateClient(...args),
}));
vi.mock('@/lib/supabase', () => ({
  createServiceClient: (...args: unknown[]) => mockCreateServiceClient(...args),
}));
vi.mock('@/lib/services/audit', () => ({
  logAuditEvent: (...args: unknown[]) => mockLogAuditEvent(...args),
}));
vi.mock('@/lib/email', () => ({
  sendWantedListingMatchedToBuyer: vi.fn(),
  sendListingPriceDroppedToBuyer: vi.fn(),
}));

const SELLER_ID = 'seller-uuid';

function setup(listingType: string, livePriceCents: number) {
  const row = {
    seller_id: SELLER_ID,
    status: 'active',
    listing_type: listingType,
    bid_count: 0,
    photos: [],
    price_cents: livePriceCents,
    bgg_game_id: 1,
    game_name: 'Fathom',
    condition: 'like_new',
  };
  const single = vi.fn().mockResolvedValue({ data: row, error: null });
  mockCreateClient.mockResolvedValue({
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: SELLER_ID } } }) },
    from: () => ({ select: () => ({ eq: () => ({ single }) }) }),
  });
  const update = vi.fn().mockReturnValue({
    eq: () => ({ eq: vi.fn().mockResolvedValue({ error: null }) }),
  });
  mockCreateServiceClient.mockReturnValue({ from: () => ({ update }) });
  return update;
}

function edit(originalPriceCents: number, priceCents: number): UpdateListingData {
  return {
    id: 'listing-1',
    game_name: 'Fathom',
    version_source: 'manual',
    bgg_version_id: null,
    version_name: null,
    publisher: 'Paper Fort Games',
    language: 'English',
    edition_year: 2025,
    version_thumbnail: null,
    condition: 'like_new',
    price_cents: priceCents,
    original_price_cents: originalPriceCents,
    description: 'Updated',
    photos: [],
  };
}

describe('updateListing price handling', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('ends the schedule when the seller changes a declining price', async () => {
    const update = setup('declining', 3000);
    const { updateListing } = await import('./actions');

    expect(await updateListing(edit(3000, 1750))).toEqual({ success: true });
    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({
        price_cents: 1750,
        listing_type: 'fixed_price',
        starting_price_cents: null,
        floor_price_cents: null,
        decrement_cents: null,
        drop_interval_days: null,
        schedule_start_at: null,
        next_drop_at: null,
      }),
    );
    expect(mockLogAuditEvent).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ action: 'listing.converted_to_fixed_price', resourceId: 'listing-1' }),
    );
  });

  it('keeps the schedule and the live price when a drop landed while the form was open', async () => {
    const update = setup('declining', 2900);
    const { updateListing } = await import('./actions');

    expect(await updateListing(edit(3000, 3000))).toEqual({ success: true });
    const payload = update.mock.calls[0][0];
    expect(payload.description).toBe('Updated');
    expect(payload).not.toHaveProperty('price_cents');
    expect(payload).not.toHaveProperty('listing_type');
    expect(mockLogAuditEvent).not.toHaveBeenCalled();
  });

  it('only changes the price on a fixed-price listing', async () => {
    const update = setup('fixed_price', 2000);
    const { updateListing } = await import('./actions');

    expect(await updateListing(edit(2000, 2500))).toEqual({ success: true });
    const payload = update.mock.calls[0][0];
    expect(payload.price_cents).toBe(2500);
    expect(payload).not.toHaveProperty('listing_type');
  });
});
