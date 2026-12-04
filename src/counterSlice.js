import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({ // membuat object create slice
    name: 'counter', // nama counter slice
    initialState: 0, // data awal slice
    // reducers: { // wajib membuat reducer, sudah include immer library
    //     increment: (state) => {
    //         return state + 1 // menambah 1 nilai ketika ke trigger
    //     },
    //     decrement: (state) => {
    //         return state - 1 // mengurangi 1 nilai ketika ke trigger
    //     },
    // }
    
    // ACTION PARAMETER
    reducers: {
            increment: (state, action) => {
                if (action.payload) {
                    return state + action.payload
                } else {
                    return state + 1 // menambah 1 nilai ketika ke trigger
                }
            },
            decrement: (state, action) => {
                if (action.payload) {
                    return state - action.payload
                } else {
                    return state - 1 // mengurangi 1 nilai ketika ke trigger
                }
            },
    },
    selectors: { // ketika ada perubahan data di state
        getDoubleCounter: (state) => {
            return state * 2 // trigger selector yang mereturn state di kali 2
        },
        getCounter: (state, value) => {  // value adalah parameter yang di kirim di page lain
            return state * value // data yang ada di state di kali dengan parameter value yang di set
        }
    }
})


export const {increment, decrement} = counterSlice.actions; // export func reducer pake action
export const {getDoubleCounter, getCounter} = counterSlice.selectors; // export selector