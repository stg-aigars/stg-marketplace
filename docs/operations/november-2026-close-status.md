# November 2026 close: status (09.12.2026)

**GL closed for 2026-11.** Both bank accounts reconcile exactly to the
Swedbank statements, and P.1 `close_2026_11` is posted. The PVN return is
filed (`docs/vid/pvn-2026-11-prep.md`). **2026-11 is hard-locked**: it was
soft-locked and then hard-locked on 09.12.2026, and nothing was posted after
the lock.

## What was posted (`created_by = 'nov_2026_close_claude'`, `posting_context.nov_2026_close`)

16 entries were posted via `insert_journal_entry` through execute_sql, the
same route as October: 14 on 07.12, plus the Unisend I.1 and P.1 on 09.12. Each has an `accounting.posted` audit row
(`metadata.manual_execute_sql = true`).

| Group | Entries |
|-------|---------|
| EveryPay card settlements (C.3, 2630→2620) | 6YXW 9.10 · NGLE+833J 35.00 · M3RH+4FML 47.20 · TVQF 17.70 (MDR €1.31 netted to 7710) |
| Vendor invoices (I.1) | Swedbank V0000927472 €0.60 (2610) · Unisend 2604326 €14.30 (5310-UN, due 20.12) |
| Reverse charge (I.3, EU) | Anthropic Ireland 9BF0758D-13227146 €18.00 |
| Vendor payment (I.7) | Unisend 2603771 €10.14 (06.11) |
| VID (C.11) | October PVN €1.01 (EDS003406DB) |
| Bank fees (I.5) | 2610: card 2.00, 2 × transfer 0.57, PIS commission "10.2026" 0.25, account 5.00 · 2620: account 5.00 |
| P.1 `close_2026_11` | Dr 5710-LV-OUT 3.89 / Cr 5710-LV-IN 2.58 / Cr 5710-09 1.31 |

The following were already in the GL before this close: lifecycle C.1 / C.2 /
O.1 / O.3, and P.6 depreciation (cron).

`bank_statement_closures` rows for 2026-11: 2610 €140.78 and 2620 €508.15,
each with a `bank_closure.recorded` audit row.

## Position 30.11.2026

| Account | Balance | |
|---------|--------:|-|
| 2610 | 140.78 | = statement ✓ |
| 2620 | 508.15 | = statement ✓ |
| 2630 | 12.10 Dr | C33S card payment in transit (settled 02.12) ✓ |
| 5590 suspense | 12.10 Cr | C33S, completed 05.12 ✓ |
| 5351 seller wallets | 517.35 Cr | Rolls forward to today's Σ wallets 427.35: + December credits 72.00 (C33S 9.00, J9CX 63.00) − WD-2026-00016 72.00 − WD-2026-00017 90.00 ✓ |
| 5710-LV-IN / -OUT | 0 / 0 | cleared by P.1 |
| 5710-RC-IN / -OUT | 3.78 ↔ 3.78 (Nov) | net zero |
| 5710-09 | 1.31 Cr | November PVN payable, due 23.12 (October €1.01 paid 06.11) |
| 5310-UN | 14.30 Cr | Unisend 2604326, due 20.12 |
| 5711 | 1.37 Cr | Q4 OSS LT (ML8U 0.64, TVQF 0.73) |
| 5712 | 0.01 Cr | Q3 OSS EE rounding residual (known) |
| 2380 | 0.07 Dr | July VID-refund residual (carried) |

## Done (09.12.2026)

- November PVN filed (€1.31) and paid.
- Unisend 2604326 (€14.30) paid.
- 2026-11 soft-locked, then hard-locked.

## Carried to December

1. Post the payments that went out in December: C.11 for VID €1.31 (add the
   EDS payment reference from the statement), and I.7 for Unisend 2604326
   €14.30, each with its Swedbank transfer fee.
2. Card fee 03.12, PIS commission "11.2026" €0.42 (07.12), C33S settlement
   02.12, WD-2026-00016/17 transfer fees (€0.57 / €0.21), the Hetzner Oct+Nov
   invoice, and a Swedbank e-invoice for 16–30.11 if one is issued.
3. **OSS Q4** (file in January): LT 6.53 / 1.37 so far; EE pending 8F7K.
