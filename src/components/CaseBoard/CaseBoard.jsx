import React from "react";
import "./CaseBoard.css";
import caseboardBg from "../../assets/caseboard.png"; // corkboard texture background
// import piggyIcon from "../../assets/piggy2.png"; // center piggy illustration
import piggyIcon from "../../assets/MainNote.jpeg"; // center piggy illustration
import creditCard from "../../assets/creditcard.png";
import lifestyle from "../../assets/lifestyle.png";
import InsuranceIcon from "../../assets/insuranceIcon-removebg-preview.png";
import HiddenFeesIcon from "../../assets/HiddenFeesIcon-removebg-preview.png";
import SIPIcon from "../../assets/SIPIcon-removebg-preview.png";
import EMIIcon from "../../assets/EMIIcon-removebg-preview.png";
import AutopayIcon from "../../assets/AutopayIcon-removebg-preview.png";
import TaxIcon from "../../assets/TaxIcon-removebg-preview.png";
import OverspendingIcon from "../../assets/OverspendingIcon-removebg-preview.png";
import CreditCardIcon from "../../assets/CreditCard-removebg-preview.png";
import LifeStyleIcon from "../../assets/LifeStyleIcon-removebg-preview.png";
import NoteBg from "../../assets/noteBg.png";
import insurance from "../../assets/insurance.png";
import overspending from "../../assets/overspending.png";
import Thread from "../Thread/Thread";
import { useNavigate } from "react-router-dom";

const CaseBoard = () => {

 const navigate = useNavigate();
    function handleClickNavigateToOptions() {
        navigate("/thelostrupeeproject/options"); // route to /about
      }



  return (
    <div className="caseboard bounty-text">
       
        <div className="chart">
      <div className="caseboard-header">
        <h1 className="bounty-text" style={{fontSize:"xx-large"}}>THE LOST RUPEE PROJECT</h1>
        <p className="bounty-text">This note has found its way to you for a reason.</p>
      </div>

      {/* <div className="caseboard-center">
        <img src={piggyIcon} alt="Lost Rupee" className="piggy" />
        <div className="caseboard-info">
          <p>THIS ₹ 0</p>
          <p>STATUS: ABANDONED</p>
          <p>REASON: POOR PLANNING / AVOIDABLE WASTE</p>
        </div>
      </div> */}

      {/* Connected Items */}
      <div className="caseboard-items">
         
        {/* credit card */}
 <Thread x1={309} y1={1} x2={510} y2={100} />
{/* Tax  */}
  <Thread x1={139} y1={177} x2={510} y2={169} />  
{/* autopay  */}
<Thread x1={224} y1={368} x2={510} y2={230} /> 
{/* EMI  */}
<Thread x1={420} y1={328} x2={560} y2={240} /> 
{/* SIP  */}
<Thread x1={627} y1={300} x2={610} y2={240} /> 
{/* Hidden Fees  */}
<Thread x1={832} y1={328} x2={720} y2={240} /> 

{/* overspending */}
<Thread x1={1025} y1={355} x2={850} y2={240} /> 
{/* Insurance  */}
<Thread x1={1230} y1={274} x2={924} y2={200} /> 

{/* Lifestyle  */}
<Thread x1={1095} y1={22} x2={924} y2={100} /> 
  {/*


 
 <Thread x1={700} y1={400} x2={620} y2={300} /> 
 <Thread x1={970} y1={445} x2={850} y2={300} />     
 <Thread x1={1235} y1={420} x2={850} y2={250} />     
 <Thread x1={1065} y1={220} x2={850} y2={200} />     
 <Thread x1={1100} y1={25} x2={850} y2={130} />      */}
      <img src={piggyIcon} alt="Lost Rupee" className="piggy" style={{ top: "5%", left: "37%",height:"40%",width:"30%" }}  />
        <div className="note img-note" style={{ top: "1%", left: "17%" }}>
          <img src={CreditCardIcon} alt="Credit Card" />
          <p className="bounty-text">CREDIT CARD</p>
        </div>


 {/* tax */}
 
        <div className="note img-note" style={{ top: "33%", left: "5%" }}>
        <img src={TaxIcon} alt="Credit Card" />
          <p className="bounty-text">TAX</p>
        </div>

        <div className="note img-note" style={{ top: "68%", left: "11%" }}>
        <img src={AutopayIcon} alt="Credit Card" />
          <p className="bounty-text">AUTOPAY</p>
        </div>

        <div className="note img-note" style={{ top: "60%", left: "25%" }}>
        <img src={EMIIcon} alt="Credit Card" />
          <p className="bounty-text">EMI</p>
        </div>

        <div className="note img-note" style={{ top: "55%", left: "40%" }}>
        <img src={SIPIcon} alt="Credit Card" />
          <p className="bounty-text">SIP</p>
        </div>

        <div className="note img-note" style={{ top: "60%", left: "55%" }}>
        <img src={HiddenFeesIcon} alt="Credit Card" />
          <p className="bounty-text">HIDDEN FEES</p>
        </div>

        <div className="note img-note" style={{ top: "5%", right: "15%" }}>
          <img src={LifeStyleIcon} alt="Lifestyle" />
          <p className="bounty-text">LIFESTYLE</p>
        </div>

        <div className="note img-note" style={{ top: "50%", right: "5%" }}>
        <img src={InsuranceIcon} alt="Credit Card" />
          <p className="bounty-text">INSURANCE</p>
        </div>

        <div className="note img-note" style={{ top: "65%", right: "20%" }}>
          <img src={OverspendingIcon} alt="Overspending" />
          <p className="bounty-text">OVERSPENDING</p>
        </div>
      </div>

      <button   onClick={handleClickNavigateToOptions} className="leak-report bounty-text">
  <span className="arrow">→</span> SEE MY LEAK REPORT
</button>
      </div>
    </div>
  );
};

export default CaseBoard;
