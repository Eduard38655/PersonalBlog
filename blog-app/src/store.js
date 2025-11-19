import { configureStore } from "@reduxjs/toolkit";
import ArticulosReducer from "../src/Redux/ArticulosSlice.js";
import UsuariosReducer from "../src/Redux/UsuariosSlice.js";
import ComentarioReducer from "../src/Redux/comentarios.js";
export default configureStore({
  reducer: {
    ArticulosReducer: ArticulosReducer,
    UsuariosReducer: UsuariosReducer,
    ComentarioReducer: ComentarioReducer,
  },
});
