import { useLocation } from "react-router-dom";
import Actions from "./components/actions";
import Decisions from "./components/decisions";
import Info from "./components/info";
import Meet from "./components/meet";
import Overview from "./components/overview";
import styles from "./dashboard.module.scss";
import { useEffect } from "react";

const Dashboard = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollTo === "meet") {
      setTimeout(() => {
        const el = document.getElementById("meet");
        if (el) {
          el.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);
    }
  }, [location.state]);

  return (
    <div className={styles["dash"]}>
      <div className={styles["dash__title"]}>
        <h3>Control Center</h3>
        <p>
          Your central hub to monitor automations, approve campaigns, and track
          performance in real time.
        </p>
      </div>

      <Info />
      <div className="anchor" id="meet"></div>
      <Meet />
      <Actions />
      <Decisions />
      <Overview />
    </div>
  );
};


export default Dashboard;
