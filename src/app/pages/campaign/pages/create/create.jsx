import React, { useState } from "react";
import { arrowLeft } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useLocation, useNavigate } from "react-router-dom";
import CreateCampaign from "./components/create-campaign";
import CampaignDetail from "./components/campaign-detail";

const Create = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [step, setStep] = useState(
    location.state?.step || "create"
  );

  return (
    <div className="layout sm">
      <div className="layout__back">
        <CustomButton
          title="Back to Campaign"
          styleType="back"
          icon={arrowLeft}
          iconPos="left"
          onClick={() => navigate("/app/campaign")}
        />
      </div>

      <div className="layout__inner">
        {step === "create" && (
          <CreateCampaign
            onNext={() => setStep("detail")}
            onCancel={() => navigate("/app/campaign")}
          />
        )}

        {step === "detail" && <CampaignDetail />}
      </div>
    </div>
  );
};

export default Create;
