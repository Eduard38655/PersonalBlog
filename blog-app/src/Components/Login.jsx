import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import styles from "../StylesCss/Login.module.css";

function Login(params) {
  const navigate = useNavigate("");
  const Datos = useSelector((state) => state.UsuariosReducer.value);
  const [User, SetUsername] = useState("");
  const [Password, SetPassword] = useState("");
  const [LoginError, SetLoginError] = useState("");
  const [ShowLoading, SetLoading] = useState(false);
  const [isValidUser, SetValidUser] = useState(false);

  useEffect(()=>{
  
    alert(`usuario:Eduardo@gmail.com, clave: 123,`)
  },[])
  function ValidateInfo(params) {

    if (User == "" || Password == "") {
      SetLoginError("No se pudieron validar tus datos");

      return;
    } else if (User == "") {
      SetLoginError("No se pudieron validar tus datos");

      return;
    } else if (Password == "") {
      SetLoginError("No se pudieron validar tus datos");

      return;
    }
    SetLoading(true);
    const Filter = Datos.filter(
      (e) => e.usuario === User && e.clave === Password
    );

    if (Filter.length == 0) {
      SetLoginError("No se pudo validar el usuario");

      return;
    }

    SetLoginError("");
    SetValidUser(true);
    localStorage.setItem("User_Login", JSON.stringify(Filter));
    navigate("/");
  }

  useEffect(() => {
    setTimeout(() => {
      SetLoading(false);
    }, 8000);
  }, [ShowLoading]);

  return (
    <div className={styles.Main_Login_Container  }>
      {ShowLoading ? (
        <>
          <div className={styles.DivLoader}>
            <div>
              <i className="fa-solid fa-spinner fa-spin-pulse"></i>
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
      <div className={styles.Container_Login}>
        <h4>
          Iniciar sesión <br />
          <span>Introduce tus credenciales para acceder a tu cuenta.</span>
        </h4>

        <div className={styles.Div_Login_Co}>
          <div>
            <label htmlFor="">Email</label>
            <input
              type="text"
              onChange={(e) => {
                SetUsername(e.target.value);
              }}
              required
            />
            {LoginError ? <small>{LoginError}</small> : <></>}
          </div>

          <div>
            <label htmlFor="">Password </label>
            <input
              type="text"
              onChange={(e) => {
                SetPassword(e.target.value);
              }}
              required
            />
           
            {LoginError ? <small>{LoginError}</small> : <></>}
          </div>

          <button onClick={ValidateInfo}>Iniciar sesión</button>

          <div className={styles.Login_Op_Details}>
            
             <p> <Link to={"/create_account"} className={styles.LinkLogin}>
                Regístrate
              </Link>
              </p>
              | 
             <p> <Link to={"/ResetPassord"} className={styles.LinkLogin}>
                ¿Olvidaste tu contraseña?
              </Link></p>
          
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
