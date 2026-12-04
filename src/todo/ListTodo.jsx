import { useDispatch, useSelector } from "react-redux";
import { removeTodo } from "./todoListStlice";
import { Link } from "react-router";

export default function ListTodo(){
    const todos = useSelector((state) => state.todoList); // ambil semua data di dalam slice todoList(name dari slice)
    const dispatch = useDispatch();


    return (
        <div>
            <h1>List Todo</h1>
            <Link to={"/todolist/add"}>Add Todo</Link> {/* redirect ke addTodo Page */}
            <table>
                <thead>
                <tr>
                    <th>id</th>
                    <th>name</th>
                    <th>action</th>
                </tr>
                </thead>
                <tbody>
                    {todos.map((todo) => ( // iterasi data nya
                        <tr key={todo.id}>
                            <td>{todo.id}</td> {/* ambil id dari object todo */}
                            <td>{todo.name}</td> {/* ambil nama dari object todo */}
                            <td>
                                <Link to={`/todolist/${todo.id}/edit`}>Edit</Link> {/* send id to useParams and redirect to update todo page */}
                                <button onClick={() => dispatch(removeTodo({id: todo.id}))}>Delete</button> {/* delete by match id use action removeTodo from reducer anjayyyyyyy */}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}