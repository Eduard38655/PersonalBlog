import { createContext, useState } from "react";
export const DatosOpContext = createContext();

function DatosOp({ children }) {
  const [isAsideMenuValid, SetIsAsideMenu] = useState(false);

  
  return (
    <>
      <DatosOpContext.Provider value={{ isAsideMenuValid, SetIsAsideMenu }}>
        {children}
      </DatosOpContext.Provider>
    </>
  );
}

export default DatosOp
