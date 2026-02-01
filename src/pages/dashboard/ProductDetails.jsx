import React from "react";
import { useParams } from "react-router-dom";
import "./ProductDetails.css";
import { ScanEye, CalendarCheck } from "lucide-react";

export default function ProductDetails() {
  const { id } = useParams();

  return (
    <div className="details-page">
      <div className="details-grid">
        <img
          src="https://dko97fmntp7zh.cloudfront.net/dd3cfae3-68e7-49ed-841c-afa7f45f117e_Houston-Royal-Luxury-Style-Hand-Carved-Sofa-Set.jpg"
          alt="Product"
        />

        <div className="details-content">
          <h1>Cloud Modular Sofa</h1>
          <p className="price">₹89,999</p>
          <p className="description">
            Experience unmatched comfort with our Cloud Modular Sofa designed
            for modern Indian living spaces. Premium foam, breathable fabric,
            and timeless elegance.
          </p>

          <div className="details-actions">
            <button className="btn-primary">
              <CalendarCheck size={18} /> Book Appointment
            </button>
            <button className="btn-secondary">
              <ScanEye size={18} /> View in AR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
