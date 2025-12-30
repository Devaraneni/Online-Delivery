import React from "react";
import "../sass/home-page.scss";
// import Restaurant from '../Components/Restaurant';
import Context from "../StoreContext";
import {observer} from "mobx-react";

class DunzoPage extends React.Component {
  static contextType = Context;

  componentDidMount() {
    this.context.dunzoPage.initialize();
  }

  render() {
    const {data} = this.context?.dunzoPage || {};
    return (
      <>
      <div className="apple-eats-container">
        <div className="header-container">
          <div className="button-group">
            <button className="button sign-in">
              sign in 
            </button>
            <button className="button sign-up">
              sign up 
            </button>
          </div>
        </div>
        <div className="apple-eats-application-page">
          <span className="header-title">Apple Eats</span>
          <span className="header-title">$0 DELIVERY FEE ON FIRST ORDER</span>
          <span className="sub-header">Other fees apply</span>
          <div className="input-details">
            <input className="input-type" type="text" placeholder="Enter Delivery Address" />  
            <button className="button search-address">
               Search
            </button>
          </div>
        </div>
        {/* <div className="apple-eats-body">
                <Restaurant image="https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__700_0_0_0_auto.jpg" alt="biryaniImage" resname="Mehfil Restaurant" rating={4.3} content="south indian spicy biryani"/>
                <Restaurant image="https://c8.alamy.com/comp/ERYN9B/south-indian-food-idli-sambar-and-chutney-on-banana-leaf-india-pr743ah-ERYN9B.jpg" alt="IdliImage" resname="Sarigama Restaurant" rating={4.4} content="south indian Idli"/>
                <Restaurant image="https://c8.alamy.com/comp/ERYN9B/south-indian-food-idli-sambar-and-chutney-on-banana-leaf-india-pr743ah-ERYN9B.jpg" alt="IdliImage" resname="Savera Restaurant" rating={4.5} content="Idli with ghee"/>
                <Restaurant image="https://www.chefspencil.com/wp-content/uploads/Hyderabadi-Haleem.jpg" alt="HaleemImage" resname="Pista House Restaurant" rating={4.7} content="Hyderabadi Haleem withn cashews"/>
                <Restaurant image="https://www.chefspencil.com/wp-content/uploads/Hyderabadi-Haleem.jpg" alt="HaleemImage" resname="ShahaGose Restaurant" rating={4.6} content="Famous hytderabad haleem"/>
                <Restaurant image="https://maunikagowardhan.co.uk/wp-content/uploads/2012/07/Punjabi-Chole-bhature-700x467.jpg" alt="biryaniImage" resname="Indian Restaurant" rating={4.2} content="North Indian chole"/>
                <Restaurant image="https://vismaifood.com/storage/app/uploads/public/980/eb9/ed6/thumb__700_0_0_0_auto.jpg" alt="biryaniImage" resname="Mehfil Restaurant" rating={4.3} content="South indian spicy biryani"/>
                <Restaurant image="https://c8.alamy.com/comp/ERYN9B/south-indian-food-idli-sambar-and-chutney-on-banana-leaf-india-pr743ah-ERYN9B.jpg" alt="IdliImage" resname="Sarigama Restaurant" rating={4.4} content="south indian Idli"/>
                <Restaurant image="https://c8.alamy.com/comp/ERYN9B/south-indian-food-idli-sambar-and-chutney-on-banana-leaf-india-pr743ah-ERYN9B.jpg" alt="IdliImage" resname="Savera Restaurant" rating={4.5} content="Idli with ghee"/>
        </div> */}
      </div>
      <div className="body-content">
        <div className="content-info">
            <span className="content-display">Better food for more people</span>
            <span className="sub-content">For over a decade, we’ve enabled our customers to discover new tastes, delivered right to their doorstep</span>
            <div className="more-details">
              <div className="content-details">
                <span><strong>3,00,000+</strong></span>
                <span>restaurants</span>
              </div>
              <img src="https://b.zmtcdn.com/data/o2_assets/d19ec60986487a77bcb026e5efc3325f1742908200.png" alt="Not Found"/>
              <span className="separator"></span>
              <div className="content-details">
                <span><strong>800+</strong></span>
                <span>cities</span>
              </div>
              <img src="https://b.zmtcdn.com/data/o2_assets/e7533c4081d6140da37b9f430cb7b8051743006192.png" alt="Not Found"/>
              <span className="separator"></span>
              <div className="content-details">
                <span><strong>3 billion+</strong></span>
                <span>orders delivered</span>
              </div>
              <img src="https://b.zmtcdn.com/data/o2_assets/713443cc5944ce4284d7e49e75e2aacf1742466222.png" alt="Not Found"/>
            </div>
        </div>
      </div>
      <footer className="apple-eats-footer">
        <div className="footer-content">
          <span>By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy and Content Policies. All trademarks are properties of their respective owners
          2008-2025 © Apple™ Ltd. All rights reserved.</span>
        </div>
      </footer>
      </>
    );
  }
}

export default observer(DunzoPage);
