import React from "react";
import Registration from '../Registration';

function Header()
{
    return(
        <div className="header-container">
            <div >
                <img className="logo-container" src="https://logowik.com/content/uploads/images/dunzo9232.jpg" alt="No-Image"/>
            </div>
             <div className="Nav">
                <ul>
                    <li>Home</li>
                    <li>about</li>
                    <li>cart</li>
                    <li>signin</li>
                    <li>signup</li>
                </ul>
            </div>
        </div>
        
    )
}

export default Header;