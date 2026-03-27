# Invoice App

A simple invoicing web application built with React, Tailwind CSS, and Vite.

## Features

- **Dashboard Layout** - Clean navigation with invoice count
- **Create Invoices** - Form with client name, date, item description, quantity, and price
- **Automatic Total Calculation** - Real-time total computation
- **Invoice List** - Responsive table with all invoices
- **PDF Export** - Download individual or all invoices as PDF using jsPDF

## Project Structure

```
invoice-app/
├── public/
├── src/
│   ├── components/
│   │   ├── InvoiceForm.jsx
│   │   └── InvoiceList.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Setup Instructions

### Prerequisites

- Node.js 16+ installed
- npm or yarn

### Step-by-Step Setup

1. **Navigate to project directory:**
   ```bash
   cd invoice-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   The terminal will show the local URL (typically http://localhost:5173)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **jsPDF** - PDF generation library
- **jspdf-autotable** - Table support for jsPDF

## Usage

1. Fill out the invoice form on the left side with client information and item details
2. The total amount calculates automatically as you type
3. Click "Create Invoice" to add it to the list
4. View all invoices in the responsive table
5. Click "PDF" on any invoice to download it individually
6. Click "Export All as PDF" to download all invoices in one document
7. Click "Delete" to remove an invoice
