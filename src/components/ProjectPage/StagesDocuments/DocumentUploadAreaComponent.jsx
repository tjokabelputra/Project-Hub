import React from 'react';
import PropTypes from 'prop-types';
import { LuCloudUpload } from 'react-icons/lu';

function DocumentUploadAreaComponent({ fileInputRef, onUploadClick, onFileChange }) {
  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.xlsx"
        hidden
        onChange={onFileChange}/>
      <div
        className="project-stages__upload-doc"
        onClick={onUploadClick}
        role="button"
        tabIndex={0}>
        <div className="project-stages__upload-icon">
          <LuCloudUpload />
        </div>
        <div className="project-stages__upload-info">
          <p>Klik untuk upload</p>
          <p>Format: PDF, DOC, XLSX</p>
        </div>
      </div>
    </div>
  );
}

DocumentUploadAreaComponent.propTypes = {
  fileInputRef: PropTypes.shape({
    current: PropTypes.instanceOf(
      typeof HTMLInputElement !== 'undefined'
        ? HTMLInputElement
        : Object
    ),
  }).isRequired,
  onUploadClick: PropTypes.func.isRequired,
  onFileChange: PropTypes.func.isRequired,
};

export default DocumentUploadAreaComponent;