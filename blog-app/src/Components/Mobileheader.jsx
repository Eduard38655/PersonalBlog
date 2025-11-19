import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Usuarios from "../../Backend/Usuarios";
import { DatosOpContext } from "../../Context/DatosOP.jsx";
import { SearchContext } from "../../Context/SearchContext.jsx";
import styles from "../StylesCss/Header.module.css";

function MobileHeader(params) {
  const [ShowMenu, SetMenu] = useState(false);
  const [theme, SetTheme] = useState(false);
  const [isLogin, SetLogin] = useState(true);
  const [Data, SetData] = useState(Usuarios);
  const [isCategory, SetCategory] = useState(true);
  const [isProfile, SetProfile] = useState(true);
  const { isAsideMenuValid, SetIsAsideMenu } = useContext(DatosOpContext);
  const Articulos_Selector = useSelector(
    (state) => state.ArticulosReducer.value
  );

   const { SearchPost, SetSearchPost } = useContext(SearchContext);
 
  useEffect(() => {
    let User = Usuarios.filter((e) => e.usuarioid == 1);

    localStorage.setItem("Usuario", JSON.stringify(User));
    SetData(User);
  }, []);

   
  
  return (
    <>
      <header className={styles.Mobile_Header_container}>
        <div className={styles.DivContainer}>
          <div className={styles.Mobile_Div_logo}>
            <Link to="/" className={styles.Div_Links_Logo}>
              <i className="fa-solid fa-newspaper"></i>
              <h1>Global Gazette</h1>
            </Link>
          </div>

          <div className={styles.Container_Section_Options}>
             

            {isLogin ? (
              <ul className={styles.Div_Profile_sections}>
                {Data.map((personal, index) => (
                  <li key={index}>
                    <button
                      className={styles.Btn_imagen}
                      onClick={() => {
                        SetProfile(!isProfile);
                      }}
                    >
                      <img src={personal.img} alt="" />
                    </button>

                    {!isProfile ? (
                      <>
                        <ul className={styles.Mobile_Op_Container}>
                          <li>
                            {personal.nombre}
                            <br />
                            <small>¡Bienvenido de nuevo!</small>
                          </li>

                          <ul className={styles.MenuOp_Mobile}>
                            <li>
                              <Link to={"/dashboard_profile"} className={styles.LinkMobile}>
                                <i className="fa-solid fa-grip-vertical"></i>
                                Dashboard
                              </Link>
                            </li>

                            <li>
                              <Link to={"/logout"} className={styles.LinkMobile}>
                                <i className="fa-solid fa-right-from-bracket"></i>
                                log out
                              </Link>
                            </li>
                          </ul>
                        </ul>
                      </>
                    ) : (
                      <></>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <></>
            )}
          </div>

          <ul className={styles.Menu_Container}>
            <li>
              {!isAsideMenuValid ? (
                <button onClick={() => SetIsAsideMenu(!isAsideMenuValid)}>
                  <i className="fa-solid fa-bars"></i>
                </button>
              ) : (
                <></>
              )}
            </li>
          </ul>
        </div>

        <div className={styles.Div_search}>
          <div>
            <input type="" placeholder="Search posts..." onChange={(e)=>{SetSearchPost(e.target.value)}}/>
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>
      </header>
    </>
  );
}

export default MobileHeader;
