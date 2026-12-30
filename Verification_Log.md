# SmartDocs – Verification Log

## Tests performed

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| PDF upload | Invoice uploaded | Invoice appeared in dashboard | Passed |
| PDF OCR | Read scanned invoice | OCR extracted readable text | Passed |
| Gemini AI extraction | Extract invoice details | Vendor, dates and total extracted | Passed |
| Line-item extraction | Display invoice items | Five line items displayed | Needs review |
| Subtotal validation | Detect amount mismatch | Warning displayed | Passed |
| Duplicate detection | Identify duplicate invoices | Duplicate warning appeared | Passed |
| Duplicate approval | Block duplicate approval | Approval blocked | Passed |
| Invoice approval | Approve valid invoice | Approval workflow tested | Passed |

## Test invoice

File: detailed supplier_invoice4.pdf

- Vendor: Hollow Pine Supply Co.
- Invoice date: 2028-10-03
- Due date: 2028-11-02
- Total: 1118.23 USD
- Five line items extracted.
- Subtotal mismatch detected and flagged for manual review.

## Known limitations

- AI extraction can miss or misread information.
- Line items require manual verification.
- Invoice records use browser localStorage.
- This is a prototype, not a production payment system.

## Overall result

PDF upload, OCR, Gemini extraction and human review were tested. Further testing with different invoice layouts is required.
