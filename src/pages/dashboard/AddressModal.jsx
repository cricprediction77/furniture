import React, { useState } from 'react';
import './AddressModal.css';
import { useNavigate } from 'react-router-dom';

const AddressModal = ({ isOpen, onClose, product }) => {
    const navigate = useNavigate();

  const [addressType, setAddressType] = useState('Home');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    streetArea: '',
    houseAddress: '',
    pincode: '',
    city: '',
    state: ''
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isFormValid = Object.values(formData).every(
    (value) => value.trim() !== ''
  );

  const handleSubmit = (e) => {
  e.preventDefault();
  if (!isFormValid) return;

  const addressData = { ...formData, addressType };

  navigate("/checkout", {
    state: {
      product,
      address: addressData
    }
  });
};


  return (
    <div className="modal-overlay">
      <div className="address-modal">
        <h2 className="modal-title">ADD ADDRESS</h2>
        <p className="modal-subtitle">Tell us where to deliver your order</p>

        <form className="address-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <div className="phone-input">
              <span className="flag">🇮🇳</span>
              <span className="code">+91</span>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <input
              type="text"
              name="streetArea"
              placeholder="Street/Area"
              value={formData.streetArea}
              onChange={handleChange}
              required
            />
            <div className="icon-input">
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <input
              type="text"
              name="houseAddress"
              placeholder="Street Address (House No., Building Name)"
              value={formData.houseAddress}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div className="address-type-section">
            <label>Address Type</label>
            <div className="type-options">
              <button
                type="button"
                className={`type-btn ${addressType === 'Home' ? 'active' : ''}`}
                onClick={() => setAddressType('Home')}
              >
                🏠 Home
              </button>
              <button
                type="button"
                className={`type-btn ${addressType === 'Work' ? 'active' : ''}`}
                onClick={() => setAddressType('Work')}
              >
                Work
              </button>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              CANCEL
            </button>
            <button
              type="submit"
              className="btn-save"
              disabled={!isFormValid}
            >
              PAY NOW
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressModal;
