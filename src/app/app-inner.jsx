import { useLocation, Navigate, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Dashboard from "./pages/dashboard/dashboard";
import Projects from "./pages/projects/projects";
import Sidebar from "../components/sidebar/sidebar";
import DashHead from "@/components/dash-head/dash-head";
import styles from "./app-inner.module.scss";
import classNames from "classnames";
import Companies from "./pages/companies/companies";
import Data from "./pages/data/data";
import Campaign from "./pages/campaign/campaign";
import PerformanceMonitor from "./pages/performance-monitor/performance-monitor";
import ProfileSettings from "./pages/profile-settings/profile-settings";

const AppInner = () => {
  const location = useLocation();
  const [appSizeSm, setAppSizeSm] = useState(false);
  const [menu, setMenu] = useState(false);

  const smPaths = [
    "/projects",
    "/companies",
    "/data/order-leads",
    "/data/order-status",
    "/campaign/create",
    "/profile-settings",
  ];

  useEffect(() => {
    const path = location.pathname.replace("/app", "");
    setAppSizeSm(smPaths.includes(path));
  }, [location]);

  return (
    <>
      {!appSizeSm && <Sidebar menu={menu} setMenu={setMenu} />}
      <DashHead menu={menu} setMenu={setMenu} />

      <div
        className={classNames(styles["app"], {
          [styles.sm]: appSizeSm,
        })}
      >
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="companies" element={<Companies />} />
          <Route path="data/*" element={<Data />} />
          <Route path="campaign/*" element={<Campaign />} />
          <Route path="performance-monitor" element={<PerformanceMonitor />} />
          <Route path="profile-settings" element={<ProfileSettings />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </div>
    </>
  );
};

export default AppInner;
