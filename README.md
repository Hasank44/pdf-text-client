# PDF Text Extraction Frontend

A modern, responsive, and production-ready frontend application for extracting text from PDF documents using an advanced PDF Text Extraction API.

## Features

### PDF Upload

* Drag & Drop PDF Upload
* Click to Browse Files
* PDF Validation
* File Size Display
* Remove Selected File

### Extraction Modes

#### Plain Mode

Extracts all text into a single readable string.

#### Block Mode

Displays detected document blocks such as:

* Paragraphs
* Headings
* Sections
* Tables
* Columns

#### JSON Mode

Displays fully structured extraction data with:

* Page Information
* Coordinates
* Block Metadata
* Layout Information

### Upload Progress

* Real-time upload percentage
* Progress bar
* Upload status
* Processing state indicators

### Statistics Dashboard

Displays:

* PDF Type
* Page Count
* Word Count
* Character Count
* Processing Time

### Modern UI

* Dark Theme
* Glassmorphism Design
* Blue Gradient Effects
* Responsive Layout
* Smooth Animations
* Mobile Friendly

---

## Tech Stack

### Frontend

* React
* Vite
* TailwindCSS
* Axios
* React Icons

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Navigate to Project

```bash
cd pdf-text-frontend
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

---

## Environment Variables

Create a `.env` file in the root directory.

```env
VITE_API_URL=http://localhost:3000/api
```

Example:

```env
VITE_API_URL=https://your-api-domain.com/api
```

---

## Project Structure

```text
src/
├── assets/
│
├── components/
│   ├── Header.jsx
│   ├── UploadZone.jsx
│   ├── ModeSelector.jsx
│   ├── ProgressBar.jsx
│   ├── StatsCards.jsx
│   ├── PlainViewer.jsx
│   ├── BlockViewer.jsx
│   ├── JsonViewer.jsx
│   ├── LoadingOverlay.jsx
│   └── ErrorCard.jsx
│
├── hooks/
│   └── usePdfExtraction.js
│
├── services/
│   └── pdfApi.js
│
├── pages/
│   └── Home.jsx
│
├── App.jsx
├── main.jsx
│
└── styles/
```

---

## API Integration

### Endpoint

```http
POST /pdf/extract
```

### Request

Form Data:

```text
pdf  -> File
mode -> plain | block | json
```

---

## Plain Mode Response

```json
{
  "success": true,
  "mode": "plain",
  "text": "Extracted PDF text..."
}
```

---

## Block Mode Response

```json
{
  "success": true,
  "mode": "block",
  "blocks": []
}
```

---

## JSON Mode Response

```json
{
  "success": true,
  "mode": "json",
  "pages": []
}
```

---

## Build For Production

```bash
npm run build
```

Preview Production Build:

```bash
npm run preview
```

---

## Deployment

Supported Platforms:

* Vercel
* Netlify
* Cloudflare Pages
* Firebase Hosting
* AWS Amplify

---

## Browser Support

* Chrome
* Edge
* Firefox
* Brave
* Opera
* Safari

---

## Performance Goals

* Fast Upload Handling
* Optimized Rendering
* Responsive UI
* Lazy Component Loading
* Minimal Re-renders

---

## Security

* Client-side PDF Validation
* File Type Validation
* Request Error Handling
* Upload Limits Awareness

---

## User Flow

```text
Select PDF
      ↓
Choose Extraction Mode
      ↓
Upload File
      ↓
Track Upload Progress
      ↓
Process Document
      ↓
View Results
      ↓
Copy / Download Output
```

---

## Future Enhancements

* Batch PDF Processing
* OCR Preview
* Download JSON
* Download Markdown
* Dark/Light Themes
* Search Within Results
* Export to TXT
* Export to DOCX

---

## License

MIT License

---

## Author

Built for modern PDF Text Extraction workflows with support for:

* Text PDFs
* Scanned PDFs
* Mixed PDFs
* English OCR
* Bangla OCR
* Structured Document Analysis
