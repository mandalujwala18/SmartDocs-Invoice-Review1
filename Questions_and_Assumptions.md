
# Questions and Assumptions

## Questions I would ask the city council

1. What invoice formats do suppliers usually send (PDF, scanned PDF, or images)?
2. Which invoice fields are mandatory before approval?
3. What rules should determine whether an invoice is safe to approve?
4. How should duplicate invoices be handled?
5. Who has the authority to approve or reject invoices?
6. Should the system connect to existing accounting or payment software?

## Assumptions made for this prototype

1. The user is a city council clerk who reviews supplier invoices.
2. Each invoice should contain a vendor name, invoice number, invoice date, due date, and total amount.
3. An invoice with the same vendor name and invoice number is treated as a possible duplicate.
4. Duplicate invoices should not be approved automatically.
5. Extracted information can be edited by the clerk before approval.
6. The prototype stores invoice records in the browser's local storage.
7. PDF text is read using PDF.js, OCR is performed using Tesseract.js, and Gemini AI extracts structured invoice information.
8. OCR and AI extraction can make mistakes, so all extracted information must be checked by a human.
9. This is a demonstration prototype, not a production-ready financial system.

## Important limitation

The prototype does not make final financial decisions. A human clerk must check invoice details before approval.
