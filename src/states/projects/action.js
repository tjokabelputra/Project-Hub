import projectApi from '../../util/api/projectApi.js';

const ActionType = {
  RECEIVE_PROJECTS: 'RECEIVE_PROJECTS',
};

function receiveProjectActionCreator(data, pagination) {
  return {
    type: ActionType.RECEIVE_PROJECTS,
    payload: {
      data,
      pagination,
    },
  };
}

function asyncGetProjects(page = 1, limit = 100) {
  return async (dispatch) => {
    try {
      const result = await projectApi.getProjects({ page, limit });

      dispatch(
        receiveProjectActionCreator(
          result.data,
          result.pagination
        )
      );
    }
    catch (error) {
      alert(error.message);
    }
  };
}

function asyncFilterProject({ page = 1, appliedFilter = {} }) {
  return async (dispatch) => {
    try {
      const result = await projectApi.filterProject({
        page,
        search: appliedFilter.name,
        status: appliedFilter.status,
        kategori: appliedFilter.category,
        unitId: appliedFilter.unitId,
        prioritas: appliedFilter.priority,
        phase: appliedFilter.step,
        tahun: appliedFilter.year,
        pmId: appliedFilter.pmId,
        bpId: appliedFilter.bpId,
        unitKerjaDeveloper: appliedFilter.workUnit,
      });

      dispatch(
        receiveProjectActionCreator(
          result.data,
          result.pagination
        )
      );
    }
    catch (error) {
      alert(error.message);
    }
  };
}

function asyncEditProject(editedProject) {
  return async (dispatch) => {
    try {
      await projectApi.editProject(editedProject);
      await projectApi.editStages(editedProject.id, editedProject.stages);
      if (editedProject.newDocuments.length > 0) {
        await projectApi.addDocument(editedProject.id, editedProject.newDocuments);
      }
      const projects = await projectApi.getProjects(1);
      dispatch(receiveProjectActionCreator(projects));

      return true;
    }
    catch (error) {
      alert(error.message);
    }
  };
}

export {
  ActionType,
  receiveProjectActionCreator,
  asyncGetProjects,
  asyncFilterProject,
  asyncEditProject,
};