import React, { useState, useEffect } from "react";
// import mapImage from "../../assets/optionsBg.png";
import mapImage from "../../assets/map.png";
import graveyardIcon from "../../assets//mapicons/graveyard-removebg-preview.png";
import CliffIcon from "../../assets//mapicons/Cliff-removebg-preview.png";
import CanyonIcon from "../../assets//mapicons/Canyon-removebg-preview.png";
import TunnelIcon from "../../assets//mapicons/Tunnel-removebg-preview.png";
import ForestIcon from "../../assets//mapicons/Forest-removebg-preview.png";
import DangerIcon from "../../assets//mapicons/Danger-removebg-preview.png";
import LaneIcon from "../../assets//mapicons/Lane-removebg-preview.png";
import MirageIcon from "../../assets//mapicons/Mirage-removebg-preview.png";
import GardenIcon from "../../assets//mapicons/Garden-removebg-preview.png";
import ResidencyIcon from "../../assets//mapicons/Residency-removebg-preview.png";
import Navbar from "../Navbar/Navbar";
import {
  FaCreditCard, FaSkullCrossbones, FaUmbrella, FaChartLine,
  FaExclamationTriangle, FaMoneyBillAlt, FaLandmark, FaMountain,
  FaSyncAlt, FaHome
} from "react-icons/fa";
import { FaDirections, FaSave, FaMapMarkerAlt, FaShareAlt } from "react-icons/fa";


const locations = [
    { 
      name: "The EMI Graveyard",
      tagline:"A reminder of debts that never die.",
      description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
      image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaSkullCrossbones />, 
      MapImage:graveyardIcon,
      tabs: {
        Overview: "Most people think EMIs = discipline. Truth? EMIs = money leak. \n Every month, ₹18,000–₹30,000 goes out — and ₹7,000+ of that is only interest. \n It’s not just debt. It’s how your debt is structured. \n The result? 3–5 years of silent financial stress. \n But with a smarter repayment plan, people free up ₹5,000–₹15,000 a month — without taking new loans.",
        Reviews: [
          "⭐⭐⭐⭐ — “₹22,000 EMI sounded disciplined, till I learnt ₹8,000 was just interest. Restructuring saved me ₹6,500/month feels like breathing again.”   \n —GOKUL SUDHAKARAN.",
          "⭐⭐⭐ — “3 EMIs car, card, and ‘no-cost’ gadget. Closed the costliest first, freed up ₹5,000. Small step, huge relief.” \n— SUNNY GIDWANI.",
          "⭐⭐⭐⭐⭐ — “Leaking 14% here, 24% there. Once I restructured, I finally started paying myself first.” \n— RAJA JUDSON."
        ],
        About: "What’s Happening Here \n Welcome to the EMI Graveyard where wealth quietly dies. \n If you’re juggling multiple EMIs  personal loan, credit card, “No Cost EMI,” or BNPL chances are, you’re bleeding money without knowing it. For many, monthly outflows touch ₹18,000–₹30,000, with ₹7,000+ going just into interest, not reducing debt. You pay banks first  yourself last. \n The trap isn’t just debt, it’s how it’s structured. With rates from 13% to 36%, scattered EMIs can lock you in for years of stress. \n So... What’s the Fix? \n Not another loan. Not doubling your salary. \n A smarter repayment structure. \nBy closing the right EMI first, refinancing smartly, and keeping a small cash buffer, people often free up ₹5,000–₹15,000 a month. The debt may not vanish overnight but the burden gets lighter, and freedom feels closer."
      },
      x: 20, y: 15
   },
    {
       name: "Insurance Mirage",
       description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
       image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
       icon: <FaUmbrella /> , 
       MapImage:MirageIcon,
       tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
       x: 60, y: 65
      },
    {
       name: "Lazy SIP Lane",
       description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
       image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaChartLine />,
      MapImage:LaneIcon,
      tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
       x: 85, y: 80 
      },
    { 
      name: "DIY Danger Zone",
      description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
      image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaExclamationTriangle />, 
      MapImage:DangerIcon,
      tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
      x: 65, y: 30
   },
    {
       name: "Hidden Fee Forest",
       description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
       image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaMoneyBillAlt />,
      MapImage:ForestIcon,
      tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
       x: 80, y: 17 },
    { 
      name: "Tax Tunnel",
      icon: <FaLandmark />,
      description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
      image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      MapImage:TunnelIcon,
       x: 13, y: 45 
      },
    { 
      name: "Compounding Canyon",
      description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
      image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
       icon: <FaMountain />,
       MapImage:CanyonIcon,
       tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
        x: 25, y: 70 
      },
    { 
      name: "Credit Card Cliff",
      description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
      image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaCreditCard />,
      MapImage:CliffIcon,
      tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
       x: 50, y: 42 
      },
    {
       name: "AutoPay Residency",
       description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
       image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaSyncAlt /> , 
      MapImage:ResidencyIcon,
      tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
      x: 75, y: 50 
  },
    { 
      name: "Lifestyle Garden",
      description: "Where all EMIs go to rest.Where all EMIs go to rest.Where all EWhere all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.MIs go to rest.Where all EMIs go to rest.Where all EMIs go to rest.",
      image: "https://res.cloudinary.com/dhtzv7a30/image/upload/v1755282198/MIntWit/emigraveyard_h3s6ym.png", 
      icon: <FaHome />, 
      MapImage:GardenIcon,
      tabs: {
        Overview: "EMIs stack up over time and can feel overwhelming here.",
        Reviews: [
          "⭐⭐⭐⭐ – Scary but insightful!",
          "⭐⭐⭐ – Helped me understand my loans better."
        ],
        About: "Represents how EMI payments can trap you if not managed."
      },
      x: 45, y: 90
   },
  ];
  

