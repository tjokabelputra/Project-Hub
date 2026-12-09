import React, { useEffect, useState } from 'react';
import ProjectListComponent from '../components/ProjectPage/SubPage/ProjectListComponent.jsx';
import ProjectTypeComponent from '../components/ProjectPage/SubPage/ProjectTypeComponent.jsx';
import ProjectInfoComponent from '../components/ProjectPage/SubPage/ProjectInfoComponent.jsx';
import ProjectStagesDocumentsComponent from '../components/ProjectPage/SubPage/ProjectStagesDocumentsComponent.jsx';
import ProjectReviewComponent from '../components/ProjectPage/SubPage/ProjectReviewComponent.jsx';
import documentApi from '../util/api/documentApi.js';
import { useDispatch, useSelector } from 'react-redux';
import projectApi from '../util/api/projectApi.js';
import { asyncGetProjects } from '../states/projects/action.js';
import useProjectWizard from '../hooks/useProjectWizard.js';
import useProjectForm from '../hooks/useProjectForm.js';
import useProjectDocuments from '../hooks/useProjectDocuments.js';
import { createProjectPayload, createProjectReviewData } from '../util/projectPayload.js';

function ProjectPage() {
  const { pageIndex, nextPage, prevPage, goToPage, resetWizard } = useProjectWizard();
  const form = useProjectForm();
  const documents = useProjectDocuments();
  const [isEdit, setIsEdit] = useState(false);

  const dispatch = useDispatch();
  const pms = useSelector((states) => states.pms);
  const bps = useSelector((states) => states.bps);
  const units = useSelector((states) => states.units);
  const projectsState = useSelector((states) => states.projects);
  const projects = projectsState.data;
  const pagination = projectsState.pagination;

  useEffect(() => {
    dispatch(asyncGetProjects(1, 10));
  }, [dispatch]);

  const resetForms = () => {
    form.resetInput();
    documents.resetDocuments();
  };

  const onBackPressed = () => {
    resetWizard();
    setIsEdit(false);
    resetForms();
  };

  const onPreviousProjectInfo = () => {
    if (pageIndex === 2 && !isEdit) {
      form.resetInput();
      documents.resetDocuments();

      goToPage(1);
      return;
    }

    prevPage();
  };

  const onPageChange = (page) => {
    dispatch(asyncGetProjects(page, 10));
  };

  const onEditProject = async (projectId) => {
    try {
      const editedProject = await projectApi.getProjectDetail(projectId);

      if (!editedProject) return;

      form.setProject(editedProject);
      documents.setProjectDocuments(editedProject.documents);

      setIsEdit(true);
      goToPage(2);
    }
    catch (error) {
      alert(error.message || 'Failed to load project detail.');
    }
  };

  const projectPayload = createProjectPayload({ form, pms, bps, units, documents: documents.supportingDocuments });
  const newProject = createProjectReviewData({ form, documents: documents.supportingDocuments });

  const onAddProject = async () => {
    try {
      const response = await projectApi.addProject(projectPayload);

      const projectId = response?.data?.id ?? response?.id;

      if (projectPayload.newDocuments.length > 0) {
        if (!projectId) {
          throw new Error('Project ID was not returned by the API.');
        }
        await projectApi.addDocument(projectId, projectPayload.newDocuments);
      }

      dispatch(asyncGetProjects(1, 10));

      return true;
    }
    catch (error) {
      alert(error.message);
      return false;
    }
  };

  const onSubmitEdit = async () => {
    try {
      await projectApi.editProject({
        id: form.id,
        ...projectPayload,
      });

      await projectApi.editDeliveryPhases(form.id, projectPayload.deliveryPhases);

      if (projectPayload.newDocuments.length > 0) {
        await projectApi.addDocument(form.id, projectPayload.newDocuments);
      }

      dispatch(asyncGetProjects(1, 10));

      return true;
    }
    catch (error) {
      alert(error.message);
      return false;
    }
  };

  const addNewProject = async () => {
    const success = await onAddProject();

    if (!success) return;

    resetWizard();
    resetForms();
  };

  const editProject = async () => {
    const success = await onSubmitEdit();

    if (!success) return;

    resetWizard();
    setIsEdit(false);
    resetForms();
  };

  const projectInfo = {
    code: form.code,
    onCodeChange: form.onCodeChange,
    name: form.name,
    onNameChange: form.onNameChange,
    description: form.description,
    onDescChange: form.onDescChange,
    category: form.category,
    setCategory: form.setCategory,
    status: form.status,
    setStatus: form.setStatus,
    priority: form.priority,
    setPriority: form.setPriority,
    pm: form.pm,
    setPM: form.setPM,
    bp: form.bp,
    setBP: form.setBP,
    requestingUnit: form.requestingUnit,
    setUnit: form.setUnit,
    owner: form.owner,
    onOwnerChange: form.onOwnerChange,
    workingUnits: form.workingUnits,
    setWorkingUnits: form.setWorkingUnits,
    projectDate: form.projectDate,
    onProjectDateChange: form.onProjectDateChange,
    targetGoLive: form.targetGoLive,
    onTargetDateChange: form.onTargetDateChange,
  };

  const onDownloadDocument = async (documentId, documentName) => {
    try {
      const fileBlob = await documentApi.downloadDocument(documentId);

      const downloadUrl = window.URL.createObjectURL(fileBlob);

      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = documentName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(downloadUrl);
    }
    catch (error) {
      alert(`Failed to download document: ${error.message}`);
    }
  };

  return (
    <section className="project-page">
      { pageIndex === 0 &&
          (
            <ProjectListComponent
              projects={projects}
              pagination={pagination}
              onPageChange={onPageChange}
              nextPage={nextPage}
              onEditProject={onEditProject}
              onDownloadDocument={onDownloadDocument}/>
          )
      }
      { pageIndex === 1 &&
          (
            <ProjectTypeComponent
              pageIndex={pageIndex}
              type={form.projectType}
              onTypeChange={form.setProjectType}
              onBackPressed={onBackPressed}
              nextPage={nextPage}/>
          )
      }
      { (pageIndex === 2 || pageIndex === 3) && (
        <ProjectInfoComponent
          pageIndex={pageIndex}
          type={form.projectType}
          onBackPressed={onBackPressed}
          projectInfo={projectInfo}
          onPreviousPage={onPreviousProjectInfo}
          onNextPage={nextPage}
          isEdit={isEdit}/>
      )}
      { pageIndex === 4 && (
        <ProjectStagesDocumentsComponent
          onBackPressed={onBackPressed}
          pageIndex={pageIndex}
          stagesHistory={form.stagesHistory}
          setStagesHistory={form.setStagesHistory}
          supportingDocuments={documents.supportingDocuments}
          setSupportingDocuments={documents.setSupportingDocuments}
          onDownloadDocument={documents.onDownloadDocument}
          onPreviousPage={prevPage}
          onNextPage={nextPage}/>
      )}
      { pageIndex === 5 && (
        <ProjectReviewComponent
          onBackPressed={onBackPressed}
          onPreviousPage={prevPage}
          pageIndex={pageIndex}
          newProject={newProject}
          onDownloadDocument={onDownloadDocument}
          isEdit={isEdit}
          onAddProject={addNewProject}
          onSubmitEdit={editProject}/>
      )}
    </section>
  );
}

export default ProjectPage;