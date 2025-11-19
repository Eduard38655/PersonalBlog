import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import DatosOp from "../Context/DatosOP.jsx";
import LoginProvider from "../Context/LoginContext.jsx";
import SearchData from "../Context/SearchContext.jsx";
import Themecontext from "../Context/Theme.jsx";
import App from "./App.jsx";
import store from "./store.js";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <DatosOp>
      <SearchData>
        <LoginProvider>
          <Themecontext>
            <App />
          </Themecontext>
        </LoginProvider>
      </SearchData>
    </DatosOp>
  </Provider>
);
