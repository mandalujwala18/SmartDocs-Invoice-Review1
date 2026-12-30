# SmartDocs – Verification Log

## Tests performed

| Test | Actual result | Status |
|---|---|---|
| PDF upload | Invoice appeared in dashboard | Passed |
| PDF OCR | OCR extracted readable invoice text | Passed |
| Gemini AI extraction | Vendor, dates and total extracted | Passed |
| Line-item extraction | Five line items displayed | Needs review |
| Subtotal validation | Mismatch warning displayed | Passed |
| Duplicate detection | Duplicate warning appeared in earlier testing | Passed |
| Duplicate approval | Approval blocked in earlier testing | Passed |
| Invoice approval | Approval workflow tested earlier | Passed |

## Test invoice: detailed supplier_invoice4.pdf

- Vendor: Hollow Pine Supply Co.
- Invoice date: 2028-10-03
- Due date: 2028-11-02
- Total amount: 1118.23 USD
- Five line items extracted.
- Line-item subtotal did not match invoice subtotal.
- Manual verification required.

## Known limitations

- AI extraction can miss or misread invoice information.
- Line items require manual verification.
- Invoice data is stored in browser localStorage.
- This is a prototype, not a production payment system.
- Further testing with different invoice layouts is required.

## Overall result

The PDF upload, OCR, Gemini extraction and human review workflow were tested. Subtotal mismatch detection successfully flagged an invoice requiring manual review.
