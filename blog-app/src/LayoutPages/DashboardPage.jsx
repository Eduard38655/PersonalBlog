import Header from "../../src/Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import InfoDashboard from "../Components/InfoDashboard.jsx";
import MobileHeader from "../Components/Mobileheader.jsx";
import SideMenu from "../Components/SideMenu.jsx";
import styles from "../StylesCss/PagesContainer.module.css";

function DashboardPage(params) {
    return(<article className={styles.PagesContainer}>
    
     <Header />
      <MobileHeader/>
       <SideMenu />
      <InfoDashboard/>
      < Footer/>
    </article>)
}

export default DashboardPage