import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import store from "./app/store.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* main work amra ekane Redux er mardome project sob kichu access korbo and main disi store take */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
