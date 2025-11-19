import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Contenido_Articulos } from "../Redux/ArticulosSlice.js"; // <-- añadí DeleteInfo
import styles from "../StylesCss/Dashoard.module.css";
function ManagePost(params) {
      const DataArticulos = useSelector((state) => state.ArticulosReducer.value);

  const Dispatch = useDispatch();
  const [DataPost, SetDataPost] = useState(DataArticulos);
  const [DataComments, SetComments] = useState(DataArticulos);
  const [Reset, SetReset] = useState(DataArticulos);
  const [SearchPost, SetSearchPost] = useState("");
  const [SearchComments, SetSearchComments] = useState("");
  const navigate = useNavigate();
  const [UserData, SetUserInfo] = useState([]);
  

  // <-- sincroniza los estados locales cuando cambie el store (fuente de verdad)
  useEffect(() => {
    const articles = Array.isArray(DataArticulos) ? DataArticulos : [];
    SetDataPost(articles);
    SetReset(articles);
  }, [DataArticulos]);

  /*Buscar post */
  useEffect(() => {
    if (!SearchPost) {
      SetDataPost(Reset);
      return;
    }

    const q = SearchPost.toUpperCase();
    const Filter = Reset.filter(
      (e) =>
        (e.autor || "").toUpperCase().startsWith(q) ||
        (e.titulo || "").toUpperCase().startsWith(q)
    );

    SetDataPost(Filter);
  }, [SearchPost, Reset]); // <-- añadí Reset a las dependencias

  

  function EliminarPost(ArticuloID) {
    /*DataPost, SetDataPost */
    const Filter = DataPost.filter((e) => e.articuloid !== ArticuloID);
    SetDataPost(Filter);
    Dispatch(Contenido_Articulos({ tipo: "articulo", id: ArticuloID }));
  }




  useEffect(() => {
    const GetUser = localStorage.getItem("User_Login");
    const ParseData = JSON.parse(GetUser);

    SetUserInfo(ParseData);
    console.log(UserData);
  }, []);
  
    return(<>
    
     <div className={styles.Div_Manage}>
          <div className={styles.SubContainer_Manege}>
            <div className={styles.Div_Manage_Container}>
              <h3>Manage Posts</h3>

              <div className={styles.ManageOp_Div}>
                <div>
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <input
                    type="text"
                    placeholder="Search post..."
                    onChange={(e) => {
                      SetSearchPost(e.target.value);
                    }}
                  />
                </div>

                <button>
                  <Link to={"/Add_Post"} className={styles.Link_Add_Post}>
                    <i className="fa-solid fa-circle-plus"></i> Add New Post
                  </Link>
                </button>
              </div>
            </div>

            {/* Tabla de artículos */}
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Comments</th>
                  <th>Date</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {DataPost && DataPost.length > 0 ? (
                  <>
                    {DataPost.map((articulo, index) => (
                      <tr key={index}>
                        <td>
                          <img src={articulo.img} alt="" />
                        </td>
                        <td>
                          {articulo.titulo} <br />
                          <span>{articulo.Resumen}</span>
                        </td>
                        <td>{articulo.autor}</td>
                        <td>
                          <i className="fa-solid fa-message"></i>{" "}
                          {articulo.DataComentarios
                            ? articulo.DataComentarios.length
                            : 0}
                        </td>
                        <td>{articulo.fecha}</td>
                        <td>
                          <div className={styles.Div_Table_Op}>
                            <button>
                              <Link to={`/Edit_Post/${articulo.titulo}/${articulo.articuloid}`}>
                                <i className="fa-solid fa-pen-to-square"></i>
                              </Link>
                            </button>

                            <button
                              onClick={(e) => {
                                EliminarPost(articulo.articuloid);
                              }}
                            >
                              <i className="fa-solid fa-trash-can"></i>
                            </button>

                            <button
                              onClick={(e) => {
                                navigate(`/articulo/${articulo.articuloid}`);
                              }}
                            >
                              <i className="fa-solid fa-eye"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </>
                ) : (
                  <tr className={styles.Empty}>
                    <td colSpan={6}>No posts found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
    
    
    </>)
}

export default ManagePost