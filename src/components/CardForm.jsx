//import React, { useState, useContext } from 'react';
//import { ProvaContext } from '../store/ProvaContext.jsx';

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { add } from '../redux/citiesSlice.js';

//function CardForm({ addCity }) {
function CardForm() {
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        name: "",
        imgURL: "",
        description: "",
        isVisited: false
    })

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        const inputValue = type == "checkbox" ? checked : value;
        setFormData({
            ...formData,
            [name]: inputValue,
        });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const city = {
            id: Math.random(), //generare un id univoco
            name: formData.name,
            imgURL: formData.imgURL,
            description: formData.description,
            isVisited: formData.isVisited
        }
        setFormData({
            name: "",
            imgURL: "",
            description: "",
            isVisited: false
        });
        //addCity(city);
        dispatch(add(city));
    }

    /*const handleClick = () => {
        const city = {
            id: 4,
            title: "Sydney",
            imgURL: "https://images.unsplash.com/photo-1528072164453-f4e8ef0d475a?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8U3lkbmV5fGVufDB8fDB8fHww%3D%3D",
            isVisited: false,
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
        }
        addCity(city)
    }*/

    //const { count } = useContext(ProvaContext);

    return (
        <>
            {/*<form className="flex flex-col gap-3 w-80 mb-10">
            <input type="text"></input>
            <input type="text"></input>
            <input type="text"></input>
            <button onClick={handleClick}>Aggiungi Card</button>
            </form>*/}

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 w-80 mb-10 bg-zinc-900 p-5 rounded-lg">

                <div className="flex flex-col gap-1">
                    <label>Titolo</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}>
                    </input>
                </div>

                <div className="flex flex-col gap-1">
                    <label>Immagine URL</label>
                    <input
                        type="text"
                        name="imgURL"
                        value={formData.imgURL}
                        onChange={handleInputChange}>
                    </input>
                </div>

                <div className="flex flex-col gap-1">
                    {/*<label>Descrizione {count}</label>*/}
                    <label>Descrizione</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}>
                    </textarea>
                </div>

                <div className="flex flex-col gap-1">
                    <label>Visitata?</label>
                    <input
                        type="checkbox"
                        name="isVisited"
                        checked={formData.isVisited}
                        onChange={handleInputChange}>
                    </input>
                </div>

                <button className="bg-zinc-950" type="submit">
                    Aggiungi Card
                </button>

            </form>
        </>
    );
}
export default CardForm;