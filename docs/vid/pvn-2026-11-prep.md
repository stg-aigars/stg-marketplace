# PVN deklarācija: November 2026 (2026/11), prep sheet

Prepared 07.12.2026 from the GL (O.1 completions in period `2026-11`) and the
source documents: Swedbank account statements for 2610 / 2620 (01.11–07.12),
Swedbank e-invoice V0000927472, Anthropic 9BF0758D-13227146 and Unisend
2604326 (received 09.12).

**Status: FILED and PAID (09.12.2026).** Was due 20.12.2026. **Payable position:
€1.31**, pay by 23.12.2026. Unisend 2604326 (€14.30) is also due 20.12.

## Main form

| Row | Value (EUR) | Source |
|-----|------------:|--------|
| 41 (21% supplies, net) | **18.61** | 6 O.1 completions, PVN1 Part III |
| 43 / 44 | 0 / 0 | Standing convention |
| 50 (RC services received, 21% base) | **18.00** | Anthropic Ireland 9BF0758D-13227146 |
| 52 (output VAT on row 41) | **3.89** | Per-invoice sum (EDS will suggest 3.91, see below) |
| 55 (VAT on row 50) | **3.78** | Anthropic |
| 62 (input VAT, PVN1-I) | **2.58** | Swedbank 0.10 + Unisend 2.48 |
| 64 (input VAT on EU services, PVN1-II) | **3.78** | = row 55 |
| 67 | (empty) | No credit notes |

**Net: (3.89 + 3.78) − (2.58 + 3.78) = €1.31 payable.**

### Expected EDS warning: row 52

EDS computes 18.61 × 0.21 = 3.9081 → **3.91**. The GL figure 3.89 is the sum
of six individually rounded invoices (rounding gap, `accounting_conventions.md`
§5, as in September and October). File **3.89**.

## PVN1 Part I (domestic input documents)

| # | Counterparty | Reg | Type | Net | VAT | Document | Date |
|---|--------------|-----|------|----:|----:|----------|------|
| 1 | Swedbank AS | 40003074764 | A | 0.50 | 0.10 | V0000927472 | 15.11.2026 |
| 2 | Unisend Latvia SIA | 40203523445 | A | 11.82 | 2.48 | 2604326 | 30.11.2026 |

Total VAT 2.58 = row 62.

- **Swedbank V0000927472** (01–15.11): 4 × processing €0.10 + 1 × payment
  initiation €0.10, net €0.50 + VAT €0.10. Debited directly on 15.11 (4 lines,
  €0.60).
- **Unisend 2604326** (30.11): 7 parcels, €11.82 + €2.48 = €14.30, due
  20.12. Matched 7/7 to November dispatches by `shipped_at`. Every label is
  registered from the platform's LV address, so lanes read LV → destination
  (`docs/vendor-invoices/unisend-2602315-july-2026.md`): LV-LV 833J;
  LV-LT NGLE, TVQF (M) and 4FML (L, 2 items); LV-EE M3RH, H4MV, ML8U (two M,
  one L). The LV-EE L is one of three single-item orders. The size isn't
  stored, so it was probably re-measured at drop-off. M and L both cost €1.72
  cross-border, so the amount is unaffected. C33S (shipped 02.12) and J9CX
  (04.12) belong to December.
- **Not here**: Unisend 2603771 (31.10, €10.14) was claimed in **October** and
  paid on 06.11.

## PVN1 Part II (services from EU, type P)

| # | Counterparty | VAT nr | Net | RC VAT | Document | Date |
|---|--------------|--------|----:|-------:|----------|------|
| 1 | Anthropic Ireland, Limited | IE 4276970QH | 18.00 | 3.78 | 9BF0758D-13227146 | 11.11.2026 |

Claude Pro 11.11–11.12.2026, 0 % RC (Article 196), card-charged 13.11.
EDS: 18.00 × 0.21 = 3.78, no warning.

There's no Hetzner invoice in November. Per Hetzner's 04.11 email, the
October usage (€4.49) was below its €10 minimum. The combined Oct+Nov invoice
is expected in **December** and is recognised on its invoice date.

## PVN1 Part III (output documents, all "X" private person, type 41)

| # | Document | Date | Net | VAT |
|---|----------|------|----:|----:|
| 1 | STG-20261101-833J | 03.11.2026 | 2.81 | 0.59 |
| 2 | STG-20261101-NGLE | 03.11.2026 | 3.06 | 0.64 |
| 3 | STG-20261030-6YXW | 04.11.2026 | 2.32 | 0.48 |
| 4 | STG-20261115-4FML | 20.11.2026 | 4.63 | 0.97 |
| 5 | STG-20261115-H4MV | 20.11.2026 | 3.39 | 0.71 |
| 6 | STG-20261115-M3RH | 20.11.2026 | 2.40 | 0.50 |
| | **Total** | | **18.61** | **3.89** |

Net = 6310-C + 6310-S per O.1 entry; VAT = Cr 5710-LV-OUT. All six sellers
are LV. No refunds or cancellations in November. C33S (completed 05.12) and
J9CX (07.12) belong to **December**.

PVN2 (ESL): empty.

## OSS Q4 (filed in January, not on this return)

Lithuanian-seller completions so far (O.3, 21 % LT, account 5711):

| Document | Date | Net | VAT |
|----------|------|----:|----:|
| STG-20261101-ML8U | 14.11.2026 | 3.06 | 0.64 |
| STG-20261124-TVQF | 26.11.2026 | 3.47 | 0.73 |
| **Total** | | **6.53** | **1.37** |

No EE-seller completions yet. 8F7K (EE seller, shipped 06.12) will be the
first EE item if it completes in December.

## Documents: complete (updated 09.12.2026)

Every November statement line maps to a document, to existing GL, or to a
VAT-exempt fee.

The 13.11 card charge (€18.00) is Anthropic 9BF0758D-13227146. The 06.11 VID
payment (€1.01, EDS003406DB) is October's PVN. The PIS commission "10.2026"
(€0.25, 07.11) is VAT-exempt (I.5, `pis_commission`), as in earlier months.
Card, account and transfer fees are VAT-exempt financial services.

## GL close for November: posted 07.12 + 09.12.2026

16 entries were posted (`created_by = 'nov_2026_close_claude'`). The GL now
matches this sheet exactly: the tax_period 2026-11 sweep gives LV-OUT 3.89 /
LV-IN 2.58 / RC 3.78 ↔ 3.78, and P.1 `close_2026_11` credits 5710-09 with
€1.31. See `docs/operations/november-2026-close-status.md`.

## EDS import

`pvn-2026-11-eds-import.xml` (same folder): `DokPVNv7`, generated from the
October file with the figures above. Appendix totals have been cross-checked
against rows 41/50/52/55/62/64.
