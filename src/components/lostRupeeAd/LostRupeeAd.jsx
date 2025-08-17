import React from "react";
import Navbar from "../Navbar/Navbar";
// import lostRupee from "../assets/lost-rupee.png";
import lostRupee from "../../assets/lost-rupee.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";


export default function LostRupeeAd() {


    
    const navigate = useNavigate();
    function handleClick() {
        navigate("/options"); // route to /about
      }

  return (
    <>
    {/* <img src={lostRupee} alt="The Lost Rupee" /> */}
      <Navbar />
      <section
        style={{
          backgroundColor: "#0a043c", // MintWit dark navy
          color: "#ffffff",
          padding: "4rem 2rem",
          textAlign: "center",
        }}
      >
        {/* Lost Rupee Image */}
        <img
          src={lostRupee} // place your uploaded image in public folder
          alt="The Lost Rupee"
          style={{
            maxWidth: "100%",
            height: "auto",
            marginBottom: "2rem",
            borderRadius: "8px",
          }}
        />

        {/* Title */}
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            marginBottom: "1rem",
          }}
        >
          💸 Lost Rupee Campaign
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "1.2rem",
            maxWidth: "700px",
            margin: "0 auto 2rem",
            lineHeight: "1.6",
            color: "#d1d1d1",
          }}
        >
          Every rupee matters. Don’t let your money slip away — discover how our smart
          investment plans can help you find and grow your “lost rupees”.
        </p>

        {/* Call to Action */}
        <button onClick={handleClick}
          style={{
            backgroundColor: "#2b1a63", // Accent purple/navy
            color: "#ffffff",
            padding: "0.8rem 1.8rem",
            fontSize: "1.1rem",
            border: "none",
            borderRadius: "50px",
            cursor: "pointer",
            fontWeight: "500",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#00c853")} // MintWit green hover
          onMouseOut={(e) => (e.target.style.backgroundColor = "#2b1a63")}
        >
          Find My Rupees
        </button>
      </section>
    </>
  );
}
