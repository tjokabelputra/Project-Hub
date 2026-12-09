import React from 'react';
import PropTypes from 'prop-types';
import ProjectInputHeaderComponent from '../ProjectInputHeaderComponent.jsx';
import SubPageIndicatorComponent from '../SubPageIndicatorComponent.jsx';
import DocumentListComponent from '../DocumentListComponent.jsx';
import PageFooterComponent from '../PageFooterComponent.jsx';
import useProjectStages from '../../../hooks/useProjectStages.js';
import useDocumentUpload from '../../../hooks/useDocumentUpload.js';
import StagesFormListComponent from '../StagesDocuments/StagesFormListComponent.jsx';
import DocumentUploadAreaComponent from '../StagesDocuments/DocumentUploadAreaComponent.jsx';

function ProjectStagesDocumentsComponent({ onBackPressed, pageIndex, stagesHistory, setStagesHistory, supportingDocuments, setSupportingDocuments, onDownloadDocument, onPreviousPage, onNextPage }) {
  const { handleStageChange } = useProjectStages({ setStagesHistory });
  const {
    fileInputRef,
    deletingObjectKeys,
    handleUploadClick,
    handleFileChange,
    handleDeleteDocument
  } = useDocumentUpload({ setSupportingDocuments });

  return (
    <div className="project-input-layout__second">
      <ProjectInputHeaderComponent
        onBackPressed={onBackPressed}
      />
      <div className="project-stages__main">
        <SubPageIndicatorComponent currentPage={pageIndex} />
        <div className="project-stages__input-layout">
          <div className="project-stages__input-section">
            <StagesFormListComponent
              stagesHistory={stagesHistory}
              onStageChange={handleStageChange} />
            <div className="project-stages__input-documents">
              <p>Upload Dokumen Pendukung (Opsional)</p>
              <div className="project-stages__preview-doc">
                <DocumentListComponent
                  supportingDocuments={supportingDocuments}
                  isDelete={true}
                  onDownload={onDownloadDocument}
                  onDeleteDocuments={handleDeleteDocument}
                  deletingObjectKeys={deletingObjectKeys}
                />
              </div>
              <DocumentUploadAreaComponent
                fileInputRef={fileInputRef}
                onUploadClick={handleUploadClick}
                onFileChange={handleFileChange} />
            </div>
          </div>
        </div>
        <PageFooterComponent
          listInputs={stagesHistory}
          onPreviousPage={onPreviousPage}
          onNextPage={onNextPage}
        />
      </div>
    </div>
  );
}

ProjectStagesDocumentsComponent.propTypes = {
  onBackPressed: PropTypes.func.isRequired,
  pageIndex: PropTypes.number.isRequired,
  stagesHistory: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,
  setStagesHistory: PropTypes.func.isRequired,
  supportingDocuments: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.instanceOf(
        typeof File !== 'undefined' ? File : Object
      ),
      PropTypes.object,
    ])
  ).isRequired,
  setSupportingDocuments: PropTypes.func.isRequired,
  onDownloadDocument: PropTypes.func.isRequired,
  onPreviousPage: PropTypes.func.isRequired,
  onNextPage: PropTypes.func.isRequired,
};

export default ProjectStagesDocumentsComponent;
