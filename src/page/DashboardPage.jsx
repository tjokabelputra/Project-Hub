import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import ProjectCard from '../components/DashboardPage/ProjectCard.jsx';
import ProjectStatusChart from '../components/DashboardPage/ProjectStatusChart.jsx';
import ProjectStepChart from '../components/DashboardPage/ProjectStepChart.jsx';
import PriorityProjectCard from '../components/DashboardPage/PriorityProjectCard.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { asyncGenerateInsight, asyncGetLatestInsight } from '../states/insight/action.js';
import InsightComponent from '../components/DashboardPage/InsightComponent.jsx';
import { asyncGetDashboard } from '../states/dashboard/action.js';
import ProjectSearchComponent from '../components/DashboardPage/ProjectSearchComponent.jsx';
import { asyncGetPms } from '../states/pms/action.js';
import { asyncGetBps } from '../states/bps/action.js';
import { asyncGetUnits } from '../states/unit/action.js';
import { asyncGetEnums } from '../states/enums/action.js';
import { asyncGetProjects } from '../states/projects/action.js';
import StaleProjectComponent from '../components/DashboardPage/StaleProjectComponent.jsx';
import DashboardActivityChart from '../components/DashboardPage/DashboardActivityChart.jsx';
import ProjectTimeline from '../components/DashboardPage/ProjectTimeline.jsx';

function DashboardPage() {
  const dashboardData = useSelector((states) => states.dashboard);
  const insight = useSelector((states) => states.insight);
  const projectsState = useSelector((states) => states.projects);
  const enums = useSelector((states) => states.enums);
  const pms = useSelector((states) => states.pms);
  const bps = useSelector((states) => states.bps);
  const units = useSelector((states) => states.units);
  const dispatch = useDispatch();
  const projects = projectsState.data;
  const pagination = projectsState.pagination;

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    dispatch(asyncGetProjects(1, 10));
    dispatch(asyncGetDashboard());
    dispatch(asyncGetLatestInsight());
    dispatch(asyncGetEnums());
    dispatch(asyncGetPms());
    dispatch(asyncGetBps());
    dispatch(asyncGetUnits());
  }, [dispatch]);

  const projectCards = [
    {
      status: 'ALL',
      title: 'Total Projects',
      content: dashboardData.totalProjects,
    },
    {
      status: 'Architecture Review Forum',
      title: 'Architecture Review Forum',
      content: dashboardData.statusCounts?.ARCHITECTURE_REVIEW_FORUM ?? 0,
    },
    {
      status: 'Detailing Requirement Design',
      title: 'Detailing Requirement Design',
      content: dashboardData.statusCounts?.DETAILING_REQUIREMENT_DESIGN ?? 0,
    },
    {
      status: 'Development',
      title: 'Development',
      content: dashboardData.statusCounts?.DEVELOPMENT ?? 0,
    },
    {
      status: 'Testing Control Board',
      title: 'Testing Control Board',
      content: dashboardData.statusCounts?.TESTING_CONTROL_BOARD ?? 0,
    },
    {
      status: 'Testing',
      title: 'Testing',
      content: dashboardData.statusCounts?.TESTING ?? 0,
    },
    {
      status: 'Security Test',
      title: 'Security Test',
      content: dashboardData.statusCounts?.SECURITY_TEST ?? 0,
    },
    {
      status: 'Infrastructure Preparation',
      title: 'Infrastructure Preparation',
      content: dashboardData.statusCounts?.INFRASTRUCTURE_PREPARATION ?? 0,
    },
    {
      status: 'Deployment Preparation',
      title: 'Deployment Preparation',
      content: dashboardData.statusCounts?.DEPLOYMENT_PREPARATION ?? 0,
    },
    {
      status: 'Release Control Board',
      title: 'Release Control Board',
      content: dashboardData.statusCounts?.RELEASE_CONTROL_BOARD ?? 0,
    },
    {
      status: 'Deployment',
      title: 'Deployment',
      content: dashboardData.statusCounts?.DEPLOYMENT ?? 0,
    },
    {
      status: 'Production Trial Run',
      title: 'Production Trial Run',
      content: dashboardData.statusCounts?.PRODUCTION_TRIAL_RUN ?? 0,
    },
    {
      status: 'Live Implementation',
      title: 'Live Implementation',
      content: dashboardData.statusCounts?.LIVE_IMPLEMENTATION ?? 0,
    },
    {
      status: 'Selesai',
      title: 'Selesai',
      content: dashboardData.statusCounts?.SELESAI ?? 0,
    },
  ];

  const onGenerate = async () => {
    setIsLoading(true);

    try {
      await dispatch(asyncGenerateInsight());
    }
    catch (error) {
      console.error(error);
      alert(error.message || 'Gagal membuat. Silakan coba lagi.');
    }
    finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="dashboard-page">
      <div className="dashboard-page__header">
        <h1>Dashboard Monitoring</h1>
        <p>Ringkasan status project dan tahapan komite secara real-time.</p>
      </div>
      <div className="dashboard-page__project-status">
        {projectCards.map((card) => (
          <ProjectCard
            key={card.status}
            status={card.status}
            icon={card.icon}
            title={card.title}
            content={card.content}/>
        ))}
      </div>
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
      <div className="dashboard-page__extra-section">
        <DashboardActivityChart data={dashboardData.activityByWeek} />
        <ProjectTimeline projects={dashboardData.timelineProjects} />
      </div>
      <InsightComponent
        insight={insight}
        onGenerate={onGenerate}
        isLoading={isLoading} />
      <ProjectSearchComponent
        projects={projects}
        pagination={pagination}
        onPageChange={(page) => dispatch(asyncGetProjects(page))}
        enums={enums}
        pms={pms}
        bps={bps}
        units={units}/>
      <StaleProjectComponent
        staleProjects={dashboardData.staleProjects}/>
    </section>
  );
}

DashboardPage.propTypes = {
  projects: PropTypes.array.isRequired
};

export default DashboardPage;