export default function Options() {
  const [hovered, setHovered] = useState(null);
  const [activeLocation, setActiveLocation] = useState(null);
  const [sidebarHovered, setSidebarHovered] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview"); // track selected tab
  

  const handleClickOtherLocations = () => {
setActiveLocation(null);
setSidebarHovered(false)

  }

 // Detect mobile
 useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

   // Auto collapse sidebar on mobile
   useEffect(() => {
    if (isMobile) setSidebarHovered(false);
    else setSidebarHovered(true);
  }, [isMobile]);


  return (
    <>
      <Navbar />
      <div style={{ display: "flex", height: "100vh", backgroundColor: "#eef2f5" }}>
        {/* Sidebar */}
        <aside
          onMouseEnter={() => isMobile?setSidebarHovered(false) :setSidebarHovered(true)}
          onMouseLeave={() => setSidebarHovered(false)}
          style={{
            background: "linear-gradient(180deg, #ffffff, #f3f4f6)",
            borderRight: "1px solid #ddd",
            width: sidebarHovered ? "260px" : isMobile?"70px":"60px",
            display: "flex",
            flexDirection: "column",
            boxShadow: "4px 0 15px rgba(0,0,0,0.08)",
            borderRadius: "0 16px 16px 0",
            overflow: "hidden",
            transition: "width 0.3s ease"
          }}
        >
          <nav style={{ flexGrow: 1 }}>
            {locations.map((item) => (
              <div 
             
                key={item.name}
                onClick={() => setActiveLocation(item)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding:isMobile?"0.9rem 0.2rem 0.9rem 0rem": "0.9rem 1.2rem",
                  cursor: "pointer",
                  background:
                    activeLocation?.name === item.name
                      ? "linear-gradient(90deg, #d7ffd9, #b2fbb6)"
                      : "transparent",
                  color: activeLocation?.name === item.name ? "#00a844" : "#333",
                  borderLeft:
                    activeLocation?.name === item.name ? "5px solid #00a844" : "5px solid transparent",
                  transition: "all 0.25s ease",
                  fontWeight: activeLocation?.name === item.name ? "bold" : "normal",
                }}
              >
                {isMobile?
                 <span   style={{ fontSize: "0.6rem", minWidth: "24px" ,textAlign:"center"}}>{item.name} </span>
                :
                 <span   style={{ fontSize: "1.2rem", minWidth: "24px" }}>{item.icon} </span>
                }
               {isMobile?<></>:<span
                  style={{
                    marginLeft: sidebarHovered ? "1rem" : "0",
                    opacity: sidebarHovered ? 1 : 0,
                    transform: sidebarHovered ? "translateX(0)" : "translateX(-10px)",
                    whiteSpace: "nowrap",
                    transition: "opacity 0.3s ease, transform 0.3s ease, margin-left 0.3s ease",
                  }}
                >
                  {item.name}
                </span>}
                
              </div>
            ))}
          </nav>
        </aside>

        {/* Map Area */}
        <div
          style={{
            flexGrow: 1,
            position: "relative",
            backgroundImage: `url(${mapImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRadius: "16px",
            margin: "8px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            overflow: "hidden",
          }}
        >
          {locations.map((loc, idx) => (

            
            <div 
            onClick={() => setActiveLocation(loc)}
              key={idx}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: "absolute",
                top: `${loc.y}%`,
                left: `${loc.x}%`,
                transform: "translate(-50%, -100%)",
                cursor: "pointer",
                textAlign: "center"
              }}

              
            >
                
              {/* Pin */}
              <svg
                width={hovered === idx ? 34 : 28}
                height={hovered === idx ? 48 : 40}
                viewBox="0 0 24 36"
                style={{
                  transition: "all 0.2s ease",
                  filter:
                    hovered === idx
                      ? "drop-shadow(0 3px 4px rgba(0,0,0,0.3))"
                      : "drop-shadow(0 2px 3px rgba(0,0,0,0.2))",
                }}
              >
                <path
                  d="M12 0C6 0 1.5 4.5 1.5 10.5c0 7.5 10.5 18 10.5 18s10.5-10.5 10.5-18C22.5 4.5 18 0 12 0z"
                  fill="#e74c3c"
                  stroke="#b02a1a"
                  strokeWidth="1"
                />
                <text
                  x="12"
                  y="14"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fill="#fff"
                >
                  ₹
                </text>
               
              </svg>
              {isMobile?
              <img src={loc.MapImage} style={{height:"30px",width:"30px"}} alt="Gravestone" width="80" />
              :
              <img src={loc.MapImage} alt="Gravestone" width="80" />}
              {/* <img src={loc.MapImage} style={{height:"30px",width:"30px"}} alt="Gravestone" width="80" /> */}
              {/* Label */}
              <div
                style={{
                  marginTop: "4px",
                  fontSize: hovered === idx ? "0.95rem" : "0.85rem",
                  backgroundColor: "rgba(0,0,0,0.7)",
                  color: "#fff",
                  padding: "2px 6px",
                  borderRadius: "6px",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s ease",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
                }}
              >
                {loc.name}
              </div>
            </div>
          ))}

          {/* Popup Card */}
          {activeLocation && (
           
           <div
           style={{
             marginLeft: isMobile ? "5%" : "2%",
             position: "relative",
             top: "20px",
             right: "20px",
             width: "360px",
             background: "#fff",
             borderRadius: "12px",
             overflow: "hidden",
             boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
             animation: "slideIn 0.3s ease",
             zIndex: 100,
             fontFamily: "Arial, sans-serif",
           }}
         >
           {/* Image */}
           <img
             src={activeLocation.image}
             alt={activeLocation.name}
             style={{
               width: "100%",
               height: "180px",
               objectFit: "cover",
               backgroundColor: "#f9f9f9",
               borderBottom: "1px solid #ddd",
             }}
           />
     
           {/* Title & Tagline */}
           <div style={{ padding: "12px" }}>
             <h2 style={{ margin: "0 0 4px", fontSize: "1.2rem", fontWeight: "600" }}>
               {activeLocation.name}
             </h2>
             <p style={{ margin: "0", fontSize: "0.9rem", color: "#777" }}>
               {activeLocation.tagline || "Insert Tagline"}
             </p>
           </div>
     
           {/* Tabs */}
           <div
             style={{
               display: "flex",
               justifyContent: "space-around",
               borderBottom: "1px solid #ddd",
             }}
           >
             {["Overview", "Reviews", "About"].map((tab) => (
               <button
                 key={tab}
                 onClick={() => setActiveTab(tab)} // tab switching
                 style={{
                   flex: 1,
                   padding: "10px 0",
                   border: "none",
                   background: "none",
                   fontSize: "0.95rem",
                   color: activeTab === tab ? "#1976d2" : "#555",
                   fontWeight: activeTab === tab ? "600" : "500",
                   borderBottom: activeTab === tab ? "2px solid #1976d2" : "none",
                   cursor: "pointer",
                 }}
               >
                 {tab}
               </button>
             ))}
           </div>
     
  {/* Action Buttons */}
  <div
             style={{
               display: "flex",
               justifyContent: "space-around",
               padding: "12px",
               borderTop: "1px solid #eee",
             }}
           >
             <div style={{ textAlign: "center", fontSize: "0.8rem",   cursor: "pointer" }}>
               <FaDirections size={18} />
               <div>Directions</div>
             </div>
             <div style={{ textAlign: "center", fontSize: "0.8rem",   cursor: "pointer" }}>
               <FaSave size={18} />
               <div>Save</div>
             </div>
             <div onClick={handleClickOtherLocations}  style={{ textAlign: "center", fontSize: "0.8rem",  cursor: "pointer" }}>
               <FaMapMarkerAlt size={18} />
               <div>Other leak zones</div>
             </div>
             {/* <div style={{ textAlign: "center", fontSize: "0.8rem" }}>
               <FaShareAlt size={18} />
               <div>Share</div>
             </div> */}
           </div>

           {/* Tab Content */}
           <div style={{ padding: "12px" }}>
             {activeTab === "Overview" && (
               <p style={{ fontSize: "0.9rem", color: "#555" }}>
                 {activeLocation.tabs?.Overview || "No overview available."}
               </p>
             )}
             {activeTab === "Reviews" && (
               <div>
                 {activeLocation.tabs?.Reviews?.length ? (
                   activeLocation.tabs.Reviews.map((review, i) => (
                     <p key={i} style={{ margin: "4px 0", fontSize: "0.9rem", color: "#555" }}>
                       {review}
                     </p>
                   ))
                 ) : (
                   <p style={{ fontSize: "0.9rem", color: "#999" }}>No reviews available.</p>
                 )}
               </div>
             )}
             {activeTab === "About" && (
               <p style={{ fontSize: "0.9rem", color: "#555", lineHeight: "1.4" }}>
                 {activeLocation.tabs?.About || activeLocation.description}
               </p>
             )}
           </div>
     
         
     
           {/* Close Button */}
           <button
             onClick={() => setActiveLocation(null)}
             style={{
               position: "absolute",
               top: "8px",
               right: "8px",
               background: "rgba(0,0,0,0.6)",
               color: "#fff",
               border: "none",
               borderRadius: "50%",
               width: "28px",
               height: "28px",
               cursor: "pointer",
             }}
           >
             ✕
           </button>
         </div>

          )}
        </div>
      </div>
    </>
  );
}

const btnStyle = {
  flex: "1 1 auto",
  background: "#f3f4f6",
  border: "1px solid #ddd",
  padding: "6px 8px",
  borderRadius: "6px",
  fontSize: "0.8rem",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "4px"
};
