# SmartDocs – Verification Log

## Tests performed

| Test | Expected result | Actual result | Status |
|---|---|---|---|
| PDF upload | Invoice uploaded | Invoice appeared in dashboard | Passed |
| PDF OCR | Read scanned PDF text | OCR extracted readable text | Passed |
| Gemini extraction | Extract invoice information | Vendor, dates and total extracted | Passed |
| Line-item extraction | Display invoice items | Five line items displayed | Needs review |
| Subtotal validation | Detect amount mismatch | Warning displayed for mismatch | Passed |
| Duplicate detection | Identify duplicate invoices | Duplicate warning appeared | Passed |
| Duplicate approval | Block duplicate approval | Approval blocked | Passed |
| Invoice approval | Approve valid invoice | Status changed to Approved | Passed |

## Test invoice observation

Invoice: detailed supplier_invoice4.pdf

- Vendor: Hollow Pine Supply Co.
- Invoice date: 2028-10-03
- Due date: 2028-11-02
- Total: 1118.23 USD
- Line items: 5 extracted
- Subtotal mismatch detected and flagged for manual review.

## Known limitations

- AI extraction may miss or misread invoice information.
- Line items must be checked against the original invoice.
- Invoice records are stored in browser localStorage.
- This is a demonstration prototype, not a production financial system.

## Overall result

The main upload, OCR, AI extraction and human review workflow has been tested. Further testing with different invoice layouts is required.
