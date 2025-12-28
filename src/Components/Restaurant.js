import React from 'react';
import "../sass/restaurant.scss";

function Restaurant (props)
{
    return(
        <div className="restaurant-card">
            <div className="resto-adjust"> 
                <img className="swagat-image" src={props.image} alt={props.alt}/>
                <p className="name">{props.resname}</p>
                <p>{props.rating}</p>
                <p>{props.content}</p>
            </div>
        </div>
    )
}

export default Restaurant;