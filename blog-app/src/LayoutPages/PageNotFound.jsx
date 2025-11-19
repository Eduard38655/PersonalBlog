import { Link } from "react-router-dom";

import styles from "../StylesCss/NotFoundPage.module.css";


function PageNotFound(params) {
    return(<article className={styles.NotFound_Contatiner}>
 <div className={styles.NotFound_subContatiner}>

      <i className="fa-solid fa-magnifying-glass fa-fade"></i>
      <h1>Page could not be found </h1>
    
    <button>
        <Link to={"/"} className={styles.Link_Page_NotFount}>
        Back to the Home page.
        </Link>
    </button>
 </div>
    </article>)
}

export default PageNotFound