import { useContext, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Usuarios from "../../Backend/Usuarios";
import { DatosOpContext } from "../../Context/DatosOP.jsx";
import { SearchContext } from "../../Context/SearchContext.jsx";
import styles from "../StylesCss/Header.module.css";

function SideMenu({}) {
  const [details, setInfo] = useState(true);
  const { isAsideMenuValid, SetIsAsideMenu } = useContext(DatosOpContext);
  const [ShowMenu, SetMenu] = useState(false);
  const [theme, SetTheme] = useState(false);
  const [isLogin, SetLogin] = useState(false);
  const [Data, SetData] = useState(Usuarios);
  const [isCategory, SetCategory] = useState(false);
  const [isProfile, SetProfile] = useState(true);
  const [isShowOp, SetShowOp] = useState(false);
  const Articulos_Selector = useSelector(
    (state) => state.ArticulosReducer.value
  );

  const { SearchCategory, SetSearchCategoty } = useContext(SearchContext);

  return (
    <>
      {!isAsideMenuValid ? (
        <></>
      ) : (
        <>
          <div className={styles.ContainerDiv}>
            <div className={styles.Subcontainer}>
              <button
                className={styles.CloseAside_menu}
                onClick={() => SetIsAsideMenu(!isAsideMenuValid)}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>

              <ul className={styles.Mobile_SubMenu_Container}>
                <li>
                  <Link to="/" className={styles.Link_Mobile_Sections}>
                    <i className="fa-solid fa-house"></i>Inicio
                  </Link>
                </li>
                
                <li>
                  {isCategory ? (
                    <>
                      <button
                        onClick={() => {
                          SetCategory(!isCategory);
                        }}
                      >
                        <i className="fa-solid fa-tags"></i>
                        Categorias
                        <i
                          style={{ fontSize: "12px", marginLeft: "8px" }}
                          className="fa-solid fa-angle-down"
                        ></i>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          SetCategory(!isCategory);
                        }}
                      >
                        <i className="fa-solid fa-tags"></i>
                        Categorias
                        <i
                          style={{ fontSize: "12px", marginLeft: "8px" }}
                          class="fa-solid fa-angle-up fa-2xs"
                        ></i>
                      </button>
                    </>
                  )}

                  {!isCategory ? (
                    <>
                      <ul className={styles.Categorias_Container}>
                        {Articulos_Selector.map((articulo, index) =>
                          articulo.categorias.map((categoria, id) => (
                            <div key={id} className={styles.Div_categorias}>
                              <li
                                className={styles.Div_carts}
                                onClick={(e) => {
                                  (SetSearchCategoty(categoria) 
                                     );
                                }}
                              >
                                <i className="fa-solid fa-tags"></i>{" "}
                                <small>{categoria}</small>
                              </li>
                            </div>
                          ))
                        )}
                      </ul>
                    </>
                  ) : (
                    <></>
                  )}
                </li>
              </ul>
              <ul className={styles.Mobile_Links_part2}>
                {!isLogin ? (
                  <>
                    <li>
                      <button>
                        <Link to={"/login"} className={styles.Link_Login}>
                          Iniciar sesión
                        </Link>
                      </button>
                    </li>
                    <li>
                      <button className={styles.Registrate_button}>
                        <Link to={"/singin"} className={styles.Link_registrate}>
                          Registrate
                        </Link>
                      </button>
                    </li>
                  </>
                ) : (
                  <></>
                )}
              </ul>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default SideMenu;
