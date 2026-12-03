import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "./counterSlice";

export default function Counter(){
    const counter = useSelector(state => state.counter); // membuat object useSelector = useSelector(kumpulanSemuaState => ambilState.counterSaja)
    const dispatch = useDispatch(); // membuat object dispatch untuk menggunakan action

    function handleIncrement(){
        dispatch(increment()) // increment() sebagai action dari counterSlice.js
    }

    function handleDecrement(){
        dispatch(decrement()) // increment() sebagai action dari counterSlice.js
    }

    return (
        <div>
            <h1>Counter : {counter}</h1> {/* ambil data state counter */}
            <button onClick={handleIncrement}>+</button> {/* pakai action increment yang di bungkus func */}
            <button onClick={() => dispatch(increment(2))}>+2</button> {/* pakai arrow function action parameter kirim payload 2 */}
            <br/>
            <button onClick={handleDecrement}>-</button> {/* pakai action decrememt yang di bungkus func */}
            <button onClick={() => dispatch(decrement(2))}>-2</button> {/* pakai arrow function action parameter kirim payload 2 */}
        </div>
    )

}