import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Dashboard from './Dashbord.jsx'
import Index from './Index.jsx'
import NotFound from './NotFound.jsx'
import StudentLogin from './Studentlogin.jsx'
import TeacherLogin from './Teacherlogin.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App/>
     
  </StrictMode>,
)
