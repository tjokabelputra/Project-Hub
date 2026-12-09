import React from 'react';
import PropTypes from 'prop-types';
import StagesInputComponent from './StagesInputComponent.jsx';
import SDLC_STAGES from '../../../util/sdlc.js';

function StagesFormListComponent({ stagesHistory, onStageChange }) {
  return (
    <div className="project-stages__input-stages">
      <p>Informasi Tahapan Rencana</p>
      <div className="project-stages__stages">
        {SDLC_STAGES.map(({ phase, label }) => {
          const stageData = stagesHistory.find(
            (item) => item.phase === phase
          );
          return (
            <StagesInputComponent
              key={phase}
              steps={label}
              planDate={stageData?.tanggalRencana || ''}
              onPlanDateChange={(value) =>
                onStageChange(
                  phase,
                  'tanggalRencana',
                  value
                )
              }
              realDate={stageData?.tanggalRealisasi || ''}
              onRealDateChange={(value) =>
                onStageChange(
                  phase,
                  'tanggalRealisasi',
                  value
                )
              }
              note={stageData?.catatan || ''}
              onNoteChange={(value) =>
                onStageChange(
                  phase,
                  'catatan',
                  value
                )
              }
            />
          );
        })}
      </div>
    </div>
  );
}

StagesFormListComponent.propTypes = {
  stagesHistory: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]),
      phase: PropTypes.string.isRequired,
      tanggalRencana: PropTypes.string,
      tanggalRealisasi: PropTypes.string,
      catatan: PropTypes.string,
    })
  ).isRequired,
  onStageChange: PropTypes.func.isRequired,
};

export default StagesFormListComponent;