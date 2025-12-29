import { StrictMode } from 'react'
import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import { JobsProvider } from './contexts/JobsContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <BrowserRouter>
      <JobsProvider>
        <App />
      </JobsProvider>
    </BrowserRouter>
  </React.StrictMode >
)
