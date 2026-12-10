import React from 'react';
import PropTypes from 'prop-types';
import SearchableSelectComponent from '../Input/SearchableSelectComponent.jsx';
import UpdateListTable from './UpdateListTable.jsx';

function UpdateHistoryPanelComponent({ updates, projectOptions, historyProjectId, onHistoryProjectChange }) {
  return (
    <div className="input-update__history">
      <div className="input-update__history-header">
        <div className="input-update__history-title">
          <p>Update History</p>
        </div>
        <div className="input-update__project-select">
          <SearchableSelectComponent
            options={projectOptions}
            value={
              projectOptions.find(
                (option) => option.id === historyProjectId
              )?.value || ''
            }
            onValueChange={onHistoryProjectChange}
            id="history-project"
            placeholder="Pilih project..."/>
        </div>
      </div>
      <UpdateListTable updates={updates} />
    </div>
  );
}

UpdateHistoryPanelComponent.propTypes = {
  updates: PropTypes.object.isRequired,
  projectOptions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]).isRequired,
      value: PropTypes.string.isRequired,
    })
  ).isRequired,
  historyProjectId: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  onHistoryProjectChange: PropTypes.func.isRequired,
};

export default UpdateHistoryPanelComponent;