import { Route, Routes } from "react-router-dom";
import Profiles from "./pages/profiles/profiles";
import OrderLeads from "./pages/order-leads/order-leads";
import OrderStatus from "./pages/order-status/order-status";

const Data = () => {
  return (
    <>
      <Routes>
        <Route path="" element={<Profiles />} />
        <Route path="order-leads" element={<OrderLeads />} />
        <Route path="order-status" element={<OrderStatus />} />
      </Routes>
    </>
  );
};

export default Data;
