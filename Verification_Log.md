# SmartDocs – Verification Log

## Testing approach

I tested six different supplier invoice PDFs, including normal, multiple-item, different-date-format, missing-information and detailed invoices.

I compared the extracted results with the available invoice text and reviewed the application warnings and errors.

## Test Results

### Test 1 – Normal Invoice
**File:** normal invoice_pdf1.pdf

- Vendor: Not extracted.
- Invoice number: Not extracted.
- Invoice date: Not extracted.
- Due date: Not extracted.
- Total amount: 0.
- Error: PDF.js reported InvalidPDFException.
- Result: Failed – PDF could not be read.

### Test 2 – Multiple Items Invoice
**File:** multiple items invoice_pdf2.pdf

- Vendor: Hollow Pine Supply Co.
- Invoice number: INV-2028-0417.
- Invoice date: 2026-10-03.
- Due date: 2026-11-02.
- Total amount: 1118.23 USD.
- Line items: 5 extracted.

Issues identified:
- OCR misread some item descriptions.
- Some quantity and amount values required verification.
- Extracted line-item amounts did not reconcile with the invoice subtotal.
- The application required human review.

Result: Partially successful – Gemini extraction worked, but line-item accuracy needs improvement.

### Test 3 – Different Date Format
**File:** different date format_invoice3.pdf

- Vendor: DEMO - Sliced Invoices.
- Invoice number: INV-3337.
- Invoice date: 31-01-2026.
- Due date: Not extracted.
- Total amount: 3.50.

Issues identified:
- Due date remained in placeholder format.
- Other extracted fields require comparison with the original invoice.

Result: Partially successful – date format was handled, but due-date extraction needs improvement.

### Test 4 – Missing Information Invoice
**File:** missing information_invoice5.pdf

- Vendor: Not extracted.
- Invoice number: Not extracted.
- Invoice date: Not extracted.
- Due date: Not extracted.
- Total amount: 0.

Observation:
- The application displayed manual verification placeholders for missing fields.
- The original invoice needs manual inspection to distinguish genuinely missing information from extraction failure.

Result: Needs review.

### Test 5 – Detailed Supplier Invoice
**File:** detailed supplier_invoice4.pdf

- Vendor: Hollow Pine Supply Co.
- Invoice number: Requires manual verification.
- Invoice date: 03-10-2028.
- Due date: 02-11-2028.
- Total amount: 1118.23 USD.
- Line items displayed: 5.

Issues identified:
- Two line-item amounts were displayed as zero.
- One line-item quantity was displayed as zero.
- Extracted item descriptions contained OCR inaccuracies.
- Line-item values required manual verification against the original invoice.

Result: Partially successful – header information was extracted, but line-item accuracy needs improvement.

### Test 6 – Sample Invoice
**File:** sample-invoice.pdf

- Vendor: Not extracted.
- Invoice number: Not extracted.
- Invoice date: Not extracted.
- Due date: Not extracted.
- Total amount: 0.

Result: Extraction unsuccessful – manual verification required. The exact cause was not confirmed.

## Overall Findings

The testing demonstrated that:

1. PDF.js encountered an unreadable PDF.
2. Tesseract.js successfully extracted readable text from a scanned invoice.
3. Gemini AI successfully returned structured invoice information.
4. Different invoice formats produced inconsistent extraction results.
5. Some line-item quantities and amounts were incorrect or missing.
6. Missing information was represented with manual verification placeholders.

## Known Limitations

- OCR can misread text, numbers and descriptions.
- AI extraction may return incomplete or incorrect values.
- Line-item calculations require additional validation.
- Some PDFs may not be readable by the current PDF processing workflow.
- Human verification is necessary before invoice approval.
- Invoice records are stored in browser localStorage.

## Conclusion

The six invoice test attempts identified both successful extraction and important failure cases.

The prototype demonstrates PDF processing, OCR, Gemini-based structured extraction and human review. Further improvements are required to increase extraction accuracy and reliability across different invoice formats.
