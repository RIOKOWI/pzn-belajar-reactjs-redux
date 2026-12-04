import { removeListener } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

let id = 0;

export const todoListSlice = createSlice({
    name: 'todoList',
    initialState: [], // array untuk memasukan banyak data ke state
    reducers: {
        // CREATE
        addTodo: (state, action) => {
            const {name} = action.payload; // ambil value dari variable name
            state.push({name, id: id++}) // masukan value tersebut ke state todo dan increment kan id nya
        },
        // DELETE
        removeTodo: (state, action) => {
            const {id} = action.payload; // ambil value index id
            const index = state.findIndex(todo => todo.id === id); // cari id yang cocok di object todo
            if (index !== -1){ // jika id nya bukan -1
                state.splice(index, 1); // hapus 1 id tersebut
            }
        },
        // UPDATE
        updateTodo: (state, action) => {
            const {id, name} = action.payload; // ambil value dari id & name
            const todo = state.find(todo => todo.id === id) // cocokan atau cari di object todo dengan value dari payload
            if (todo) { // jika cocok
                todo.name = name; // ganti nama yang di object = dengan value baru dari payload
            }
        },
    },
    selectors: {
        // READ
        getTodo(state, id){ // ambil state dalam object todo by id
            return state.find(todo => todo.id === id) // kembalikan value berdasarkan id di dalam object todo
        }
    }
})

export const {addTodo, updateTodo, removeTodo} = todoListSlice.actions; // export semua actions
export const {getTodo} = todoListSlice.selectors; // export selectors