import { useSelector } from "react-redux";

export default function Counter(){
    const counter = useSelector(state => state.counter); // membuat object useSelector = useSelector(kumpulanSemuaState => ambilState.counterSaja)

    return (
        <div>
            <h1>Counter : {counter}</h1> {/* ambil data state counter */}
        </div>
    )

}