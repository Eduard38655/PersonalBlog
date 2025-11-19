// ArticulosSlice.js
import { createSlice } from "@reduxjs/toolkit";
import Articulos from "../../Backend/Articulos.js";

const eliminarArticuloPorId = (articulos, id) =>
  articulos.filter((a) => a.articuloid !== id);

const eliminarComentarioPorId = (articulos, comentarioId) =>
  articulos.map((art) => {
    if (!art.DataComentarios) return art;
    return {
      ...art,
      DataComentarios: art.DataComentarios.filter((c) => c.comentarioid !== comentarioId),
    };
  });

export const ArticulosSlice = createSlice({
  name: "ArticulosReducer",
  initialState: {
    value: Articulos,
  },
  reducers: {
    // elimina artículo (sigue disponible si quieres llamarlo directamente)
    Contenido_Articulos: (state, action) => {
     const { tipo, id } = action.payload ?? {};

      if (tipo === "articulo") {
        // si piden eliminar artículo, actualizamos como Contenido_Articulos
        state.value = eliminarArticuloPorId(state.value, id);
        console.log("DeleteInfo eliminó artículo:", id);
        return;
      }

      if (tipo === "comentario") {
        // si piden eliminar comentario, actualizamos DataComentarios dentro de cada artículo
        state.value = eliminarComentarioPorId(state.value, id);
        console.log("DeleteInfo eliminó comentario:", id);
        return;
      }

      // comportamiento por defecto: nada o log
      console.warn("DeleteInfo: tipo desconocido", action.payload);
    },
 
    ActualizarPost:(state, action) => {
        const {  id,newTitulo,newTexto,newResumen } = action.payload ?? {};
         

         const Filter=Articulos.filter((e)=>e.articuloid==id)


         const updateinfo=Filter.map((e)=>{
        return {...e,titulo:newTitulo,texto:newTexto,Resumen:newResumen}
         })
         const Data=Articulos.filter((e)=>e.articuloid!=id)
        Data.push(...updateinfo)
         
        state.value=Data
         
    },


AgregarPost: (state, action) => {
  const payload = action.payload; // no destructures innecesariamente

  console.log("Nuevo artículo recibido:", payload);

  // Agregar el nuevo post al arreglo
  state.value.push(payload);
  console.log(Articulos);
  
}, AgregarComentario: (state, action) => {
  const { id, PayLoad } = action.payload;

  // buscar índice del artículo (comparando como string por seguridad)
  const idx = state.value.findIndex(
    (a) => String(a.articuloid) === String(id)
  );

  if (idx === -1) return; // no existe el artículo

  const articulo = state.value[idx];

  // asegurarnos de que DataComentarios sea un array y añadir el nuevo comentario
  const nuevosComentarios = Array.isArray(articulo.DataComentarios)
    ? [...articulo.DataComentarios, PayLoad]
    : [PayLoad];

  // Reemplazamos el artículo (RTK permite mutar, pero aquí hacemos inmutabilidad parcial)
  state.value[idx] = { ...articulo, DataComentarios: nuevosComentarios };
},

  },

});

export const { Contenido_Articulos, DeleteInfo,ActualizarPost,AgregarPost,AgregarComentario } = ArticulosSlice.actions;
export default ArticulosSlice.reducer;
