import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Usuarios from "../../Backend/Usuarios";
import { SearchContext } from "../../Context/SearchContext.jsx";
import { ThemeContext } from "../../Context/Theme.jsx";
import styles from "../StylesCss/Header.module.css";

  function Header() {
  // estados
    
  const [isLogin, setIsLogin] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // contexts (desestructurado una sola vez)
  const { isValidTheme, SetValidTheme } = useContext(ThemeContext);
  const { SearchPost, SetSearchPost  } = useContext(
    SearchContext
  );
const { SearchCategory, SetSearchCategoty } = useContext(SearchContext);
  const Articulos_Selector = useSelector((state) => state.ArticulosReducer.value);

  // datos de usuario (aseguro que siempre sea un arreglo)
  const [data, setData] = useState(Array.isArray(Usuarios) ? Usuarios : [Usuarios]);

  useEffect(() => {
    const stored = localStorage.getItem("User_Login");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        const arr = Array.isArray(parsed) ? parsed : [parsed];
        setData(arr);
        setIsLogin(true);
      } catch (err) {
        console.error("Error parsing User_Login from localStorage:", err);
        setData(Array.isArray(Usuarios) ? Usuarios : [Usuarios]);
        setIsLogin(false);
      }
    } else {
      // si no hay nada en localStorage, dejamos los usuarios por defecto
      setData(Array.isArray(Usuarios) ? Usuarios : [Usuarios]);
      setIsLogin(false);
    }
  }, []);

  function LogOut(params) {
    localStorage.clear("User_Login")



  }
  return (
    <header className={styles.Header_container}>
      <div className={styles.Container_logo}>
        <div className={styles.Div_logo_Header}>
          <Link to="/" className={styles.Div_Links_Logo}>
            <i className="fa-solid fa-newspaper"></i>
            <h1>Global Gazette</h1>
          </Link>
        </div>

        <nav className={styles.Navegacion}>
          <ul className={styles.Links_part1}>
            <li>
              <Link to="/" className={styles.Nav_Links}>
                <i className="fa-solid fa-house"></i>Inicio
              </Link>
            </li>
           

            <li>
              <button
                onClick={() => setCategoryOpen((s) => !s)}
                className={styles.ButtonCat}
                aria-expanded={categoryOpen}
              >
                <i className="fa-solid fa-tags"></i>
                Categorías
                <i
                  style={{ fontSize: "12px", marginLeft: "8px" }}
                  className={
                    categoryOpen
                      ? "fa-solid fa-angle-up fa-2xs"
                      : "fa-solid fa-angle-down"
                  }
                ></i>
              </button>

              {categoryOpen && (
                <ul className={styles.Op_Category}>
                  {Articulos_Selector.map((articulo, aidx) =>
                    articulo.categorias.map((categoria, cidx) => (
                      <li
                        key={`${aidx}-${cidx}`}
                        className={styles.Div_carts}
                        onClick={() => {
                          SetSearchCategoty(categoria);
                          setCategoryOpen(false);
                        }}
                      >
                        <i className="fa-solid fa-tags"></i>
                        <small>{categoria}</small>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </li>
          </ul>
        </nav>
      </div>

      <div className={styles.Personal_Details}>
        <div className={styles.Div_search}>
          <div>
            <input
              type="text"
              placeholder="Search posts..."
              onChange={(e) => SetSearchPost(e.target.value)}
            />
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>
        </div>

       

        {/* si NO está logueado => mostrar links de login/registro */}
        {!isLogin ? (
          <ul className={styles.Links_part2}>
            <li>
              <Link to="/login" className={styles.Nav_Links}>
                Iniciar sesión
              </Link>
            </li>
            <li>
              <Link to="/singin" className={styles.Nav_Links_singIn}>
                Registrate
              </Link>
            </li>
          </ul>
        ) : (
          <ul className={styles.Div_Profile_menu}>
            {data && data.length > 0 ? (
              data.map((personal, index) => (
                <li key={index}>
                  <button onClick={() => setProfileOpen((s) => !s)}>
                    <img src={personal.img || ""} alt={personal.nombre || "profile"} />
                  </button>

                  {profileOpen && (
                    <ul className={styles.Sub_Menu}>
                      <li>
                        {personal.nombre} <br />
                        <small>¡Bienvenido de nuevo!</small>
                      </li>

                      <li>
                        <Link to="/dashboard_profile" className={styles.Link_Profile_Menu}>
                          <i className="fa-solid fa-grip-vertical"></i>
                          Dashboard
                        </Link>
                      </li>

                      <li onClick={LogOut}>
                        <Link to="/login" className={styles.Link_Profile_Menu}>
                          <i className="fa-solid fa-right-from-bracket"></i>
                          log out 
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              ))
            ) : (
              <li>No hay datos de usuario</li>
            )}
          </ul>
        )}
      </div>
    </header>
  );
}

export default Header