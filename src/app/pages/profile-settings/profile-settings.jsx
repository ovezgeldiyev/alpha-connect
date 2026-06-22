import React, { useEffect, useState } from "react";
import styles from "./profile-settings.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { arrowLeft } from "@/constants/SVG";
import Account from "./components/account";
import Security from "./components/security";
import Notifications from "./components/notifications";
import { Modal } from "@/components/modal/modal";
import { AnimatePresence } from "framer-motion";
import ChangePassword from "./components/change-password/change-password";
import Subscription from "./components/subscription";
import CancelSubscription from "./components/cancel-subscription/cancel-subscription";
import UpdatePayment from "./components/update-payment/update-payment";
import UpgradeAccount from "./components/upgrade-account/upgrade-account";
import UpgradeSuccess from "./components/upgrade-success/upgrade-success";
import { useLocation, useNavigate } from "react-router-dom";

const ProfileSettings = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("account");
  const [modal, setModal] = useState(null);

  useEffect(() => {
    if (location.state?.tab) {
      setActiveTab(location.state.tab);
    }
  }, [location.state]);

  return (
    <div className="layout">
      <div className="layout__back">
        <CustomButton
          title={"Back"}
          styleType="back"
          icon={arrowLeft}
          iconPos="left"
          onClick={() => navigate("/app/dashboard")}
        />
      </div>
      <div className="layout__inner">
        <div className={styles["settings"]}>
          <div className={styles["settings__title"]}>
            <h3>Profile Settings</h3>
            <p>
              Manage your account and your profile up to date to ensure a
              seamless experience across Alpha Connect.
            </p>
          </div>
          <div className={styles["tabs"]}>
            <button
              type="button"
              className={activeTab === "account" ? styles["active"] : ""}
              onClick={() => setActiveTab("account")}
            >
              Account Settings
            </button>
            <button
              type="button"
              className={activeTab === "security" ? styles["active"] : ""}
              onClick={() => setActiveTab("security")}
            >
              Security
            </button>
            <button
              type="button"
              className={activeTab === "subscription" ? styles["active"] : ""}
              onClick={() => setActiveTab("subscription")}
            >
              Subscription
            </button>
            <button
              type="button"
              className={activeTab === "notifications" ? styles["active"] : ""}
              onClick={() => setActiveTab("notifications")}
            >
              Notifications
            </button>
          </div>
          <div className={styles["content"]}>
            {activeTab === "account" && <Account />}
            {activeTab === "security" && <Security setModal={setModal} />}
            {activeTab === "subscription" && (
              <Subscription setModal={setModal} />
            )}
            {activeTab === "notifications" && <Notifications />}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {modal === "password" && (
          <Modal setModal={setModal} title={"Change your password"}>
            <ChangePassword setModal={setModal} />
          </Modal>
        )}
        {modal === "upgrade" && (
          <Modal setModal={setModal} title={"Choose Your Upgrade"}>
            <UpgradeAccount setModal={setModal} />
          </Modal>
        )}
        {modal === "success" && (
          <Modal setModal={setModal}>
            <UpgradeSuccess setModal={setModal} />
          </Modal>
        )}
        {modal === "update" && (
          <Modal setModal={setModal} title={"Update Payment Method"}>
            <UpdatePayment setModal={setModal} />
          </Modal>
        )}
        {modal === "cancel" && (
          <Modal setModal={setModal}>
            <CancelSubscription setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileSettings;
