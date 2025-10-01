import React from 'react';
function Card ({name, imgURL, isVisited, children}) {     //(props)
    //const title = props.title;
    //const description = "Lorem ipsum dolor sit amet consectetur adipisicing elit.";
    //const imgURL = props.imgURL;

    /*if (isVisited) {
         return null; fa solo due card se non c'è isVisited
        return (
        <div className="rounded-md bg-zinc-950 ">
            <img src={imgURL} alt="" ></img>
            <div className="flex flex-col p-4">
                <h2 className="text-2xl text-white font-bold">{title}</h2>
                <p className="text-gray-500">{children}</p>
                <span>✔ visitata</span>
            </div>
        </div>
    );
    }*/

    return (
        <div className="rounded-2xl bg-zinc-950 hover:scale-110 transition-transform">
            <img src={imgURL} alt="" ></img>
            <div className="flex flex-col p-4">
                <h2 className="text-2xl text-white font-bold">{name}</h2>
                <p className="text-gray-500">{children}</p>
                <span>{isVisited ? "✔ visitata" : "❌ non visitata"}</span>
            </div>
        </div>
    );
}

export default Card;

//{isVisited ? <span>✔ visitata</span> : <span>❌ non visitata</span>} 

/*
const visiteLabel = isVisited ? "✔ visitata" : "❌ non visitata";
    <span>{visiteLabel}</span>
*/

/*
{isVisited && <span>✔ visitata</span>}
{!isVisited && <span>❌ non visitata</span>}
*/