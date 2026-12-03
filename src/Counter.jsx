import { useDispatch, useSelector } from "react-redux";
import { decrement, getCounter, getDoubleCounter, increment } from "./counterSlice";
import { use } from "react";

export default function Counter(){
    const counter = useSelector(state => state.counter); // membuat object useSelector = useSelector(kumpulanSemuaState => ambilState.counterSaja)
    const dispatch = useDispatch(); // membuat object dispatch untuk menggunakan action

    function handleIncrement(){
        dispatch(increment()) // increment() sebagai action dari counterSlice.js
    }

    function handleDecrement(){
        dispatch(decrement()) // increment() sebagai action dari counterSlice.js
    }

    const doubleCounter = useSelector(getDoubleCounter); // buat object dengan manggil selctor double counter

    const tripleCounter = useSelector(state => getCounter(state, 3)) // panggil selector getCounter dan isi/set value nya 3

    return (
        <div>
            <h1>Counter : {counter}</h1> {/* ambil data state counter */}
            <h1>Double Counter : {doubleCounter}</h1> {/* data yang tampil adalah state di kali 2 */}
            <h1>Triple Counter : {tripleCounter}</h1> {/* data yang tampil adalah state di kali dengan value parameter selector */}
            <button onClick={handleIncrement}>+</button> {/* pakai action increment yang di bungkus func */}
            <button onClick={() => dispatch(increment(2))}>+2</button> {/* pakai arrow function action parameter kirim payload 2 */}
            <br/>
            <button onClick={handleDecrement}>-</button> {/* pakai action decrememt yang di bungkus func */}
            <button onClick={() => dispatch(decrement(2))}>-2</button> {/* pakai arrow function action parameter kirim payload 2 */}
        </div>
    )

}