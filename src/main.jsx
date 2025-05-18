import ReactDOM from 'react-dom/client';
import App from './App';
import { SessionProvider } from './context/SessionProvider';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <SessionProvider>
    <App />
  </SessionProvider>
);
