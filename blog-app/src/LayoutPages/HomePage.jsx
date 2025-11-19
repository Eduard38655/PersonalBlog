import Header from "../../src/Components/Header.jsx";
import Contenido from "../Components/Contenido.jsx";
import Footer from "../Components/Footer.jsx";
import MobileHeader from "../Components/Mobileheader.jsx";
import SideMenu from "../Components/SideMenu.jsx";
import styles from "../StylesCss/PagesContainer.module.css";

function HomePage(params) {
  return (
    <article className={styles.PagesContainer}>
      <Header />
      <SideMenu />
      <MobileHeader />
      <Contenido />
      <Footer />
    </article>
  );
}

export default HomePage;
