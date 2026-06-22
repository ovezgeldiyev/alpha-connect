import { Route, Routes, useLocation } from "react-router-dom";
import "@/assets/css/main.scss";
import { useEffect } from "react";
import Landing from "./landing/landing";
import Auth from "./auth/auth";
import CompanyProfile from "./company-profile/company-profile";
import AppInner from "./app/app-inner";
import ProjectProfile from "./project-profile/project-profile";
function App() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <Routes>
      <Route path="" element={<Landing />} />
      <Route path="/auth/*" element={<Auth />} />
      <Route path="/company-profile/*" element={<CompanyProfile />} />
      <Route path="/project-profile/*" element={<ProjectProfile />} />
      <Route path="/app/*" element={<AppInner />} />
    </Routes>
  );
}

export default App;
