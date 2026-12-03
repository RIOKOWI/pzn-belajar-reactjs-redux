import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addTodo } from "./todoListStlice";

export default function AddTodo(){
    const [name, setName] =  useState('');
    const dispatch = useDispatch(); // untuk menggunakan action
    const navigate = useNavigate(); // untuk mengarahkan ke path 
    
    function handleAddTodo(){ // ketika ke trigger
        dispatch(addTodo({name: name})); // pake actions addTodo dari reducer 
        navigate("/todolist") // arahin ke path /todolist
    }

    return (
        <div>
            <h1>Add Todo</h1>
            <input type="text" onChange={(e) => setName(e.target.value)} placeholder="Enter task"/> {/* membuat kolom input dengan target value e yang akan di kirim ke state */}
            <button onClick={handleAddTodo}>Add</button> {/* trigger functiion saat button di tekan */}
        </div>
    )
}