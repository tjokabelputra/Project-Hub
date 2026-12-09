import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { FaPlus } from 'react-icons/fa';
import ProjectListTable from '../ProjectListTable.jsx';
import { useSelector, useDispatch } from 'react-redux';
import FilterComponent from '../../FilterComponent.jsx';
import { asyncFilterProject, asyncGetProjects } from '../../../states/projects/action.js';
import projectApi from '../../../util/api/projectApi.js';

function ProjectListComponent({ projects, pagination, onPageChange, nextPage, onEditProject, onDownloadDocument }) {
  const authUser = useSelector((states) => states.authUser);
  const dispatch = useDispatch();
  const [filterIndex, setFilterIndex] = useState(0);

  const filters = [
    { label: 'Semua' },
    { label: 'ARF', status: 'ARCHITECTURE_REVIEW_FORUM' },
    { label: 'Detailing Requirement', status: 'DETAILING_REQUIREMENT_DESIGN' },
    { label: 'Development', status: 'DEVELOPMENT' },
    { label: 'TCB', status: 'TESTING_CONTROL_BOARD' },
    { label: 'Testing', status: 'TESTING' },
    { label: 'Security Test', status: 'SECURITY_TEST' },
    { label: 'Infrastructure Prep', status: 'INFRASTRUCTURE_PREPARATION' },
    { label: 'Deployment Prep', status: 'DEPLOYMENT_PREPARATION' },
    { label: 'RCB', status: 'RELEASE_CONTROL_BOARD' },
    { label: 'Deployment', status: 'DEPLOYMENT' },
    { label: 'PTR', status: 'PRODUCTION_TRIAL_RUN' },
    { label: 'Live Implementation', status: 'LIVE_IMPLEMENTATION' },
    { label: 'Selesai', status: 'SELESAI' }
  ];

  const onFilterChange = (index) => {
    setFilterIndex(index);

    const selectedFilter = filters[index];

    if (index === 0) {
      dispatch(asyncGetProjects(1, 10));
      return;
    }

    dispatch(asyncFilterProject({
      page: 1,
      appliedFilter: {
        status: selectedFilter.status
      }
    }));
  };

  const onDeleteProject = async (projectId) => {
    try {
      await projectApi.deleteProject(projectId);

      const currentPage = pagination.page || 1;
      const limit = pagination.limit || 10;

      const nextPageNumber =
          pagination.total - 1 <= (currentPage - 1) * limit
            ? Math.max(1, currentPage - 1)
            : currentPage;

      const selectedFilter = filters[filterIndex];

      if (filterIndex === 0) {
        await dispatch(asyncGetProjects(nextPageNumber, limit));
      }
      else {
        await dispatch(asyncFilterProject({
          page: nextPageNumber,
          appliedFilter: {
            status: selectedFilter.status
          }
        }));
      }
    }
    catch (error) {
      alert(error.message);
    }
  };

  return (
    <section className="project-list">
      <div className="project-list__header">
        <div className="project-list__header-text">
          <h1>Project</h1>
          <p>Kelola dan pantau seluruh project Anda.</p>
        </div>
        <div className="project-list__header-action">
          {authUser.role !== 'VIEWER' && (
            <button onClick={nextPage}>
              <FaPlus /> Upload Project
            </button>
          )}
        </div>
      </div>
      <FilterComponent
        filters={filters}
        filterIndex={filterIndex}
        setFilterIndex={onFilterChange}
      />
      <ProjectListTable
        projects={projects}
        pagination={pagination}
        onPageChange={onPageChange}
        onDeleteProject={onDeleteProject}
        onEditProject={onEditProject}
        onDownloadDocument={onDownloadDocument}
      />
    </section>
  );
}

ProjectListComponent.propTypes = {
  projects: PropTypes.array.isRequired,
  pagination: PropTypes.object.isRequired,
  onPageChange: PropTypes.func.isRequired,
  nextPage: PropTypes.func.isRequired,
  onEditProject: PropTypes.func.isRequired,
  onDownloadDocument: PropTypes.func
};

export default ProjectListComponent;