import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './joke genrateter/App'
import App from './App'
// import { RouterProvider } from 'react-router-dom'
// import routes from './routing/router'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <App />
  // </StrictMode>,
  // <RouterProvider router={routes}/>
)
