import { useRef, useState } from 'react';
import documentApi from '../util/api/documentApi.js';

function useDocumentUpload({ setSupportingDocuments }) {
  const fileInputRef = useRef(null);

  const [deletingObjectKeys, setDeletingObjectKeys] = useState([]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const selectedFile = Array.from(
      event.target.files || []
    );

    if (!selectedFile.length) return;

    setSupportingDocuments((prev) => [
      ...prev,
      ...selectedFile,
    ]);

    event.target.value = '';
  };

  const handleDeleteDocument = async (document) => {
    if (!document) return;

    if (document instanceof File) {
      setSupportingDocuments((prev) =>
        prev.filter((item) => item !== document)
      );

      return;
    }

    if (!document.id) {
      alert(`Document ID tidak ditemukan: ${document}`);

      return;
    }

    setDeletingObjectKeys((prev) => [
      ...prev,
      document.id
    ]);

    try {
      await documentApi.deleteDocument(document.id);

      setSupportingDocuments((prev) =>
        prev.filter((item) => item.id !== document.id)
      );
    }
    catch (error) {
      alert(`Gagal menghapus: ${error.message}`);
    }
    finally {
      setDeletingObjectKeys((prev) =>
        prev.filter((id) => id !== document.id)
      );
    }
  };

  return {
    fileInputRef,
    deletingObjectKeys,
    handleUploadClick,
    handleFileChange,
    handleDeleteDocument,
  };
}

export default useDocumentUpload;