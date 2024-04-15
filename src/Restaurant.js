import React from 'react';

function Restaurant (props)
{
    return(
        <div className="restaurant-card">
            <div className="resto-adjust"> 
                <img className="swagat-image" src={props.image} alt={props.alt}/>
                <h2>{props.resname}</h2>
                <h2>{props.rating}</h2>
                <h4>{props.content}</h4>
            </div>
                
            
        </div>
    )
}

export default Restaurant;