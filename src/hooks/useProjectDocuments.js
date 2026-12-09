import { useState } from 'react';
import documentApi from '../util/api/documentApi.js';

function useProjectDocuments() {
  const [supportingDocuments, setSupportingDocuments] = useState([]);

  const onDownloadDocument = async (documentId, documentName) => {
    let downloadUrl;

    try {
      const fileBlob = await documentApi.downloadDocument(documentId);

      downloadUrl = window.URL.createObjectURL(fileBlob);

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = documentName;

      document.body.appendChild(link);
      link.click();
      link.remove();
    }
    catch (error) {
      alert(`Failed to download document: ${error.message}`);
    }
    finally {
      if (downloadUrl) {
        window.URL.revokeObjectURL(downloadUrl);
      }
    }
  };

  const resetDocuments = () => {
    setSupportingDocuments([]);
  };

  const setProjectDocuments = (documents) => {
    setSupportingDocuments(documents || []);
  };

  return {
    supportingDocuments,
    setSupportingDocuments,
    onDownloadDocument,
    resetDocuments,
    setProjectDocuments,
  };
}

export default useProjectDocuments;
