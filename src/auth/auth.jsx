import { Navigate, Route, Routes } from "react-router-dom";
import styles from "./auth.module.scss";
import SignUp from "./pages/sign-up";
import SignIn from "./pages/sign-in";
import logo from "@/assets/images/logo.svg";
import ForgotPassword from "./pages/forgot-password";
import EmailVerification from "./pages/email-verification";
import PasswordVerification from "./pages/password-verification";
import ChangePassword from "./pages/change-password";
import PasswordSuccess from "./pages/password-success";

const Auth = ({ setLogged }) => {
  return (
    <>
      <section className={styles["auth"]}>
        <div className="auto__container">
          <div className={styles["auth__inner"]}>
            <div className={styles["auth__inner-logo"]}>
              <img src={logo} alt="logo" />
            </div>
            <Routes>
              <Route path="" element={<SignIn setLogged={setLogged} />} />
              <Route
                path="/sign-up"
                element={<SignUp setLogged={setLogged} />}
              />
              <Route
                path="/email-verification"
                element={<EmailVerification />}
              />
              <Route
                path="/forgot-password"
                element={<ForgotPassword />}
              />
              <Route
                path="/password-verification"
                element={<PasswordVerification />}
              />
              <Route
                path="/change-password"
                element={<ChangePassword />}
              />
              <Route
                path="/password-success"
                element={<PasswordSuccess />}
              />
              <Route path="*" element={<Navigate to="" replace={true} />} />
            </Routes>
            <div className={styles["auth__inner-foot"]}>
              <a href="#">Privacy & Terms</a>
              <a href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Auth;
