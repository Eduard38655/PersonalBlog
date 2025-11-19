import { createSlice } from "@reduxjs/toolkit";
import DataComentarios from "../../Backend/Comentarios.js";
export const ComentarioSlice = createSlice({
  name: "ComentarioReducer",
  initialState: {
    value: DataComentarios,
  },
  reducers: {
    Datos_Comentarios: (state) => {},
  },
});

export const { Datos_Comentarios } = ComentarioSlice.actions;
export default ComentarioSlice.reducer;
