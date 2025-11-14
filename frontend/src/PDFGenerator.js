import React from 'react';
import axios from 'axios';

const PDFGenerator = () => {
  const handleGeneratePDF = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/orders/generate-pdf', {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'orders_report.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  return (
    <div>
      <button onClick={handleGeneratePDF}>Reports</button>
    </div>
  );
};

export default PDFGenerator;
