import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import ProjectInputHeaderComponent from '../ProjectInputHeaderComponent.jsx';
import SubPageIndicatorComponent from '../SubPageIndicatorComponent.jsx';
import GeneralInputComponent from '../../Input/GeneralInputComponent.jsx';
import DropdownInputComponent from '../../Input/DropdownInputComponent.jsx';
import SearchableSelectComponent from '../../Input/SearchableSelectComponent.jsx';
import { useDispatch, useSelector } from 'react-redux';
import PageFooterComponent from '../PageFooterComponent.jsx';
import { asyncGetEnums } from '../../../states/enums/action.js';
import { formatLabel } from '../../../util/util.js';
import { asyncGetPms } from '../../../states/pms/action.js';
import { asyncGetBps } from '../../../states/bps/action.js';
import { asyncGetUnits } from '../../../states/unit/action.js';
import ProjectBasicInfoFormComponent from '../InfoInput/ProjectBasicInfoFormComponent.jsx';
import ProjectAssignmentFormComponent from '../InfoInput/ProjectAssignmentFormComponent.jsx';

function ProjectInfoComponent({ pageIndex, type, onBackPressed, projectInfo, onPreviousPage, onNextPage, isEdit })
{
  const pms = useSelector((states) => states.pms);
  const bps = useSelector((states) => states.bps);
  const units = useSelector((states) => states.units);
  const enums = useSelector((states) => states.enums);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncGetPms());
    dispatch(asyncGetBps());
    dispatch(asyncGetUnits());
    dispatch(asyncGetEnums());
  }, [dispatch]);

  const inputListFirst = [
    projectInfo.name,
    projectInfo.description,
    projectInfo.category,
    projectInfo.status,
    projectInfo.priority,
    ...(type !== 'New' && !isEdit
      ? [projectInfo.code]
      : []),
  ];

  const inputListSecond = [
    projectInfo.pm,
    projectInfo.bp,
    projectInfo.requestingUnit,
    projectInfo.owner,
    projectInfo.workingUnits,
    projectInfo.projectDate,
    projectInfo.targetGoLive,
  ];

  return (
    <div className="project-input-layout__first">
      <ProjectInputHeaderComponent onBackPressed={onBackPressed} isEdit={isEdit} />
      <div className="project-info__main">
        <SubPageIndicatorComponent currentPage={pageIndex} />
        <div className="project-info__input-layout">
          <div>
            <p className="project-info__title">Informasi Project</p>
            {pageIndex === 2 ? (
              <ProjectBasicInfoFormComponent
                type={type}
                isEdit={isEdit}
                projectInfo={projectInfo}
                enums={enums}
              />
            ) : (
              <ProjectAssignmentFormComponent
                projectInfo={projectInfo}
                pms={pms}
                bps={bps}
                units={units}
              />
            )}
          </div>
        </div>
        <PageFooterComponent
          listInputs={pageIndex === 2 ? inputListFirst : inputListSecond}
          onPreviousPage={(isEdit && pageIndex === 2) ? onBackPressed :onPreviousPage}
          onNextPage={onNextPage} />
      </div>
    </div>
  );
}

ProjectInfoComponent.propTypes = {
  pageIndex: PropTypes.number.isRequired,
  type: PropTypes.string.isRequired,
  onBackPressed: PropTypes.func.isRequired,
  projectInfo: PropTypes.shape({
    code: PropTypes.string.isRequired,
    onCodeChange: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    onNameChange: PropTypes.func.isRequired,
    description: PropTypes.string.isRequired,
    onDescChange: PropTypes.func.isRequired,
    category: PropTypes.string.isRequired,
    setCategory: PropTypes.func.isRequired,
    status: PropTypes.string.isRequired,
    setStatus: PropTypes.func.isRequired,
    priority: PropTypes.string.isRequired,
    setPriority: PropTypes.func.isRequired,
    pm: PropTypes.string.isRequired,
    setPM: PropTypes.func.isRequired,
    bp: PropTypes.string.isRequired,
    setBP: PropTypes.func.isRequired,
    requestingUnit: PropTypes.string.isRequired,
    setUnit: PropTypes.func.isRequired,
    owner: PropTypes.string.isRequired,
    onOwnerChange: PropTypes.func.isRequired,
    workingUnits: PropTypes.arrayOf(PropTypes.string).isRequired,
    setWorkingUnits: PropTypes.func.isRequired,
    projectDate: PropTypes.string.isRequired,
    onProjectDateChange: PropTypes.func.isRequired,
    targetGoLive: PropTypes.string.isRequired,
    onTargetDateChange: PropTypes.func.isRequired,
  }).isRequired,
  onPreviousPage: PropTypes.func.isRequired,
  onNextPage: PropTypes.func.isRequired,
  isEdit: PropTypes.bool.isRequired,
};

export default ProjectInfoComponent;