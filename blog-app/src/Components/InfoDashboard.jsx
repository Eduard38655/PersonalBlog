import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ManageComments from "../DashBoardComponests/ManageComments.jsx";
import ManagePost from "../DashBoardComponests/ManagePost.jsx";
import ProfileInfo from "../DashBoardComponests/ProfileInfo.jsx";
import { Contenido_Articulos } from "../Redux/ArticulosSlice.js"; // <-- añadí DeleteInfo
import styles from "../StylesCss/Dashoard.module.css";
function InfoDashboard() {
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
    SetComments(articles);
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

  function EliminarPost(ArticuloID) {
    /*DataPost, SetDataPost */
    const Filter = DataPost.filter((e) => e.articuloid !== ArticuloID);
    SetDataPost(Filter);
    Dispatch(Contenido_Articulos({ tipo: "articulo", id: ArticuloID }));
  }

  function EliminarComments(CommentsID) {
    // Optimistic update local (opcional)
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

  useEffect(() => {
    console.log(DataPost);
  }, [DataPost]);

  useEffect(() => {
    const GetUser = localStorage.getItem("User_Login");
    const ParseData = JSON.parse(GetUser);

    SetUserInfo(ParseData);
    console.log(UserData);
  }, []);

  return (
    <article className={styles.Container_Profile}>
      <aside className={styles.SubContainer_main_Info}>
        <h2>
          Dashboard <br />{" "}
          <small>
            Welcome back,{" "}
            {UserData.length > 0 && UserData ? (
              <>{UserData.map((e) => e.nombre)}</>
            ) : (
              []
            )}
          </small>
        </h2>

         <ProfileInfo/>

        {/* ---- Manage Posts ---- */}
        <ManagePost/>

        {/* ---- Manage Comments ---- */}
        <ManageComments />
      </aside>
    </article>
  );
}

export default InfoDashboard;
