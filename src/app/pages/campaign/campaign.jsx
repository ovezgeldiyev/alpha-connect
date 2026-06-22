import React from "react";
import Automation from "./pages/automation/automation";
import { Route, Routes } from "react-router-dom";
import Create from "./pages/create/create";

const Campaign = () => {
  return (
    <Routes>
      <Route path="" element={<Automation />} />
      <Route path="create" element={<Create />} />
    </Routes>
  );
};

export default Campaign;
