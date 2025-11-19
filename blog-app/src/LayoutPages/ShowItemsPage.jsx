import Header from "../../src/Components/Header.jsx";
import Articulo from "../Components/Articulo.jsx";
import Footer from "../Components/Footer.jsx";
import MobileHeader from "../Components/Mobileheader.jsx";
import SideMenu from "../Components/SideMenu.jsx";
import styles from "../StylesCss/PagesContainer.module.css";

function ShowItemsPage(params) {
  return (
    <article className={styles.PagesContainer}>
      <Header />
      <MobileHeader />
      <Articulo />
      <SideMenu />
      <Footer />
    </article>
  );
}

export default ShowItemsPage;
