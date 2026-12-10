import React from 'react';
import InsightComponent from '../components/DashboardPage/InsightComponent.jsx';
import ProjectSearchComponent from '../components/DashboardPage/SearchProjects/ProjectSearchComponent.jsx';
import StaleProjectComponent from '../components/DashboardPage/StaleProjects/StaleProjectComponent.jsx';
import StatusProjectCardsComponent from '../components/DashboardPage/ProjectStatusCards/StatusProjectCardsComponent.jsx';
import DashboardChartsSectionComponent from '../components/DashboardPage/Charts/DashboardChartsSectionComponent.jsx';
import DashboardExtraSectionComponent from '../components/DashboardPage/DashboardExtraSectionComponent.jsx';
import useDashboardData from '../hooks/useDashboardData.js';

function DashboardPage() {
  const {
    dashboardData,
    insight,
    projects,
    pagination,
    enums,
    pms,
    bps,
    units,
    isLoading,
    onGenerate,
    onPageChange,
  } = useDashboardData();

  return (
    <section className="dashboard-page">
      <div className="dashboard-page__header">
        <h1>Dashboard Monitoring</h1>
        <p>Ringkasan status project dan tahapan komite secara real-time.</p>
      </div>
      <StatusProjectCardsComponent dashboardData={dashboardData}/>
      <DashboardChartsSectionComponent dashboardData={dashboardData}/>
      <DashboardExtraSectionComponent
        activityData={dashboardData.activityByWeek}
        timelineProjects={dashboardData.timelineProjects}/>
      <InsightComponent
        insight={insight}
        onGenerate={onGenerate}
        isLoading={isLoading} />
      <ProjectSearchComponent
        projects={projects}
        pagination={pagination}
        onPageChange={onPageChange}
        enums={enums}
        pms={pms}
        bps={bps}
        units={units}/>
      <StaleProjectComponent
        staleProjects={dashboardData.staleProjects}/>
    </section>
  );
}

export default DashboardPage;
