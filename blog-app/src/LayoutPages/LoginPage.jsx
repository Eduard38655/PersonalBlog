import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import LoginInput from "../Components/Login.jsx";
import MobileHeader from "../Components/Mobileheader.jsx";
import SideMenu from "../Components/SideMenu.jsx";
import styles from "../StylesCss/Login.module.css";

function LoginPage(params) {
  return (
    <article className={styles.Login_Container}>
      <Header />
      <MobileHeader />
  <SideMenu />
      <LoginInput />

      <Footer />
    </article>
  );
}

export default LoginPage;
