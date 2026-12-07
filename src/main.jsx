import { createRoot } from 'react-dom/client'
import './index.css'
import MainRoute from './Router/MainRoute'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <MainRoute />
  </BrowserRouter>,
)
