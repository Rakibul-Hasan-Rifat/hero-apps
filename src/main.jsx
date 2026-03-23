import './App.css'
import './index.css'
import router from './router/routes.js'
import { RouterProvider } from 'react-router'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}/>
)
