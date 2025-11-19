import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { isLoginContext } from "../../Context/LoginContext.jsx";
import { AgregarComentario } from "../Redux/ArticulosSlice.js"; // <-- añadí DeleteInfo
import styles from "../StylesCss/Articulos.module.css";


function Articulo(params) {
  const dispatch = useDispatch();
  const DataArticulos = useSelector((state) => state.ArticulosReducer.value);
  const DataComentarios = useSelector((state) => state.ComentarioReducer.value);
  
  const [isValid, SetisValid] = useState(false);
  const [infoComentarios, SetComentarios] = useState([]);
  const [ShowOp, SetShowOp] = useState(false);
  const { id } = useParams();
  const [DataItem, SetDataItem] = useState([]);
const {isLogin,SetLogin}=useContext(isLoginContext)
const [Comments,CountComments]=useState("")
const [ContenidoPost,SetContenido]=useState("")
const[PostErrot,SetError]=useState("")


 
function valor(params) {
   const Filter = DataArticulos.filter((item) => item.articuloid == id);
  SetDataItem(Filter);
  console.log(Filter, "cccaa");
}

  useEffect(() => {
    const Filter = DataArticulos.filter((item) => item.articuloid == id);
    SetDataItem(Filter);
  }, []);

useEffect(() => {
  const total = DataItem.reduce((acc, e) => acc + (e.DataComentarios?.length || 0), 0);
  console.log(total);

CountComments(total);
}, [DataItem]);
function SendCommenst(params) {
  let getUser=localStorage.getItem("User_Login")
  let ParseUser=JSON.parse(getUser)
  let userID=0 


for (const user in ParseUser) {
userID=ParseUser[user].usuarioid
 
  
}

 
  
  if (ContenidoPost=="") {
  SetError("Este campo no puede estar vacio")
return;  
}
const date= new Date()
 
const day = date.getDate();
 

const month = date.getMonth();
const year = date.getFullYear();
 

 
let PayLoad={
  comentarioid:6,
  fecha:`${day}/${month}/${year}`,
  usuarioid: userID,
  articuloid: 3,
   comentario:ContenidoPost,
}
 

 
 dispatch(AgregarComentario({id,PayLoad}))
 valor()

}

  
  return (
    <aside className={styles.Item_Container}>
      <div className={styles.DivContainer}>
        {DataItem.map((articulo, index) => (
          <div className={styles.Container_Carts} key={index}>
            <div className={styles.DivCategoria}>
              {articulo.categorias.map((categoria, id) => (
                <p key={id}>
                  <span>{categoria}</span>
                </p>
              ))}
            </div>

            <h3>{articulo.titulo}</h3>

            <div className={styles.Container_Autor}>
              <img src={articulo.autor_img} alt="" />

              <p>
                {articulo.autor} <br />{" "}
                <span>Published on {articulo.fecha}</span>{" "}
              </p>
            </div>

            <div className={styles.Autor_Im}>
              <img src={articulo.img} alt="" />
            </div>
            
            <div className={styles.Cards_Text}>
              <p>{articulo.texto}</p>
            </div>
          </div>
        ))}

        <div className={styles.Container_Inputs}>
          <h3>Comments ({Comments ? Comments : 0})</h3>
          {!isLogin ? (
            <div className={styles.Div_Login}>
              <p>You must be logged in to comment.</p>
              <button>

              <Link to={"/login"} className={styles.Link_Login_ToComment}>
              
              <i className="fa-solid fa-right-to-bracket"></i>
              Login to comment
              </Link>

              </button>
            </div>
          ) : (
            <div className={styles.Div_Comments}>
              <ul>
                <li>
                  <i className="fa-solid fa-b"></i>
                </li>
                <li>
                  <i className="fa-solid fa-italic"></i>
                </li>
              </ul>

              <textarea
                name=""
                id=""
                placeholder="Comparte tus pensamientos..."
                onChange={(e)=>{SetContenido(e.target.value)}}
              ></textarea>
              {PostErrot ?(<><span>{PostErrot}</span></>)  : (<></>)}
              <div className={styles.Div_Button_post}>

                <button onClick={(e)=>{SendCommenst()}}>
                  <i className="fa-solid fa-paper-plane"></i> Post Comment
                </button>
              </div>
            </div>
          )}
        </div>
 
        <div className={styles.Div_Autor_Comments}>
          {DataItem && DataItem.length > 0 ? (
  <>
    {DataItem.flatMap((articulo) =>
      articulo.DataComentarios && articulo.DataComentarios.length > 0 ? (
        articulo.DataComentarios.map((comentarios, index) => (
          <div key={index} className={styles.DivInfo_comments}>
            <img src={articulo.autor_img} alt="" />

            <div className={styles.DivContainer_Profile}>
              <h4>
                {articulo.autor} <small>{comentarios.fecha}</small>
              </h4>

              <div className={styles.Sec_Op_Info}>
             
              {/*   <button onClick={() => SetShowOp(!ShowOp)}>
                  <i className="fa-solid fa-ellipsis"></i>
                </button>

                ShowOp && (
                  <div className={styles.DivOp_Post}>
                    <button>
                      <i className="fa-solid fa-pen-to-square"></i> Edit
                    </button>

                    <button>
                      <i className="fa-solid fa-trash-can"></i> Delete
                    </button>
                  </div>
                )*/}
              </div>

              <div className={styles.DivText}>{comentarios.comentario}</div>
            </div>
          </div>
        ))
      ) : null
    )}
  </>
) : (
  <>No hay comentarios en este post</>
)}

        </div>
      </div>
    </aside>
  );
}

export default Articulo;


