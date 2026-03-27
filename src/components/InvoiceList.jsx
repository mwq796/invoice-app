import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

function InvoiceList({ invoices, onDeleteInvoice }) {
  const generatePDF = (invoice) => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('INVOICE', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Invoice ID: #${invoice.id}`, 20, 40);
    doc.text(`Date: ${new Date(invoice.date).toLocaleDateString()}`, 20, 50);
    doc.text(`Client: ${invoice.clientName}`, 20, 60);
    
    doc.autoTable({
      startY: 75,
      head: [['Description', 'Quantity', 'Price', 'Total']],
      body: [
        [
          invoice.itemDescription,
          invoice.quantity,
          `$${invoice.price.toFixed(2)}`,
          `$${invoice.total.toFixed(2)}`
        ]
      ],
      theme: 'striped',
      headStyles: { fillColor: [59, 130, 246] },
    });
    
    const finalY = doc.lastAutoTable.finalY || 100;
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text(`Total Amount: $${invoice.total.toFixed(2)}`, 150, finalY + 15, { align: 'right' });
    
    doc.save(`invoice-${invoice.id}.pdf`);
  };

  const exportAllToPDF = () => {
    if (invoices.length === 0) {
      alert('No invoices to export');
      return;
    }

    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.text('All Invoices', 105, 20, { align: 'center' });
    
    const tableData = invoices.map(inv => [
      inv.id,
      inv.clientName,
      new Date(inv.date).toLocaleDateString(),
      inv.itemDescription,
      inv.quantity,
      `$${inv.price.toFixed(2)}`,
      `$${inv.total.toFixed(2)}`
    ]);
    
    doc.autoTable({
      startY: 30,
      head: [['ID', 'Client', 'Date', 'Description', 'Qty', 'Price', 'Total']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [59, 130, 246] },
      styles: { fontSize: 9 },
    });
    
    const grandTotal = invoices.reduce((sum, inv) => sum + inv.total, 0);
    const finalY = doc.lastAutoTable.finalY || 50;
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text(`Grand Total: $${grandTotal.toFixed(2)}`, 190, finalY + 15, { align: 'right' });
    
    doc.save('all-invoices.pdf');
  };

  if (invoices.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800">Invoices</h2>
        </div>
        <div className="text-center py-12">
          <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-gray-500">No invoices yet. Create one to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-100 p-2 rounded-lg">
            <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800">Invoices</h2>
        </div>
        <button
          onClick={exportAllToPDF}
          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 px-4 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export All as PDF
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Client
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Qty
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total
              </th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{invoice.clientName}</td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {new Date(invoice.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{invoice.itemDescription}</td>
                <td className="px-4 py-3 text-sm text-gray-600 text-right">{invoice.quantity}</td>
                <td className="px-4 py-3 text-sm text-gray-600 text-right">
                  ${invoice.price.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                  ${invoice.total.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-sm text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => generatePDF(invoice)}
                      className="bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-700 py-1.5 px-3 rounded-md transition-all duration-200 text-sm font-medium flex items-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      PDF
                    </button>
                    <button
                      onClick={() => onDeleteInvoice(invoice.id)}
                      className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-1.5 px-3 rounded-md transition-all duration-200 text-sm font-medium flex items-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50">
            <tr>
              <td colSpan="5" className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                Grand Total:
              </td>
              <td className="px-4 py-3 text-right text-sm font-bold text-blue-600">
                ${invoices.reduce((sum, inv) => sum + inv.total, 0).toFixed(2)}
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}

export default InvoiceList;
