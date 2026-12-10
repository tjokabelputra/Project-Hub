import React from 'react';
import PropTypes from 'prop-types';
import {
  Bar,
  BarChart,
  CartesianGrid, Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

const PHASE_CONFIG = [
  {
    phase: 'ARCHITECTURE_REVIEW_FORUM',
    name: 'Architecture Review Forum',
    color: '#1D4ED8'
  },
  {
    phase: 'DETAILING_REQUIREMENT_DESIGN',
    name: 'Detailing Requirement Design',
    color: '#4338CA'
  },
  {
    phase: 'DEVELOPMENT',
    name: 'Development',
    color: '#7E22CE'
  },
  {
    phase: 'TESTING_CONTROL_BOARD',
    name: 'Testing Control Board',
    color: '#9D174D'
  },
  {
    phase: 'TESTING',
    name: 'Testing',
    color: '#BE123C'
  },
  {
    phase: 'SECURITY_TEST',
    name: 'Security Test',
    color: '#B91C1C'
  },
  {
    phase: 'INFRASTRUCTURE_PREPARATION',
    name: 'Infrastructure Preparation',
    color: '#C2410C'
  },
  {
    phase: 'DEPLOYMENT_PREPARATION',
    name: 'Deployment Preparation',
    color: '#A16207'
  },
  {
    phase: 'RELEASE_CONTROL_BOARD',
    name: 'Release Control Board',
    color: '#0F766E'
  },
  {
    phase: 'DEPLOYMENT',
    name: 'Deployment',
    color: '#047857'
  },
  {
    phase: 'PRODUCTION_TRIAL_RUN',
    name: 'Production Trial Run',
    color: '#166534'
  },
  {
    phase: 'LIVE_IMPLEMENTATION',
    name: 'Live Implementation',
    color: '#155E75'
  },
  {
    phase: 'SELESAI',
    name: 'Selesai',
    color: '#15803D'
  }
];

function ProjectStepChart({ stageCounts }) {
  const chartData = PHASE_CONFIG.map((item) => ({
    phase: item.name,
    count: stageCounts?.[item.phase] ?? 0,
    color: item.color
  }));

  const maxCount = Math.max(
    1,
    ...chartData.map((item) => item.count)
  );

  return (
    <div className="project-stage-chart">
      <p className="project-stage-chart__title">
          Distribusi SDLC Delivery Phase
      </p>
      <div className="project-stage-chart__content">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{
              top: 16,
              right: 16,
              left: 16,
              bottom: 16
            }}
            barCategoryGap={24}
          >
            <CartesianGrid
              horizontal={false}
              stroke="#E8EDF5"
            />
            <XAxis
              type="number"
              allowDecimals={false}
              domain={[0, maxCount]}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="phase"
              width={180}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 14 }}
            />
            <Tooltip
              formatter={(value) => [
                value,
                'Total Projects'
              ]}
            />
            <Bar
              dataKey="count"
              name="Projects"
              barSize={30}
              radius={[0, 6, 6, 0]}
            >
              {chartData.map((item) => (
                <Cell
                  key={item.phase}
                  fill={item.color}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

ProjectStepChart.propTypes = {
  stageCounts: PropTypes.object.isRequired
};

export default ProjectStepChart;
