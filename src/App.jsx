//import React, { useState, useReducer, useContext } from 'react'
//import { ProvaContext } from './store/ProvaContext.jsx';
//import Card from './components/Card.jsx';
//import { useSelector } from 'react-redux';

import React from 'react'
import './App.css';

import Navbar from './components/Navbar.jsx';
import CardForm from './components/CardForm.jsx';
import Example from './components/Example.jsx';



//import { v4 as uuidv4 } from 'uuid'; 
//per generare id univoci
/*function handleClick() {
  alert("Ciao, sono un alert!");
}

function handleChange(e) {
  console.log(e.target.value);
  // e è l'evento, 
  // target è l'elemento che ha generato l'evento, 
  // value è il valore dell'input  
}

function handleSubmit(e) {
  e.preventDefault();
  //previene il comportamento di default del form (che ricarica la pagina)
  console.log("Hai inviato il form", e);
}*/

//reducer per gestire lo stato del form
/*function formReducer(state, action) {
  switch (action.type) {
    case "CHANGE_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET_FORM":
      return { name: '', email: '' };
    default:
      return state;
  }
}*/

function App() {
  //const [count, setCount] = useState(0);

  //const cities = useSelector((state) => state.cities.value);

  /*
  import React, { useState, useEffect, useReducer } from 'react'
  const [data, setData] = useState([]);
  useEffect(() => {
    //localStorage.setItem("count", count.toString());
    //document.title = `Conteggio: ${count}`;
    //console.log("Ciao sono un useEffect");
    fetch("https://jsonplaceholder.typicode.com/posts", {
    })
      .then((response) => response.json())
      //perchè la risposta è in json
      .then((data) => {
        setData(data);
        //console.log(data);
      });
  },[count]);*/

  /*
  //array di stato
  const [items, setItems] = useState([1, 2, 3])
  const aggiungiItem = () => {
    const nuovoItem = 4;
    setItems([...items, nuovoItem]);
    //crea un nuovo array con gli elementi di items e aggiunge un nuovo elemento
    console.log(items);
  };


  //oggetto di stato
  const [user, setUser] = useState({ name: "Alice", age: 30 })
  const updateUserName = () => {
    const updateUser = { ...user, name: "Bob" };
    setUser(updateUser);
    //console.log(updateUser);
  }

  //gestione stato di un form
  const [formState, dispatchFormState] = useReducer(formReducer, {
    name: '',
    email: ''
  });

  const handleFieldChange = (field, value) => {
    dispatchFormState({
      type: "CHANGE_FIELD",
      field,
      value
    });
  }

  const resetForm = (e) => {
    e.preventDefault();
    dispatchFormState({ type: "RESET_FORM" });
  }

  const sendForm = (e) => {
    e.preventDefault();
    console.log(formState);
  }

  const addCity = (city) => {
    setCities([...cities, city]);
  }

  const [cities, setCities] = useState([
    {
      id: 0,
      title: "Tokyo",
      imgURL: "https://plus.unsplash.com/premium_photo-1661914240950-b0124f20a5c1?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9reW98ZW58MHx8MHx8fDA%3D",
      isVisited: true,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      id: 1,
      title: "New York",
      imgURL: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmV3JTIwWW9ya3xlbnwwfHwwfHx8MA%3D%3D",
      isVisited: false,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      id: 2,
      title: "Rome",
      imgURL: "https://images.unsplash.com/photo-1526161202719-67a7615a3979?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHJvbWV8ZW58MHx8MHx8fDA%3D",
      isVisited: true,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    },
    {
      id: 3,
      title: "Paris",
      imgURL: "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      isVisited: false,
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit."
    }
  ]);*/

  return (
      <>

      <Navbar></Navbar>
      <Example></Example>
      <CardForm></CardForm>

      {/*
      //<ProvaContext.Provider value={{ count, setCount }}></ProvaContext.Provider>
      <Example></Example>
      <CardForm></CardForm>
      //<CardForm addCity={addCity}></CardForm>
      <div className="grid grid-cols-4 gap-5">
        // ciclo per generare le card da un array di oggetti
        {cities.map((city) => (
          //city è un parametro, può essere chiamato come si vuole
          <Card
            key={city.id}
            title={city.name}
            isVisited={city.isVisited}
            imgURL={city.imgURL}>
            {city.description}
          </Card>
        ))}

        // singola card statica, usata per testare il componente (singole card hardcoded)
          <Card 
            isVisited={true}
            title="Tokyo" 
            imgURL="https://plus.unsplash.com/premium_photo-1661914240950-b0124f20a5c1?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9reW98ZW58MHx8MHx8fDA%3D">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Card>

          <Card 
            isVisited={false}
            title="New York" 
            imgURL="https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8TmV3JTIwWW9ya3xlbnwwfHwwfHx8MA%3D%3D">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Card>

          <Card 
            isVisited={true}
            title="Rome" 
            imgURL="https://images.unsplash.com/photo-1526161202719-67a7615a3979?w=300&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzF8fHJvbWV8ZW58MHx8MHx8fDA%3D">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Card>

          <Card 
            isVisited={false}
            title="Paris" 
            imgURL="https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Card>
        


        // ciclo per generare le card da un array di oggetti
        <Card
          key={cities[0].id}
          title={cities[0].title}
          isVisited={cities[0].isVisited}
          imgURL={cities[0].imgURL}>
          {cities[0].description}
        </Card>

        //Il filtro (.filter) mostra solo le città non visitate 
        (perchè sta usando il punto esclamativo)*
        {cities
          .filter((city) => !city.isVisited)
          .map((city) => (
            <Card
              key={city.id}
              title={city.title}
              isVisited={city.isVisited}
              imgURL={city.imgURL}>
              {city.description}
            </Card>
          ))}

      </div>*/}

      {/*<div className="grid grid-cols-4 gap-5">
        {data.map((item) => (
          <div
            className="bg-slate-400 p-3 rounded-lg"
            key={item.id}>
            <p className="text-red-500 mb-1">userId: {item.userId}</p>
            <h2 className="text-xl mb-3">{item.title}</h2>
            <p className="text-gray-800">{item.body}</p>
          </div>
        ))}
      </div>*/}

      {/*
      <div className="card">

        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

        {<button onClick={handleClick}>
          alert
        </button>

        <input type="text" onChange={handleChange}/>

        <form onSubmit={handleSubmit}>
          <button type="submit">Invia</button>
        </form>}

        <button onClick={aggiungiItem}>
          prova aggiungi item
        </button>

      </div>
      */}

      {/*
      <form className="grid grid-cols-2 p-3 gap-3 m-auto">
          <div>
            <label htmlFor="name">Nome: </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}>
            </input>
          </div>

          <div>
            <label htmlFor="email">Email: </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}>
            </input>
          </div>

          <button onClick={resetForm}>Reset</button>
          <button onClick={sendForm}>Invia</button>
        </form>*/}
      </>
  );
}

export default App;