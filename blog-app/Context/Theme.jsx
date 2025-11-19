import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

function Themecontext({ children }) {
  const [isValidTheme, SetValidTheme] = useState(false);
  const [isTheme, SetTheme] = useState("Dark");

  useEffect(() => {
    if (isValidTheme ) {
      SetTheme("Dark");
    } else {
      SetTheme("Ligth");
    }
    console.log(isTheme);
  }, [ isValidTheme]);
  return (
    <>
      <ThemeContext.Provider
        value={{ isValidTheme, SetValidTheme, isTheme, SetTheme }}
      >
        {children}
      </ThemeContext.Provider>
    </>
  );
}

export default Themecontext;
