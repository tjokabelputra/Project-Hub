import React from 'react';
import PropTypes from 'prop-types';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const STATUS_CONFIG = [
  {
    status: 'ARCHITECTURE_REVIEW_FORUM',
    name: 'Architecture Review Forum',
    color: '#1D4ED8'
  },
  {
    status: 'DETAILING_REQUIREMENT_DESIGN',
    name: 'Detailing Requirement Design',
    color: '#4338CA'
  },
  {
    status: 'DEVELOPMENT',
    name: 'Development',
    color: '#7E22CE'
  },
  {
    status: 'TESTING_CONTROL_BOARD',
    name: 'Testing Control Board',
    color: '#9D174D'
  },
  {
    status: 'TESTING',
    name: 'Testing',
    color: '#BE123C'
  },
  {
    status: 'SECURITY_TEST',
    name: 'Security Test',
    color: '#B91C1C'
  },
  {
    status: 'INFRASTRUCTURE_PREPARATION',
    name: 'Infrastructure Preparation',
    color: '#C2410C'
  },
  {
    status: 'DEPLOYMENT_PREPARATION',
    name: 'Deployment Preparation',
    color: '#A16207'
  },
  {
    status: 'RELEASE_CONTROL_BOARD',
    name: 'Release Control Board',
    color: '#0F766E'
  },
  {
    status: 'DEPLOYMENT',
    name: 'Deployment',
    color: '#047857'
  },
  {
    status: 'PRODUCTION_TRIAL_RUN',
    name: 'Production Trial Run',
    color: '#166534'
  },
  {
    status: 'LIVE_IMPLEMENTATION',
    name: 'Live Implementation',
    color: '#155E75'
  },
  {
    status: 'SELESAI',
    name: 'Selesai',
    color: '#15803D'
  }
];

function ProjectStatusChart({ statusCounts, totalProjects }) {
  const statusData = STATUS_CONFIG.map((item) => ({
    ...item,
    value: statusCounts?.[item.status] ?? 0
  }));

  const chartData = statusData.filter((item) => item.value > 0);

  return (
    <div className="project-status-chart">
      <p className="project-status-chart__title">Status Project</p>
      <div className="project-status-chart__content">
        <div className="project-status-chart__donut">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius="65%"
                outerRadius="90%"
                paddingAngle={0}
                stroke="none"
              >
                {chartData.map((item) => (
                  <Cell
                    key={item.status}
                    fill={item.color}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="project-status-chart__center">
            <p className="project-status-chart__center-count">
              {totalProjects}
            </p>
            <p className="project-status-chart__center-title">
              Projects
            </p>
          </div>
        </div>
      </div>
      <div className="project-status-chart__legend">
        {statusData.map((item) => (
          <div
            key={item.status}
            className="project-status-chart__legend-item"
          >
            <span
              className="project-status-chart__dot"
              style={{ backgroundColor: item.color }}
            />
            <span className="project-status-chart__name">
              {item.name}
            </span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

ProjectStatusChart.propTypes = {
  statusCounts: PropTypes.object.isRequired,
  totalProjects: PropTypes.number.isRequired
};

export default ProjectStatusChart;