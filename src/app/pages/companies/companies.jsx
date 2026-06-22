import { useState } from "react";
import { CustomButton } from "@/components/custom-button/custom-button";
import styles from "./companies.module.scss";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";
import Step4 from "./components/step4";
import { arrowLeft } from "@/constants/SVG";
import Company from "./components/company";

const stepConfig = [
  {
    title: "Company Details",
    subtitle:
      "Alpha AI will use your company information to personalize automations and messaging tone.",
  },
  {
    title: "Brand Identity",
    subtitle:
      "Upload your brand assets so Alpha AI can understand your visual style.",
  },
  {
    title: "Create Your Voice Print",
    subtitle:
      "Upload 3–5 writing samples so we can analyze your tone, style, and communication patterns. This helps us create a personalized Voice Print for your company profile.",
  },
  {
    title: "Review Your Company Details",
    subtitle:
      "Make sure all the information you provided is correct before creating your company. You can go back to make changes if needed.",
  },
];

const Companies = () => {
  const [showWizard, setShowWizard] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const navigate = useNavigate();
  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      navigate("/app/dashboard");
    }
  };
  const handleTopBack = () => {
    if (showWizard) {
      setShowWizard(false);
      setCurrentStep(1);
      navigate("/app/dashboard");
    } else {
      navigate("/app/dashboard");
    }
  };
  const handleBack = () => {
    if (currentStep === 1) {
      setShowWizard(false);
      setCurrentStep(1);
    } else {
      setCurrentStep((prev) => prev - 1);
    }
  };
  return (
    <div className="layout">
      <div className="layout__back">
        <CustomButton
          title={showWizard ? "Close" : "Dashboard"}
          styleType="back"
          icon={arrowLeft}
          iconPos="left"
          onClick={handleTopBack}
        />
      </div>
      <div className="layout__inner">
        {!showWizard && <Company onCreate={() => setShowWizard(true)} />}
        {showWizard && (
          <div className={styles["content"]}>
            <div className={styles["content__title"]}>
              <h3 className="sm">{stepConfig[currentStep - 1].title}</h3>
              <p className="big">{stepConfig[currentStep - 1].subtitle}</p>
            </div>
            <div className={styles["content__inner"]}>
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <Step1 />
                </motion.div>
              )}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <Step2 />
                </motion.div>
              )}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <Step3 />
                </motion.div>
              )}
              {currentStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <Step4 />
                </motion.div>
              )}
            </div>
            <div className={styles["content__foot"]}>
              <CustomButton
                title={currentStep === 1 ? "Cancel" : "Back"}
                styleType="secondary"
                onClick={handleBack}
              />
              <CustomButton
                title={currentStep === totalSteps ? "Create Project" : "Next"}
                styleType="primary"
                onClick={handleNext}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies;
