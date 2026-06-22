import React from "react";
import styles from "./cancel-subscription.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";

const CancelSubscription = ({ setModal }) => {
  const closeModal = () => setModal(null);

  return (
    <div className={styles["cancel"]}>
      <div className={styles["cancel__title"]}>
        <h3 className="sm">Cancel Subscription</h3>
        <p>
          We're sorry to see you go. Before you cancel, here’s what will happen
          to your account.
        </p>
      </div>
      <ul className={styles["cancel__list"]}>
        <li>You will lose access to all premium features immediately.</li>
        <li>
          Your automation flows will pause, and active email sequences will stop
          sending.
        </li>
        <li>Saved AI recommendations & reports will no longer update.</li>
        <li>
          Your product profiles & segmentation insights will be view-only.
        </li>
        <li>You can still reactivate anytime without losing data.</li>
      </ul>
      <div className={styles["cancel__foot"]}>
        <CustomButton
          title="Keep My Subscription"
          styleType="secondary"
          size={"sm"}
          onClick={closeModal}
        />
        <CustomButton
          title="Cancel Subscription"
          styleType="dark"
          size={"sm"}
          onClick={closeModal}
        />
      </div>
    </div>
  );
};

export default CancelSubscription;
