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
import AddTodo from './todo/AddTodo.jsx'
import UpdateTodo from './todo/UpdateTodo.jsx'
import ListTodo from './todo/ListTodo.jsx'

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
          <Route path={'/todolist'} element={<ListTodo/>}/> {/* redirect ke List todo */}
          <Route path={'/todolist/add'} element={<AddTodo/>}/> {/* redirect ke Add todo */}
          <Route path={'/todolist/:id/edit'} element={<UpdateTodo/>}/> {/* redirect ke edit todo bersama dinamis :id */}
          <Route path={'/'} element={<App/>}/>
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
