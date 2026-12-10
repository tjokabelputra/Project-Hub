import React from 'react';
import PropTypes from 'prop-types';
import ProjectStatusChart from './ProjectStatusChart.jsx';
import ProjectStepChart from './ProjectStepChart.jsx';
import PriorityProjectCard from './PriorityProjectCard.jsx';

function DashboardChartsSectionComponent({ dashboardData }) {
  return (
    <div className="dashboard-page__chart-section">
      <div className="dashboard-page__chart-item">
        <ProjectStatusChart
          statusCounts={dashboardData.statusCounts}
          totalProjects={dashboardData.totalProjects}
        />
      </div>
      <div className="dashboard-page__chart-item dashboard-page__chart-item--wide">
        <ProjectStepChart
          stageCounts={dashboardData.deliveryPhaseCounts}
        />
      </div>
      <div className="dashboard-page__chart-item">
        <PriorityProjectCard priorities={dashboardData.priorities}/>
      </div>
    </div>
  );
}

DashboardChartsSectionComponent.propTypes = {
  dashboardData: PropTypes.shape({
    statusCounts: PropTypes.object,
    totalProjects: PropTypes.number,
    deliveryPhaseCounts: PropTypes.object,
    priorities: PropTypes.object,
  }).isRequired,
};

export default DashboardChartsSectionComponent;