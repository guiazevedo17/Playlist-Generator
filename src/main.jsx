import ReactDOM from "react-dom/client";
import App from "./App";
import { SessionProvider } from "./context/SessionProvider";
import { GoogleOAuthProvider } from "@react-oauth/google";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <SessionProvider>
      <App />
    </SessionProvider>
  </GoogleOAuthProvider>
);
