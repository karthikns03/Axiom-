import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { CourseProvider } from './context/CourseContext.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CourseProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </CourseProvider>
  </StrictMode>,
)
