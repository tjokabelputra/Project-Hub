import React from 'react';
import { Routes, Route, Navigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import DashboardPage from './page/DashboardPage.jsx';
import ProjectPage from './page/ProjectPage.jsx';
import InputUpdatePage from './page/InputUpdatePage.jsx';
import SidebarComponent from './components/SidebarComponent.jsx';
import DataManagementPage from './page/DataManagementPage.jsx';
import { asyncPreloadProcess } from './states/isPreload/action.js';
import LoginPage from './page/LoginPage.jsx';
import RegisterPage from './page/RegisterPage.jsx';
import ProfilePage from './page/ProfilePage.jsx';

function App() {
  const authUser = useSelector((states) => states.authUser);
  const isPreload = useSelector((states) => states.isPreload);
  const dispatch = useDispatch();

  React.useEffect(() => {
    dispatch(asyncPreloadProcess());
  }, [dispatch]);

  if (isPreload) {
    return null;
  }

  if (authUser === null) {
    return (
      <>
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />}/>
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </>
    );
  }

  return (
    <>
      <div className="app-container">
        <SidebarComponent name={authUser.nama} email={authUser.email} role={authUser.role} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage/>} />
            <Route path="/projects"
              element={
                <ProjectPage />
              }/>
            <Route
              path="/updates"
              element={
                authUser.role === 'VIEWER'
                  ? <Navigate to="/dashboard" replace />
                  : <InputUpdatePage />
              } />
            <Route
              path="/management"
              element={
                authUser.role === 'ADMIN'
                  ? <DataManagementPage />
                  : <Navigate to="/dashboard" replace />
              }
            />
            <Route path="/profile" element={<ProfilePage user={authUser} />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
