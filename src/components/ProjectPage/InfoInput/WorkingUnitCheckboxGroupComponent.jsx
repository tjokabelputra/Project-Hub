import React from 'react';
import PropTypes from 'prop-types';

const WORKING_UNITS = ['ADV', 'RDL', 'WDL', 'DMA'];

function WorkingUnitCheckboxGroupComponent({ value = [], onChange }) {
  const handleChange = (unit, checked) => {
    if (checked) {
      onChange([...value, unit]);
    } else {
      onChange(value.filter((item) => item !== unit));
    }
  };

  return (
    <div className="project-info__developer">
      <label className="project-info__developer-label">Unit Kerja</label>
      <div className="project-info__developer-options">
        {WORKING_UNITS.map((unit) => (
          <label
            key={unit}
            className="project-info__developer-option">
            <input
              type="checkbox"
              checked={value.includes(unit)}
              onChange={(e) =>
                handleChange(unit, e.target.checked)
              }/>
            <span>{unit}</span>
          </label>
        ))}
      </div>
      <small>Pilih satu atau lebih.</small>
    </div>
  );
}

WorkingUnitCheckboxGroupComponent.propTypes = {
  value: PropTypes.arrayOf(PropTypes.string),
  onChange: PropTypes.func.isRequired,
};

export default WorkingUnitCheckboxGroupComponent;
