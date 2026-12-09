import React from 'react';
import PropTypes from 'prop-types';
import SearchableSelectComponent from '../../input/SearchableSelectComponent.jsx';
import GeneralInputComponent from '../../input/GeneralInputComponent.jsx';
import WorkingUnitCheckboxGroupComponent from './WorkingUnitCheckboxGroupComponent.jsx';

function ProjectAssignmentFormComponent({ projectInfo, pms, bps, units }) {
  const {
    pm, setPM,
    bp, setBP,
    requestingUnit, setUnit,
    owner, onOwnerChange,
    workingUnits, setWorkingUnits,
    projectDate, onProjectDateChange,
    targetGoLive, onTargetDateChange,
  } = projectInfo;

  return (
    <div className="project-info__inputs">
      <SearchableSelectComponent
        id="pm"
        label="Nama PM"
        placeholder="Masukan Nama PM"
        options={pms}
        optionsId="nama"
        optionsValue="nama"
        value={pm}
        onValueChange={setPM}/>
      <SearchableSelectComponent
        id="bp"
        label="Nama BP"
        placeholder="Masukan Nama BP"
        options={bps}
        optionsId="nama"
        optionsValue="nama"
        value={bp}
        onValueChange={setBP}/>
      <SearchableSelectComponent
        id="unit"
        label="Unit Pengusul"
        placeholder="Masukan Nama Unit"
        options={units}
        optionsId="nama"
        optionsValue="nama"
        value={requestingUnit}
        onValueChange={setUnit}/>
      <GeneralInputComponent
        id="owner"
        label="Owner/PIC"
        type="text"
        placeholder="Masukan Owner/PIC"
        value={owner}
        onChange={onOwnerChange}/>
      <WorkingUnitCheckboxGroupComponent
        value={workingUnits}
        onChange={setWorkingUnits}
      />
      <GeneralInputComponent
        id="date"
        label="Tanggal Project"
        type="date"
        placeholder=""
        value={projectDate}
        onChange={onProjectDateChange} />
      <GeneralInputComponent
        id="date"
        label="Target Go Live"
        type="date"
        placeholder=""
        value={targetGoLive}
        onChange={onTargetDateChange}/>
    </div>
  );
}

ProjectAssignmentFormComponent.propTypes = {
  projectInfo: PropTypes.shape({
    pm: PropTypes.string.isRequired,
    setPM: PropTypes.func.isRequired,
    bp: PropTypes.string.isRequired,
    setBP: PropTypes.func.isRequired,
    requestingUnit: PropTypes.string.isRequired,
    setUnit: PropTypes.func.isRequired,
    owner: PropTypes.string.isRequired,
    onOwnerChange: PropTypes.func.isRequired,
    workingUnits: PropTypes.arrayOf(
      PropTypes.string
    ).isRequired,
    setWorkingUnits: PropTypes.func.isRequired,
    projectDate: PropTypes.string.isRequired,
    onProjectDateChange: PropTypes.func.isRequired,
    targetGoLive: PropTypes.string.isRequired,
    onTargetDateChange: PropTypes.func.isRequired,
  }).isRequired,
  pms: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,
  bps: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,
  units: PropTypes.arrayOf(
    PropTypes.object
  ).isRequired,
};

export default ProjectAssignmentFormComponent;