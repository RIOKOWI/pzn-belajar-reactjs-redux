import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}> {/* wajib di bungkus provider untuk implement redux */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App/>}>Ke App</Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
