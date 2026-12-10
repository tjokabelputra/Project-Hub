import React from 'react';
import PropTypes from 'prop-types';
import DASHBOARD_CARDS from '../../../util/dashboardCards.js';
import StatusCard from './StatusCard.jsx';

function StatusProjectCardsComponent({ dashboardData }) {
  const projectCards = DASHBOARD_CARDS.map((card) => ({
    ...card,
    content:
            card.countKey === 'totalProjects'
              ? dashboardData.totalProjects
              : dashboardData.statusCounts?.[card.countKey] ?? 0,
  }));
  return (
    <div className="dashboard-page__project-status">
      {projectCards.map((card) => (
        <StatusCard
          key={card.status}
          status={card.status}
          icon={card.icon}
          title={card.title}
          content={card.content}/>
      ))}
    </div>
  );
}

StatusProjectCardsComponent.propTypes = {
  dashboardData: PropTypes.shape({
    totalProjects: PropTypes.number,
    statusCounts: PropTypes.object,
  }).isRequired,
};

export default StatusProjectCardsComponent;