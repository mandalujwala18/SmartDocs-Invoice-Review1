
# SmartDocs – Verification Log

## Tests performed

| Test | Input / Action | Expected result | Actual result | Status |
|---|---|---|---|---|
| 1. PDF upload | Uploaded a sample text-based PDF invoice | Invoice should appear in the review section | Invoice appeared in the review section | Passed |
| 2. PDF data extraction | Checked vendor, invoice number, dates and total | Extracted details should match the invoice | Details matched the sample invoice | Passed |
| 3. Duplicate detection | Uploaded the same PDF invoice again | System should identify it as a duplicate | Duplicate warning appeared | Passed |
| 4. Duplicate approval | Tried to approve the duplicate invoice | System should block approval | Approval was blocked with a warning | Passed |
| 5. Normal approval | Uploaded a different invoice and clicked Approve | Invoice should be marked approved | Invoice status changed to Approved | Passed |
| 6. Manual invoice entry | Entered ABC Stationery Suppliers, INV-1001, total 5000 | Invoice should be saved for review | Tested earlier; duplicate was detected when the same details were entered again | Passed |
| 7. Different manual invoice | Entered XYZ Office Supplies, INV-2001, total 3000 | Different invoice should be approvable | Invoice was approved | Passed |

## Verification still required

The challenge asks for testing with at least five different invoices, including difficult or messy examples.

These additional tests have not yet been completed:

1. Invoice with missing or unclear information.
2. Invoice with an unusual date format.
3. Invoice with multiple line items.
4. Scanned PDF invoice.
5. Invoice with an unclear or potentially incorrect total.

## Known limitations

- Scanned PDFs and images are not automatically read using OCR.
- Extraction uses PDF.js and basic text patterns.
- Line items are not automatically extracted.
- Extracted values must be checked by a human.
- Browser local storage is used instead of a server database.

## Overall result

The basic upload, extraction, duplicate detection and approval workflow has been tested successfully with the sample invoices described above. More testing with five or more different invoices is still required.