import { createSlice } from "@reduxjs/toolkit";
import Usuarios from "../../Backend/Usuarios.js";

export const UsuarioSlice = createSlice({
  name: "UsuariosReducer",
  initialState: {
    value: Usuarios,
  },
  reducers: {
    DataBase_Usuarios: (state, action) => {
      const { UserID, UpdateInfo } = action.payload ?? {};
      const Filter = (state.value || []).filter((e) => e.usuarioid !== UserID);
      const toAdd = UpdateInfo
        ? Array.isArray(UpdateInfo)
          ? UpdateInfo
          : [UpdateInfo]
        : [];
      state.value = Filter.concat(toAdd);
    },
  },
});

export const { DataBase_Usuarios } = UsuarioSlice.actions;
export default UsuarioSlice.reducer;
