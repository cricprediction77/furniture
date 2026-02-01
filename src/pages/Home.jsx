import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import { ShoppingBag, ScanEye, ArrowRight } from "lucide-react";

export default function Home() {
  const categories = [
    {
      name: "Sofas",
      img: "https://dko97fmntp7zh.cloudfront.net/dd3cfae3-68e7-49ed-841c-afa7f45f117e_Houston-Royal-Luxury-Style-Hand-Carved-Sofa-Set.jpg",
    },
    {
      name: "Chairs",
      img: "https://dko97fmntp7zh.cloudfront.net/20984ce4-170b-44d5-8963-64e507db4e7b_Rest-Assured-EK-Designs-Residential-Furniture-That-Turns-Houses-into-Homes-scaled.webp",
    },
    {
      name: "Beds",
      img: "https://dko97fmntp7zh.cloudfront.net/809831f0-7a02-4c13-8a10-b0f0d08c3b05_1_cpiKCitsar96AgBR2bFLtA.jpg",
    },
    {
      name: "Dining",
      img: "https://dko97fmntp7zh.cloudfront.net/696168c8-6556-4d11-9361-9ed337cfabc3_71C0d18SZGL._AC_UF894,1000_QL80_.jpg",
    },
     {
      name: "Lighting",
      img: "https://image.made-in-china.com/155f0j00jKUWfPGCsRoY/Ceiling-Mounted-Hanging-Luxury-Crystal-Chandelier-Pendant-Lamp.webp",
    },
     {
      name: "Decor",
      img: "https://nestasia.in/cdn/shop/files/cover_e3f3369e-4065-45ac-96a2-5f8ea4a2048d.jpg?v=1760451072&width=533",
    },
     {
      name: "Office",
      img: "https://image.made-in-china.com/155f0j00niFYAKuCpykV/Customized-Office-Table-Executive-Desk-PU-Top-Office-Furniture-A-072-.webp",
    },
     {
      name: "Storage",
      img: "https://jlhomedecorin.com/cdn/shop/files/SKU-02_960x_crop_center_5997e772-f282-468d-98bc-9258250850b4.jpg?v=1728303615&width=832",
    },
  ];
  const [showAll, setShowAll] = useState(false);

const visibleCategories = showAll ? categories : categories.slice(0, 4);


  return (
    <div className="home-container">
      {/* --- HERO SECTION USING FLEX --- */}
      <section className="hero flex-container">
        <div className="hero-content">
          <span className="badge">Spring 2026 Collection</span>
          <h1 className="hero-title">
            Discover Your <br />
            <span className="italic-text">Perfect</span> Furniture
          </h1>
          <p className="hero-description">
            Stylish & Comfortable Designs for Indian Homes. <br />
            Experience the blend of sculptural minimalism and organic comfort.
          </p>

         
        </div>

        <div className="hero-image-wrapper">
          <img
            src="https://dko97fmntp7zh.cloudfront.net/dd3cfae3-68e7-49ed-841c-afa7f45f117e_Houston-Royal-Luxury-Style-Hand-Carved-Sofa-Set.jpg"
            alt="Modern Sofa"
            className="main-hero-img"
          />
          <div className="floating-card">
            <p className="card-label">Featured Piece</p>
            <h4>Cloud Modular Sofa</h4>
            <span className="price">₹89,999</span>
          </div>
        </div>
      </section>

      {/* --- CATEGORIES SECTION --- */}
      <section className="categories">
        <div className="section-header flex-between">
          <h2 className="section-title">Popular Categories</h2>
         <button
  className="view-all-btn"
  onClick={() => setShowAll(!showAll)}
>
  {showAll ? "Hide" : "View All"}
  <ArrowRight size={18} className="arrow-icon" />
</button>


        </div>

        <div className="grid-flexible">
{visibleCategories.map((cat, index) => (
            <Link
              to={`/category/${cat.name.toLowerCase()}`}
              key={index}
              className="category-card"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className="card-image-box">
                <img src={cat.img} alt={cat.name} />
              </div>
              <h3 className="card-title">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
