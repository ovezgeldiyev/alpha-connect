import { useState } from "react";
import { CustomButton } from "../components/custom-button/custom-button";
import styles from "./company-profile.module.scss";
import logo from "@/assets/images/logo.svg";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Step1 from "./components/step1";
import Step2 from "./components/step2";
import Step3 from "./components/step3";
import Step4 from "./components/step4";
import Step5 from "./components/step5";
import classNames from "classnames";

const stepConfig = [
  {
    title: "Let’s get to know your company",
    subtitle:
      "Alpha AI will use your company information to personalize automations and messaging tone.",
  },
  {
    title: "Let’s set up your brand identity",
    subtitle:
      "Upload your brand assets so Alpha AI can understand your visual style.",
  },
  {
    title: "Define Your Brand Personality",
    subtitle:
      "Review your detected brand colors and choose the tone that best represents your company’s voice.",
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

const CompanyProfile = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  const navigate = useNavigate();
  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate("/app/dashboard");
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <section className={styles["profile"]}>
      <div className="auto__container">
        <div className={styles["profile__inner"]}>
          <div className={styles["profile__inner-logo"]}>
            <img src={logo} alt="logo" />
          </div>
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
              {currentStep === 5 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  <Step5 />
                </motion.div>
              )}
            </div>
            <div className={classNames(styles["content__foot"], currentStep==1 && styles["big"])}>
              {currentStep > 1 && (
                <CustomButton
                  title="Back"
                  styleType="secondary"
                  onClick={handleBack}
                />
              )}
              <CustomButton
                title={"Next"}
                styleType="primary"
                onClick={handleNext}
              />
            </div>
          </div>
          <div className={styles["profile__inner-foot"]}>
            <a href="#">Privacy & Terms</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyProfile;
