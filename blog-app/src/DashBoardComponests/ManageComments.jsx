import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Contenido_Articulos } from "../Redux/ArticulosSlice.js"; // <-- añadí DeleteInfo
import styles from "../StylesCss/Dashoard.module.css";

function ManageComments(params) {
  const DataArticulos = useSelector((state) => state.ArticulosReducer.value);
  const Dispatch = useDispatch();

  const [DataComments, SetComments] = useState(DataArticulos);
  const [Reset, SetReset] = useState(DataArticulos);
  const [SearchComments, SetSearchComments] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const articles = Array.isArray(DataArticulos) ? DataArticulos : [];

    SetComments(articles);
    SetReset(articles);
  }, [DataArticulos]);

  /*Buscar Comentario */
  useEffect(() => {
    if (!SearchComments) {
      SetComments(Reset);
      return;
    }

    const filtered = Reset.filter((art) =>
      (art.DataComentarios || []).some(
        (c) =>
          (c.comentario &&
            c.comentario
              .toUpperCase()
              .startsWith(SearchComments.toUpperCase())) ||
          (c.fecha && String(c.fecha).startsWith(SearchComments))
      )
    );

    SetComments(filtered);
  }, [SearchComments, Reset]);

  function EliminarComments(CommentsID) {
    const filteredComments = DataComments.map((art) => {
      if (!art.DataComentarios) return art;
      return {
        ...art,
        DataComentarios: art.DataComentarios.filter(
          (c) => c.comentarioid !== CommentsID
        ),
      };
    });
    SetComments(filteredComments);

    // Despacha acción con payload estructurado
    Dispatch(Contenido_Articulos({ tipo: "comentario", id: CommentsID }));
  }

  return (
    <>
      <div className={styles.Div_Manage_Comments}>
        <div className={styles.Div_Commenst_Post}>
          <div className={styles.Div_Comments_Search}>
            <h3>Recent Comments</h3>

            <div>
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                placeholder="Search Comments..."
                onChange={(e) => {
                  SetSearchComments(e.target.value);
                }}
              />
            </div>
          </div>

          {/* Tabla de comentarios */}
          <table>
            <thead>
              <tr>
                <th>Comment</th>
                <th>Author</th>
                <th>On Post</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {DataComments && DataComments.length > 0 ? (
                <>
                  {DataComments.flatMap((articulo) =>
                    (articulo.DataComentarios || []).map((comment, i) => (
                      <tr key={`${articulo.articuloid}-${i}`}>
                        <td>
                          <span>{comment.comentario}</span>
                        </td>
                        <td>
                          <span>{articulo.autor}</span>
                        </td>
                        <td>
                          <span>{articulo.titulo}</span>
                        </td>
                        <td>{comment.fecha}</td>
                        <td>
                          <button
                            onClick={(e) => {
                              EliminarComments(comment.comentarioid);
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
                        </td>
                      </tr>
                    ))
                  )}
                </>
              ) : (
                <tr className={styles.Empty}>
                  <td colSpan={5}>No comments found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default ManageComments;
