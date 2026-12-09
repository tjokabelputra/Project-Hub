import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import ProjectInputHeaderComponent from '../ProjectInputHeaderComponent.jsx';
import PageIndicatorComponent from '../PageIndicatorComponent.jsx';
import DocumentListComponent from '../DocumentListComponent.jsx';
import { LuCloudUpload } from 'react-icons/lu';
import PageFooterComponent from '../PageFooterComponent.jsx';
import documentApi from '../../../util/api/documentApi.js';
import StepsInputComponent from '../StepsInputComponent.jsx';

const SDLC_STAGES = [
  { phase: 'ARCHITECTURE_REVIEW_FORUM', label: 'Architecture Review Forum' },
  { phase: 'DETAILING_REQUIREMENT_DESIGN', label: 'Detailing Requirement Design' },
  { phase: 'DEVELOPMENT', label: 'Development' },
  { phase: 'TESTING_CONTROL_BOARD', label: 'Testing Control Board' },
  { phase: 'TESTING', label: 'Testing' },
  { phase: 'SECURITY_TEST', label: 'Security Test' },
  { phase: 'INFRASTRUCTURE_PREPARATION', label: 'Infrastructure Preparation' },
  { phase: 'DEPLOYMENT_PREPARATION', label: 'Deployment Preparation' },
  { phase: 'RELEASE_CONTROL_BOARD', label: 'Release Control Board' },
  { phase: 'DEPLOYMENT', label: 'Deployment' },
  { phase: 'PRODUCTION_TRIAL_RUN', label: 'Production Trial Run' },
  { phase: 'LIVE_IMPLEMENTATION', label: 'Live Implementation' },
];

function ProjectStagesComponent({ onBackPressed, pageIndex, stagesHistory, setStagesHistory, supportingDocuments, setSupportingDocuments, onDownloadDocument, onPreviousPage, onNextPage }) {
  const fileInputRef = useRef(null);
  const [deletingObjectKeys, setDeletingObjectKeys] = useState([]);

  const handleStageChange = (phase, field, value) => {
    setStagesHistory((prev) => {
      const existingStage = prev.find(
        (item) => item.phase === phase
      );

      if (existingStage) {
        return prev.map((item) =>
          item.phase === phase
            ? { ...item, [field]: value }
            : item
        );
      }

      return [
        ...prev,
        {
          phase,
          tanggalRencana: null,
          tanggalRealisasi: null,
          catatan: null,
          [field]: value
        }
      ];
    });
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);

    if (!selectedFiles.length) return;

    setSupportingDocuments((prev) => [
      ...prev,
      ...selectedFiles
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
      console.error('Document ID tidak ditemukan:', document);
      return;
    }

    setDeletingObjectKeys((prev) => [...prev, document.id]);

    try {
      await documentApi.deleteDocument(document.id);

      setSupportingDocuments((prev) =>
        prev.filter((item) => item.id !== document.id)
      );
    } catch (error) {
      console.error(error);
      alert(`Gagal menghapus: ${error.message}`);
    } finally {
      setDeletingObjectKeys((prev) =>
        prev.filter((id) => id !== document.id)
      );
    }
  };

  return (
    <div className="project-input-layout__second">
      <ProjectInputHeaderComponent
        onBackPressed={onBackPressed}
      />
      <div className="project-stages__main">
        <PageIndicatorComponent currentPage={pageIndex} />
        <div className="project-stages__input-layout">
          <div className="project-stages__input-section">
            <div className="project-stages__input-stages">
              <p>Informasi Tahapan Rencana</p>
              <div className="project-stages__stages">
                {SDLC_STAGES.map(({ phase, label }) => {
                  const stageData = stagesHistory.find(
                    (item) => item.phase === phase
                  );
                  return (
                    <StepsInputComponent
                      key={phase}
                      steps={label}
                      planDate={stageData?.tanggalRencana || ''}
                      onPlanDateChange={(value) =>
                        handleStageChange(phase, 'tanggalRencana', value)
                      }
                      realDate={stageData?.tanggalRealisasi || ''}
                      onRealDateChange={(value) =>
                        handleStageChange(phase, 'tanggalRealisasi', value)
                      }
                      note={stageData?.catatan || ''}
                      onNoteChange={(value) =>
                        handleStageChange(phase, 'catatan', value)
                      }
                    />
                  );
                })}
              </div>
            </div>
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
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.xlsx"
                  hidden
                  onChange={handleFileChange}
                />

                <div
                  className="project-stages__upload-doc"
                  onClick={handleUploadClick}
                  role="button"
                  tabIndex={0}
                >
                  <div className="project-stages__upload-icon">
                    <LuCloudUpload />
                  </div>

                  <div className="project-stages__upload-info">
                    <p>Klik untuk upload</p>
                    <p>Format: PDF, DOC, XLSX</p>
                  </div>
                </div>
              </div>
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

ProjectStagesComponent.propTypes = {
  onBackPressed: PropTypes.func.isRequired,
  pageIndex: PropTypes.number.isRequired,
  stagesHistory: PropTypes.array.isRequired,
  setStagesHistory: PropTypes.func.isRequired,
  supportingDocuments: PropTypes.array.isRequired,
  setSupportingDocuments: PropTypes.func.isRequired,
  onDownloadDocument: PropTypes.func.isRequired,
  onPreviousPage: PropTypes.func.isRequired,
  onNextPage: PropTypes.func.isRequired
};

export default ProjectStagesComponent;
