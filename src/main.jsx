import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'
import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './counterSlice.js'

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer // key: namaObject.reducerDalamObject, cara meregistrasikan reducer
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}> {/* wajib di bungkus provider untuk implement redux, store adalah tempat penyimpanan data state */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App/>}/>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
