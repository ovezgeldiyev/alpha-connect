import { useState } from "react";
import { CustomButton } from "../components/custom-button/custom-button";
import styles from "./project-profile.module.scss";
import logo from "@/assets/images/logo.svg";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";
import Step4 from "./components/step4";
import Project from "./components/project";

const stepConfig = [
  {
    title: "Start Your Project",
    subtitle:
      "Provide the core details for your new project. This helps us identify what you’re building and which company it belongs to.",
  },
  {
    title: "Define Your Market & Value",
    subtitle:
      "Tell us who this project is created for and the unique value you plan to deliver. This shapes your messaging and positioning.",
  },
  {
    title: "Add Your Competitors",
    subtitle:
      "Identify competitors in your space and explain why your project stands out. You can add one or multiple competitors.",
  },
  {
    title: "Add Your Assets",
    subtitle:
      "Add your lead magnet and any marketing materials you’ll use for promotion. These assets help power your funnels and campaigns.",
  },
];

const ProjectProfile = () => {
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

  const handleBack = () => {
    if (currentStep === 1) {
      setShowWizard(false);
      setCurrentStep(1);
    } else {
      setCurrentStep((prev) => prev - 1);
    }
  };
  return (
    <section className={styles["profile"]}>
      <div className="auto__container">
        <div className={styles["profile__inner"]}>
          <div className={styles["profile__inner-logo"]}>
            <img src={logo} alt="logo" />
          </div>
          {!showWizard && <Project onCreate={() => setShowWizard(true)} />}
          {showWizard && (
            <div className={styles["content"]}>
              <div className={styles["content__title"]}>
                <p className={styles["content__title-steps"]}>
                  Step {currentStep} of {totalSteps}
                </p>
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
          <div className={styles["profile__inner-foot"]}>
            <a href="#">Privacy & Terms</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectProfile;
