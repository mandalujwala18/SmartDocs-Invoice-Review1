# SmartDocs – AI Invoice Extraction and Human Review

## 1. Project Overview

SmartDocs is an invoice extraction and human review dashboard designed to help users process supplier invoices, extract important information, identify possible duplicates, and review invoice details before approval.

## 2. Technologies Used

- HTML, CSS and JavaScript
- Node.js and Express
- Google Gemini AI
- PDF.js
- Tesseract.js OCR
- Browser localStorage

## 3. Features

1. Upload PDF and image invoices.
2. Extract text from PDFs using PDF.js.
3. Use OCR for scanned PDFs and images.
4. Use Google Gemini AI to extract invoice information.
5. Extract vendor, invoice number, dates, total amount and line items.
6. Display extracted line items in a table.
7. Edit and save invoice details.
8. Detect possible duplicate invoices.
9. Warn when line-item totals do not match the invoice subtotal.
10. Approve or reject invoices.
11. Display invoice counts and statuses.

## 4. Project Setup

### Requirements
- Node.js 18 or later
- Google Gemini API key

### Installation

1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Install dependencies:

`npm install`

4. Create your environment file:

`Copy-Item .env.example .env`

5. Add your Gemini API key to `.env`:

`GEMINI_API_KEY=your_actual_api_key`

`PORT=3000`

6. Start the backend:

`npm start`

7. Keep the backend running and open `index.html` in Google Chrome.

## 5. Human Review

Extracted information must be checked against the original invoice. Missing information, duplicate invoices and subtotal mismatches require manual verification before approval.

## 6. Testing

The application was tested with sample supplier invoices. Testing included PDF upload, OCR, Gemini extraction, line-item display and subtotal mismatch warnings.

Extraction accuracy can vary depending on invoice quality and layout. Human verification is important.

## 7. Known Limitations

- Extraction may miss or misread invoice fields and line items.
- Subtotal mismatches require manual investigation.
- Invoice records are stored in browser localStorage.
- The prototype does not include user authentication or a production database.
- Gemini API access requires a valid API key and may occasionally be unavailable.

## 8. AI Assistance

The project was developed by implementing and testing the invoice upload, OCR, Gemini AI extraction and human review workflow.

AI-assisted tools were used for technical guidance and troubleshooting during development. The application was tested using sample invoices, and its output was manually reviewed.

## 9. Future Improvements

- Improve extraction accuracy.
- Add confidence scores.
- Support more invoice layouts.
- Add secure database storage.
- Add user authentication.
- Perform more extensive testing.

## 10. Demo
## Demo
[Watch SmartDocs Demonstration](https://drive.google.com/file/d/1s08C5eOpRQtmEgj5P7MNqQluf6EIQGXO/view?usp=sharing)
