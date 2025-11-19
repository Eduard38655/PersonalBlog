import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DataBase_Usuarios } from "../Redux/UsuariosSlice.js";
import styles from "../StylesCss/Dashoard.module.css";

function ProfileInfo() {
  const DataUsuarios = useSelector((state) => state.UsuariosReducer.value);
  const dispatch = useDispatch();

  const [UserData, setUserData] = useState([]);
  const [nuevaClave, setNuevaClave] = useState("");
  const [confirmClave, setConfirmClave] = useState("");

  // campos editables (controlados)
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");
  const [img, setImg] = useState("");

  // sincroniza store -> estado local y prefill inputs con el primer usuario (si existe)
  useEffect(() => {
    const arr = Array.isArray(DataUsuarios) ? DataUsuarios : [];
    setUserData(arr);

    // prefill inputs con el primer usuario si no hay valor en los inputs
    const primera = arr[0];
    if (primera) {
      setName((prev) => (prev === "" ? primera.nombre || "" : prev));
      setUserName((prev) => (prev === "" ? primera.usuario || "" : prev));
      setImg((prev) => (prev === "" ? primera.img || "" : prev));
    }
    // mantener localStorage sincronizado con el store
    localStorage.setItem("User_Login", JSON.stringify(arr));
  }, [DataUsuarios]);

  // función auxiliar: actualizar solo los campos no vacíos
  function handleUpdateUsuario(usuarioId, cambiosParciales) {
    // encuentra el usuario actual en la fuente de verdad (store)
    const fuente = Array.isArray(DataUsuarios) && DataUsuarios.length
      ? DataUsuarios
      : JSON.parse(localStorage.getItem("User_Login") || "[]");

    const userActual = fuente.find((u) => u.usuarioid === usuarioId) || {};

    // construir cambios tomando solo campos con valor no vacío (no sobreescribir con "")
    const cambios = {};
    Object.entries(cambiosParciales).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== "") {
        cambios[k] = v;
      }
    });

    // si no hay cambios válidos, no hacemos nada
    if (Object.keys(cambios).length === 0) return;

    // Merge: mantenemos todos los campos del userActual y sobrescribimos solo los cambios válidos
    const UpdateInfo = { ...userActual, ...cambios };

    // actualizar store (tu reducer ya reemplaza por Filter.concat)
    dispatch(DataBase_Usuarios({ UserID: usuarioId, UpdateInfo }));

    // actualizar localStorage y estado local (optimistic)
    const updated = fuente.map((u) => (u.usuarioid === usuarioId ? UpdateInfo : u));
    localStorage.setItem("User_Login", JSON.stringify(updated));
    setUserData(updated);
  }

  function ActualizarPassword(usuarioId) {
    if (nuevaClave !== confirmClave) {
      console.warn("Las contraseñas no coinciden");
      return;
    }
    // solo actualizamos 'clave'
    handleUpdateUsuario(usuarioId, { clave: nuevaClave });
    setNuevaClave("");
    setConfirmClave("");
  }

  function ActualizarPerfil(usuarioId) {
    // pasamos los valores actuales de los inputs; si están vacíos no se aplicarán
    handleUpdateUsuario(usuarioId, { nombre: name, usuario: userName, img: img });
    // opcional: limpiar inputs (si quieres dejar visibles los nuevos valores no los limpies)
    // setName(""); setUserName(""); setImg("");
  }

  return (
    <>
      {UserData && UserData.length > 0
        ? UserData.map((user) => (
            <div className={styles.Div_Edit_Profile} key={user.usuarioid}>
              <div className={styles.Div_Inputs}>
                <h3>Edit Profile</h3>

                <div className={styles.ContainerInpust}>
                  <div>
                    <label>Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={user.nombre || ""}
                    />
                  </div>

                  <div>
                    <label>Email</label>
                    <input
                      type="email"
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder={user.usuario || ""}
                    />
                  </div>

                  <div>
                    <label>Avatar URL</label>
                    <input
                      type="text"
                      value={img}
                      onChange={(e) => setImg(e.target.value)}
                      placeholder={user.img || ""}
                    />
                  </div>
                </div>

                <button onClick={() => ActualizarPerfil(user.usuarioid)}>
                  <i className="fa-regular fa-floppy-disk"></i> Save changes
                </button>
              </div>

              <div className={styles.Div_Inputs}>
                <h3>Cambiar Contraseña</h3>
                <div>
                  <div>
                    <label>Contraseña Actual</label>
                    <input type="password" />
                  </div>

                  <div>
                    <label>Nueva Contraseña</label>
                    <input
                      type="password"
                      required
                      value={nuevaClave}
                      onChange={(e) => setNuevaClave(e.target.value)}
                    />
                  </div>

                  <div>
                    <label>Confirmar Nueva Contraseña</label>
                    <input
                      type="password"
                      required
                      value={confirmClave}
                      onChange={(e) => setConfirmClave(e.target.value)}
                    />
                  </div>
                </div>

                <button onClick={() => ActualizarPassword(user.usuarioid)}>
                  <i className="fa-solid fa-key"></i> Actualizar Contraseña
                </button>
              </div>
            </div>
          ))
        : null}
    </>
  );
}

export default ProfileInfo;
