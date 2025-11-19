import { createContext, useState } from "react";

export const isLoginContext=createContext()

function LoginProvider({children}) {
    const [isLogin,SetLogin]=useState(true)
    return(<isLoginContext.Provider value={{isLogin,SetLogin}}>
    

    {children}    
    </isLoginContext.Provider>)
}

export default LoginProvider