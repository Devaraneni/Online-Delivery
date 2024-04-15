import React from 'react';
import Restaurant from './Restaurant';


function Body ()
{
    return (
        <div className="body">
            <form className="body-container">
                <input className="input-type" type="text" placeholder="Enter restaurant" />  
                <input type="button" value="search"/> 
            </form>

            <div className="display">
                <Restaurant image="https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__700_0_0_0_auto.jpg" alt="biryaniImage" resname="mehfil Restaurant" rating={4.3} content="south indian spicy biryani"/>
                <Restaurant image="https://c8.alamy.com/comp/ERYN9B/south-indian-food-idli-sambar-and-chutney-on-banana-leaf-india-pr743ah-ERYN9B.jpg" alt="IdliImage" resname="sarigama Restaurant" rating={4.4} content="south indian Idli"/>
                <Restaurant image="https://c8.alamy.com/comp/ERYN9B/south-indian-food-idli-sambar-and-chutney-on-banana-leaf-india-pr743ah-ERYN9B.jpg" alt="IdliImage" resname="Savera Restaurant" rating={4.5} content="Idli with ghee"/>
                <Restaurant image="https://www.chefspencil.com/wp-content/uploads/Hyderabadi-Haleem.jpg" alt="HaleemImage" resname="Pista House Restaurant" rating={4.7} content="Hyderabadi Haleem withn cashews"/>
                <Restaurant image="https://www.chefspencil.com/wp-content/uploads/Hyderabadi-Haleem.jpg" alt="HaleemImage" resname="ShahaGose Restaurant" rating={4.6} content="Famous hytderabad haleem"/>
                <Restaurant image="https://maunikagowardhan.co.uk/wp-content/uploads/2012/07/Punjabi-Chole-bhature-700x467.jpg" alt="biryaniImage" resname="Indian Restaurant" rating={4.2} content="North Indian chole"/>
            </div>


            
        </div>
    )
}

export default Body;