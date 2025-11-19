import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "../StylesCss/Contenido.module.css";

import { SearchContext } from "../../Context/SearchContext.jsx";
import { ThemeContext } from "../../Context/Theme.jsx";

function Contenido() {
  const { isValidTheme, SetValidTheme } = useContext(ThemeContext);
  const { SearchPost, SetSearchPost } = useContext(SearchContext);
  const dispatch = useDispatch();
  const Articulos_Selector = useSelector(
    (state) => state.ArticulosReducer.value
  );

  const [DataContenido, SetContenido] = useState(Articulos_Selector);
  const { SearchCategory, SetSearchCategoty } = useContext(SearchContext);
  const [Inv, SetInv] = useState([]);

  /*Buscar posts */


  useEffect(()=>{

const Filter=DataContenido.filter((e)=>e.categorias)
  },[SearchCategory ])


  useEffect(() => {
    console.log(SearchPost, "SearchPostSearchPost");

    if (!SearchPost) {
      SetContenido(Articulos_Selector);
      return;
    }

    let Filter = Articulos_Selector.filter(
      (e) =>
        e.texto.startsWith(SearchPost) ||
        e.texto.endsWith(SearchPost) ||
        e.titulo.startsWith(SearchPost) ||
        e.titulo.endsWith(SearchPost) ||
        e.Resumen.startsWith(SearchPost) ||
        e.Resumen.endsWith(SearchPost) ||
        e.autor.startsWith(SearchPost) ||
        e.autor.endsWith(SearchPost)
    );

    SetContenido(Filter);
  }, [SearchPost]);

  /*Buscar Ctaegorias */
  useEffect(() => {
    SetInv([]);

    if (!SearchCategory) {
      SetInv(Articulos_Selector);
      return;
    }

    Articulos_Selector.map((e) => {
      const Datos = e.categorias.filter((c) => c == SearchCategory);

      if (Datos.length > 0) {
        SetInv((prev) => [...prev, e]);
      }
    });
  }, [SearchCategory]);

  useEffect(() => {
    SetContenido(Inv);
  }, [Inv]);
  return (
    <article className={styles.Contenido_articulos}>
      <div className={styles.Contenido_Title}>
        <h2>Global Gazette</h2>
        <p>Your daily dose of information and insightful articles</p>
      </div>
      <aside className={styles.Contenido_aside}>
        {DataContenido && DataContenido.length > 0 ? (
          <>
            {DataContenido.map((articulo) => (
              <div key={articulo.articuloid} className={styles.Div_carts}>
                  <Link  to={`/articulo/${articulo.articuloid}`}>
                <div className={styles.Contenido_main_img}>
                  
                  <img src={articulo.img} alt={articulo.titulo} />
                  
                </div>
                  </Link>

                <div className={styles.container_main_info}>
                  <div className={styles.Div_categorias}>
                    {articulo.categorias.map((categoria, id) => (
                      <span key={id}>{categoria}</span>
                    ))}
                  </div>

                  <h3>{articulo.titulo}</h3>
                  <br />
                  <p>{articulo.Resumen} lo</p>

                  <br />
                  <div className={styles.Contenido_autor}>
                    <img src={articulo.autor_img} alt={articulo.autor} />
                    <p>
                      {articulo.autor}
                      <br />
                      <span>{articulo.fecha}</span>
                    </p>

                    <Link
                      to={`/articulo/${articulo.articuloid}`}
                      className={styles.Link_Read_More}
                    >
                      Read More <i className="fa-solid fa-right-long"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className={styles.EmptyPage}>
            <h2>No hay post</h2>
          </div>
        )}
      </aside>
    </article>
  );
}

export default Contenido;
