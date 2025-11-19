import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Header from "../../src/Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import MobileHeader from "../Components/Mobileheader.jsx";
import SideMenu from "../Components/SideMenu.jsx";
import { AgregarPost } from "../Redux/ArticulosSlice.js";
import styles from "../StylesCss/AddNewPost.module.css";


function AddPost(params) {
  const [NextPage,SetNextPage]=useState(true)
  const DataArticulos = useSelector((state) => state.ArticulosReducer.value);

  const [post_resumen,Setresumen]=useState("")
  const [post_img_post,Setimg_post]=useState("")
  const [post_img_autor,Setimg_autor]=useState("")
  const [post_autor,Setautor]=useState("")
  const [post_categorias,Setcategorias]=useState("")
  const [post_titulo,Settitulo]=useState("")
  const [post_fecha,Setfecha]=useState("")
   const [post_contenido,Setcontenido]=useState("")
   
const valores=[]
  const Dispatch=useDispatch()

  /*Hacer que me busque los datos diferentes a , y guardarlos todos*/
  useEffect(()=>{
  const info="ddd,ttt"
  const data=[]
let save=""
for (const valor in info) {
 
  if (info[valor]==",") {
     save=""
     data.push(save)
    console.log(info[valor],"s");
  }
  else{
    save+=info[valor]
       console.log(info[valor]);
       

  }
  
}
console.log(data);

 

},[])

  function AgregarNewPost() {
 



  // Crear el objeto del nuevo post
  const Payload = {
    articuloid: DataArticulos.length + 1,
    titulo:post_titulo,
    texto: post_contenido,
    Resumen: post_resumen, // cambia a minúscula por consistencia
    autor: post_autor,
    autor_img: post_img_autor,
    img: post_img_post,
    fecha: post_fecha,
    categorias: [post_categorias],
    DataComentarios: []
  };

  
Dispatch(AgregarPost(Payload))
 
}

 


  return (
    <article className={styles.Container_New_Post}>
      <Header />
      <MobileHeader />
    <SideMenu />
      <aside className={styles.Container_Main_Info}>
         <button >
            <Link to={"/dashboard_profile"} className={styles.Link_Add_post}>
              <i className="fa-solid fa-left-long"></i>
              Back to Dashboard
            </Link>
          </button>
        <div className={styles.All_Container}>
        <div className={styles.Main_Info}>
            <h3>Add New Post</h3>  
{NextPage ? (<>


   

            <div className={styles.Main_Componets}>
              <div>
                <label htmlFor="">Title</label>
                <input type="text" placeholder="Enter a title for your post" onChange={(e)=>{Settitulo(e.target.value)}}/>
              </div>

              <div>
                <label htmlFor="">Excerpt</label>
                <textarea
                  name=""
               onChange={(e)=>{Setresumen(e.target.value)}}
                  placeholder="A short summary of the post"
                ></textarea>
              </div>

              <div>
                <label htmlFor="">Content</label>
                <textarea
                  name=""
                  onChange={(e)=>{Setcontenido(e.target.value)}}
                  placeholder="Write your post content here."
                ></textarea>
              </div>
            </div>

            <button onClick={()=>{SetNextPage(false)}}>
              <i className="fa-solid fa-circle-arrow-right"></i>
         Siguiente Pagina
            </button>
           
</>) : (<>

 
            <div className={styles.Main_Componets}>
              <div>
                <label htmlFor="">Imagen del post</label>
                <input onChange={(e)=>{Setimg_post(e.target.value)}}  type="text" placeholder="Ingresa una imagen para tu post" />
              </div>
    <div>
                <label htmlFor="">Foto del autor</label>
                <input onChange={(e)=>{Setimg_autor(e.target.value)}} type="text" placeholder="Ingresa una imagen para tu post" />
              </div>
              <div>
                <label htmlFor="">Autor</label>
               <input  onChange={(e)=>{Setautor(e.target.value)}} type="text" placeholder="Ingresa el nombre del auto" />
              </div>

              <div>
                <label htmlFor="">Categorias</label>
               <input onChange={(e)=>{Setcategorias(e.target.value)}} type="text" placeholder="Ejemplo: AI, Viajes, Etc..." />
              </div>
   <div>
  <label htmlFor="">Fecha de publicacion</label>
  <input type="date" onChange={(e)=>{Setfecha(e.target.value)}}/>
</div>
            </div>
 
<div className={styles.DivButton_Add_Op}>

            <button onClick={()=>{SetNextPage(true)}}>
             <i className="fa-regular fa-circle-left"></i>
           Volver
            </button>

  <button onClick={AgregarNewPost}>
             
              <i className="fa-solid fa-floppy-disk"></i> Create Post
            </button>
</div> 
           
</>)}
         </div>
        </div>
      </aside>

      <Footer />
    </article>
  );
}

export default AddPost;
