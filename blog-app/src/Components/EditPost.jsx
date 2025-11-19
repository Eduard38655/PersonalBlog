import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import Header from "../../src/Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import MobileHeader from "../Components/Mobileheader.jsx";
import SideMenu from "../Components/SideMenu.jsx";
import { ActualizarPost } from "../Redux/ArticulosSlice.js";
import styles from "../StylesCss/AddNewPost.module.css";

function EditPost(params) {
  const DataArticulos = useSelector((state) => state.ArticulosReducer.value);
  const [SelectedItem, SetSelectedItem] = useState([]);
const [newTitulo,setNewTitulo]=useState("")
const [newResumen,setNewResumen]=useState("")
const [newTexto,setNewTexto]=useState("")
const [error, SetError]=useState("")

  const Dispatch=useDispatch()
  const[LoadingInfo,SetLoading]=useState(false)
  /*Obtener el parametro del articulo seleccionando */


  const { id } = useParams();
  const { name } = useParams();

  useEffect(() => {
    const Filter = DataArticulos.filter((item) => item.articuloid == id);
     SetSelectedItem(Filter);
    
     
  }, []);
  useEffect(()=>{
   const Filter = DataArticulos.filter((item) => item.articuloid == id);
     SetSelectedItem(Filter);
  },[DataArticulos])


  function UpdatePost(params) {

    let newTitulo=document.getElementById("titulo").value
    let newTexto=document.getElementById("Resumen").value
    let newResumen=document.getElementById("contenido").value
    

    if ( newTitulo =="" || newTexto=="" || newResumen=="") {
      SetError("Los campos no deben estar vacios")
      return
    }
    SetLoading(true)
     Dispatch(ActualizarPost({id,newTitulo,newTexto,newResumen}))
   SetError("")
    }



  return (
   // agregr el loadin
    <article className={styles.Container_New_Post}>
       <Header />
      <MobileHeader />
      <SideMenu />
      <aside className={styles.Container_Main_Info}>
  <button>
          <Link to={"/dashboard_profile"} className={styles.Link_Add_post}>
            <i className="fa-solid fa-left-long"></i>
            Back to Dashboard
          </Link>
        </button>
<div className={styles.All_Container}> 
        {SelectedItem && SelectedItem.length>0 ? (<>
       
        {  SelectedItem.map((item,index)=>(

         
          <div className={styles.Main_Info} key={index}>
            <h3>Edit Post</h3>

            <div className={styles.Main_Componets}>
              <div>
                <label htmlFor="">Title</label>
                <input type="text"   id="titulo" placeholder="Enter a title for your post" defaultValue={item.titulo}  />
           {error ? (<span>{error}</span>) : (<></>)}
             </div>

              <div>
                <label htmlFor="">Excerpt</label>
                <textarea
                  name=""
                  
                  placeholder="A short summary of the post" defaultValue={item.Resumen}
                  id="Resumen"
                ></textarea>
                  {error ? (<span>{error}</span>) : (<></>)}
              </div>

              <div>
                <label htmlFor="">Content</label>
                <textarea
                  name=""
                  id="contenido"
                  placeholder="Write your post content here."
                  defaultValue={item.texto}
                  
                ></textarea>
                {error ? (<span>{error}</span>) : (<></>)}
              </div>
            </div>

            <button onClick={UpdatePost}>
              <i className="fa-solid fa-floppy-disk"></i> Create Post
            </button>
           
        </div>


        ) 
        )  }

        
        </>) : (<h2>Este articulo no existe </h2>)
        
         }
        </div>
      </aside>

      <Footer />
    </article>
  );
}

export default EditPost;
