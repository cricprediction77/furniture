import Button from "../components/ui/Button";

import "./ProductDetails.css"; // See CSS below
import { useParams, useLocation } from "react-router-dom";
import React, { useState, useRef, useEffect } from "react";
import { useCart } from "../context/CartContext";
import AddressModal from "./dashboard/AddressModal";


// You should move your 'data' object to a separate file so both components can access it
const sofaData = [
  {
    id: 1,
    name: "Cloud Comfort Sofa",
    price: 89999,
    rating: 5,
    reviews: 24,
    mainImg:
      "https://dko97fmntp7zh.cloudfront.net/dd3cfae3-68e7-49ed-841c-afa7f45f117e_Houston-Royal-Luxury-Style-Hand-Carved-Sofa-Set.jpg",
    thumbnails: [
      "https://dko97fmntp7zh.cloudfront.net/dd3cfae3-68e7-49ed-841c-afa7f45f117e_Houston-Royal-Luxury-Style-Hand-Carved-Sofa-Set.jpg", // Front
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=600", // Side
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?q=80&w=600", // Back
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600", // Close-up
    ],
    desc: "Experience unparalleled relaxation. Like sitting on a cloud.",
  },
  // Add other sofas here...
];

export default function ProductDetail() {
  const { addToCart } = useCart(); // ✅ ADD HERE

  const [showCamera, setShowCamera] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  const videoRef = useRef(null);
  const startCamera = () => setShowCamera(true);

  // 👉 CLOSE CAMERA (PUT IT HERE)
  const stopCamera = () => setShowCamera(false);

  // 👇 This effect handles starting/stopping camera safely
  useEffect(() => {
    if (!showCamera) return;

    let stream;

    const enableCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
      }
    };

    enableCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [showCamera]);

  const { id } = useParams();
  const location = useLocation(); // 👈 WRITE THIS HERE

  // Get product from Category page
  const rawProduct =
    location.state?.product || sofaData.find((p) => p.id === parseInt(id));

  if (!rawProduct) return <div>Product not found</div>;
  const product = {
    ...rawProduct,
    mainImg: rawProduct.mainImg || rawProduct.img, // fallback
    thumbnails: rawProduct.thumbnails || [
      rawProduct.img,
      rawProduct.img,
      rawProduct.img,
    ],
  };

  return (
    <div className="pdp-container">
      {/* Left: Image Gallery Section */}
      <div className="pdp-gallery">
        <div className="main-image-container">
          <img src={product.mainImg} alt={product.name} className="main-img" />
          {/* Hotspots matching your UI image */}
        </div>

        <div className="thumbnail-row">
          {product.thumbnails.map((t, i) => (
            <img key={i} src={t} alt="thumbnail" className="thumb" />
          ))}
        <button className="btn-ar-room" onClick={startCamera}>
  <span className="ar-icon">📦</span>
  View in AR
</button>


        </div>
      </div>

      {/* Right: Product Info Section */}
      <div className="pdp-info">
        <h1>{product.name.toUpperCase()}</h1>
        <div className="rating">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={i < product.rating ? "star filled" : "star empty"}
            >
              ★
            </span>
          ))}
        </div>

        <p className="pdp-desc">{product.desc}</p>

        <div className="customization">
          <h4>Customization</h4>
          <p className="pdp-price">₹{product.price.toLocaleString()}</p>
          <div className="swatches">
            <div className="swatch cream"></div>
            <div className="swatch grey"></div>
            <div className="swatch green"></div>
          </div>
        </div>

        <div className="product-specs">
          <h4>Product Specs</h4>
          <details>
            <summary>Dimensions</summary>
            <p>W: 242mm, H: 85mm...</p>
          </details>
          <details>
            <summary>Materials & Care</summary>
            <p>High-density foam, Feather-black fill...</p>
          </details>
        </div>

        <div className="pdp-actions">
          <button className="btn-add-cart" onClick={() => addToCart(product)}>
            ADD TO CART
          </button>

<button
  className="btn-buy-now"
  onClick={() => {
    addToCart(product);        // optional: ensure item in cart
    setShowAddressModal(true); // open modal
  }}
>
  BUY NOW
</button>
  <AddressModal
    isOpen={showAddressModal}
    onClose={() => setShowAddressModal(false)}
    product={product}
  />
        </div>
      </div>
      {showCamera && (
        <div className="camera-modal">
          <div className="camera-box">
            <div className="camera-frame">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="camera-video"
              />

              <img
                src={product.mainImg}
                alt="AR Sofa Preview"
                className="ar-overlay-img"
              />
            </div>

            <button className="close-camera" onClick={stopCamera}>
              Close
            </button>
          </div>
        </div>
      )}


    </div>
  );
}
