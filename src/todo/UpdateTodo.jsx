import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { getTodo, updateTodo } from "./todoListStlice";
import { useState } from "react";

export default function UpdateTodo(){
    const param = useParams();
    const todo = useSelector((state) => getTodo(state, Number(param.id))) // ambil selector getTodo beserta isinya lalu id param nya di convert ke number

    const [name, setName] = useState(todo.name); // default state nya adalah value dari name
    const dispatch = useDispatch(); // untuk mengggunakan action dari reducer
    const navigate = useNavigate(); // untuk redirect

    function handleUpdateTodo(){
        dispatch(updateTodo({id: todo.id, name: name})), // id biarkan sama, dan name ganti dengan yang baru
        navigate('/todolist'); // redirect ke path tersebut
    }

    return (
        <div>
            <h1>Update Todo</h1>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Update task"/> 
            {/* set element value name dan setiap perubahan state nya berubah sesuai value yang berubah  */}
            <button onClick={handleUpdateTodo}>Update</button> {/* trigger func */}
        </div>
    )

}