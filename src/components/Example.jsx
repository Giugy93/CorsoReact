//import React, { useState, useEffect, useContext } from 'react';
//import { ProvaContext } from '../store/ProvaContext.jsx';
import React from 'react';
import { increment, decrement } from '../redux/counterSlice';
import { useSelector, useDispatch } from 'react-redux';

function Example() {
    const count = useSelector((state) => state.counter.value);
    const dispatch = useDispatch();

    //const { count, setCount } = useContext(ProvaContext);
    //const [count, setCount] = useState(0);

    /*Definizione dell'effetto
    useEffect(() => {
        localStorage.setItem("count", count.toString());
        document.title = `Conteggio: ${count}`;
        console.log("Ciao sono un useEffect");
    }, [count]); 
    //array di dipendenze
    //Se l'array di dipendenze è vuoto, l'effetto viene eseguito solo una volta al montaggio del componente
    //Se l'array di dipendenze non è presente, l'effetto viene eseguito ad ogni render

    // const handleClick = () => {
    //     setCount(count + 1);
    //     document.title = `Conteggio: ${count}`;
    };*/

    return (
        <>
        <div className="gap-10 mb-10">
            <p className=" mb-3">
                Conteggio: {count}
            </p>
            <button 
                className="mr-3"
                aria-label="Incrementa value"
                onClick={() => dispatch(increment())}>
                Incremento +
            </button>
            <button
                aria-label="Decrementa value"
                onClick={() => dispatch(decrement())}>
                Decremento -
            </button>
        </div>

        {/*<div>
            <p>Conteggio: {count}</p>
            //<button onClick={handleClick}>Incremento</button>
            <button onClick={() => setCount(count + 1)}>Incremento</button>
        </div>*/}
        </>
    );
}

export default Example; 