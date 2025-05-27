import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { SessionProvider } from "./context/SessionProvider";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { PlaylistProvider } from "./context/PlaylistProvider";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
    <BrowserRouter>
      <SessionProvider>
        <PlaylistProvider>
          <App />
        </PlaylistProvider>
      </SessionProvider>
    </BrowserRouter>
  </GoogleOAuthProvider>
);
