import React from 'react';
import PropTypes from 'prop-types';
import DashboardActivityChart from './DashboardActivityChart.jsx';
import ProjectTimeline from './ProjectTimeline.jsx';

function DashboardExtraSectionComponent({ activityData, timelineProjects }) {
  return (
    <div className="dashboard-page__extra-section">
      <DashboardActivityChart data={activityData} />
      <ProjectTimeline projects={timelineProjects} />
    </div>
  );
}

DashboardExtraSectionComponent.propTypes = {
  activityData: PropTypes.array.isRequired,
  timelineProjects: PropTypes.array.isRequired,
};

export default DashboardExtraSectionComponent;