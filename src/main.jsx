import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'
import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './counterSlice.js'
import Counter from './Counter.jsx'
import { todoListSlice } from './todo/todoListStlice.js'

const store = configureStore({
  reducer: {
    counter: counterSlice.reducer, // key: namaObject.reducerDalamObject, cara meregistrasikan reducer
    todoList: todoListSlice.reducer // panggil/integrasikan reducer todoList
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}> {/* wajib di bungkus provider untuk implement redux, store adalah tempat penyimpanan data state */}
      <BrowserRouter>
        <Routes>
          <Route path="/counter" element={
            <>
            {/* bukti bahwa global state bisa di akses di mana saja dan sinkron */}
            <Counter>
            </Counter>
            </>
          }/>
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
