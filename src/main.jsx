import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "aos/dist/aos.css";
import { BrowserRouter, Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Outlet />
    <ToastContainer position="top-right" reverseOrder={true} />
    <App />
  </BrowserRouter>,
)
