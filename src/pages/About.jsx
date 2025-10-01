import React from "react";
import Navbar from "../components/Navbar.jsx";
import useCounterProva from "../hooks/useCounterProva";
function About() {
    useCounterProva();
    return (
        <>
            <Navbar></Navbar>
            <h1 className="text-3xl font-bold mb-10">Pagina About</h1>
        </>
    );
}
export default About;