import React from 'react';
import PropTypes from 'prop-types';
import GeneralInputComponent from '../../Input/GeneralInputComponent.jsx';

function StagesInputComponent({ steps, planDate, onPlanDateChange, realDate, onRealDateChange, note, onNoteChange }) {
  return (
    <div className="steps-input-component">
      <h3>{steps}</h3>
      <div className="steps-input__input-section">
        <GeneralInputComponent
          type="date"
          id="plan"
          label="Tanggal Rencana"
          placeholder=""
          value={planDate}
          onChange={(event) => onPlanDateChange(event.target.value)}/>
        <GeneralInputComponent
          type="date"
          id="real"
          label="Tanggal Realisasi"
          placeholder=""
          value={realDate}
          onChange={(event) => onRealDateChange(event.target.value)}/>
        <GeneralInputComponent
          id="note"
          label="Catatan"
          placeholder="Masukan Catatan"
          value={note}
          onChange={(event) => onNoteChange(event.target.value)}
          isHigh={true}/>
      </div>
    </div>
  );
}

StagesInputComponent.propTypes = {
  steps: PropTypes.string.isRequired,
  planDate: PropTypes.string.isRequired,
  onPlanDateChange: PropTypes.func.isRequired,
  realDate: PropTypes.string.isRequired,
  onRealDateChange: PropTypes.func.isRequired,
  note: PropTypes.string.isRequired,
  onNoteChange: PropTypes.func.isRequired
};

export default StagesInputComponent;