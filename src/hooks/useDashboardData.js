import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { asyncGetProjects } from '../states/projects/action.js';
import { asyncGetDashboard } from '../states/dashboard/action.js';
import { asyncGenerateInsight, asyncGetLatestInsight } from '../states/insight/action.js';
import { asyncGetEnums } from '../states/enums/action.js';
import { asyncGetPms } from '../states/pms/action.js';
import { asyncGetBps } from '../states/bps/action.js';
import { asyncGetUnits } from '../states/unit/action.js';

function useDashboardData() {
  const dispatch = useDispatch();

  const dashboardData = useSelector((states) => states.dashboard);
  const insight = useSelector((states) => states.insight);
  const projectsState = useSelector((states) => states.projects);
  const enums = useSelector((states) => states.enums);
  const pms = useSelector((states) => states.pms);
  const bps = useSelector((states) => states.bps);
  const units = useSelector((states) => states.units);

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

  const onGenerate = async () => {
    setIsLoading(true);

    try {
      await dispatch(asyncGenerateInsight());
    }
    catch (error) {
      alert(error.message || 'Gagal membuat. Silakan coba lagi.');
    }
    finally {
      setIsLoading(false);
    }
  };

  const onPageChange = (page) => {
    dispatch(asyncGetProjects(page));
  };

  return {
    dashboardData,
    insight,
    projects: projectsState.data,
    pagination: projectsState.pagination,
    enums,
    pms,
    bps,
    units,
    isLoading,
    onGenerate,
    onPageChange,
  };
}

export default useDashboardData;