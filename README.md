
# SmartDocs: Invoice Review Prototype

## 1. The problem, in my words

City council clerks receive supplier invoices in different formats. Manually checking every invoice takes time and can lead to errors, duplicate payments and incorrect records.

SmartDocs is a simple invoice review dashboard designed to help clerks upload supplier invoices, extract basic information, identify possible duplicates and review invoices before approval.

## 2. Questions I asked (and the answers), and questions I'd still ask

### Questions considered

- Should duplicate invoices be identified? Yes.
- Should duplicate invoices be approved automatically? No.
- Should a human review invoice information before approval? Yes.
- Should uncertain or missing information be checked manually? Yes.
- Should scanned invoices be supported? Yes, but OCR is needed.

### Questions I'd still ask

- What invoice formats are commonly received?
- Which fields are mandatory for approval?
- What level of extraction accuracy is acceptable?
- What should happen when an invoice contains missing or incorrect information?
- Who is authorized to approve or reject invoices?

## 3. Assumptions I made

- Invoices can be uploaded as PDF or image files.
- Basic invoice details can be extracted from text-based PDFs.
- Extracted information must be verified by a human.
- Invoices with matching vendor names and invoice numbers are treated as possible duplicates.
- Duplicate invoices should be blocked from approval.
- This project is a prototype and not a production payment system.

## 4. What I built and how to run it

I developed a browser-based invoice review dashboard using HTML, CSS and JavaScript.

### Technologies used

- HTML – application structure.
- CSS – user interface and styling.
- JavaScript – application functionality.
- PDF.js – reading text from PDF documents.
- Browser localStorage – storing invoice records in the browser.

### Features implemented

1. Upload supplier invoices in PDF and supported image formats.
2. Read text from text-based PDFs using PDF.js.
3. Extract basic invoice information using JavaScript text patterns.
4. Display extracted information for human review.
5. Edit and save invoice details.
6. Identify possible duplicate invoices.
7. Block approval when a possible duplicate is detected.
8. Approve or reject invoices.
9. Display invoice counts and statuses on the dashboard.

### How to run the project

1. Download or clone the project repository.
2. Open the project folder.
3. Open `index.html` in Google Chrome.
4. Click Choose Invoice.
5. Select a PDF invoice.
6. Review the extracted details.
7. Save changes or approve/reject the invoice.

## 5. How I checked it works

I performed initial tests using sample supplier invoices.

| Test | Expected result | Result |
|---|---|---|
| Upload a PDF invoice | Invoice should be added | Passed |
| Extract basic details | Details should appear in review section | Passed |
| Upload the same invoice again | Possible duplicate should be detected | Passed |
| Approve a duplicate | Approval should be blocked | Passed |
| Approve a different invoice | Invoice should be marked approved | Passed |

Further testing with at least five different invoices, including messy and difficult documents, is still required.

## 6. How I used AI tools

I developed this project as a hands-on learning and implementation exercise.

- I planned the application workflow based on the challenge requirements.
- I created and tested the invoice review dashboard.
- I implemented the invoice upload, review, editing, duplicate detection and approval workflow with coding assistance.
- I used ChatGPT to understand PDF.js integration, troubleshoot JavaScript errors and improve my code.
- I tested the application using sample invoices and checked the results manually.
- I used AI assistance to prepare project documentation and understand technical concepts.

I reviewed the application behaviour and tested the features before documenting them.

**Current limitation:** The application uses PDF.js and JavaScript pattern matching for basic PDF text extraction. It does not yet use AI-based extraction or OCR.

## 7. What I'd do next with more time

- Add OCR support for scanned invoices.
- Improve extraction accuracy for different invoice layouts.
- Explore AI-based invoice information extraction.
- Extract invoice line items and quantities.
- Add confidence scores for extracted fields.
- Improve error handling and validation.
- Add secure backend storage and authentication.
- Perform extensive testing with different invoice formats.

## 8. Demo

Demo video link: To be added.

A 3–5 minute demonstration video will show invoice uploading, extraction, duplicate detection, human review and approval.
