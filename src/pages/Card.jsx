import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function Card() {
    const { cardID } = useParams();
    console.log(cardID);

    const cities = useSelector((state) =>
        state.cities.value.filter((city) => city.id == cardID.toString())
    );

    console.log(cities);

    return (
        <>
            <h1 className="text-3xl font-bold mt-10">{cities[0].name}</h1>
            <div className="flex flex-col p-4">
                {cities[0].isVisited && (
                    <span className="text-green-600">✔ Visitata</span>
                )}
                {!cities[0].isVisited && (
                    <span className="text-red-600">✘ Non visitata</span>
                )}
            </div>
            <img
                src={cities[0].imgURL}
                alt=""
                className="rounded-t-md"
                width="400" />
        </>
    );
}

export default Card;