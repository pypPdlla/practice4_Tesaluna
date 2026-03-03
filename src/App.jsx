import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';
import './App.css';


const Layout = () => (
  <div className="main-container">
    <div className="app-card">
      <nav className="navy-nav">
        <Link to="/">Home</Link>
        <Link to="/price-checker">Price Checker</Link>
      </nav>
      <div className="content-area">
        <Outlet />
      </div>
    </div>
  </div>
);

const HomePage = () => {
  useEffect(() => {
    document.title = 'Home'; // Requirement: Set title
  }, []);

  return (
    <div className="fade-in">
      <h1 className="navy-title">React Concepts</h1>
      <div className="concept-section">
        <h3>Conditional Rendering</h3>
        <p>Rendering UI elements based on specific logic or state (e.g., hiding/showing the bill).</p>
      </div>
      <div className="concept-section">
        <h3>UseEffects</h3>
        <p>A hook for side effects, like updating the browser tab title when a page loads.</p>
      </div>
      <div className="concept-section">
        <h3>Routing Components</h3>
        <p><strong>BrowserRouter:</strong> Parent wrapper for routing.</p>
        <p><strong>Routes/Route:</strong> Defines which component matches which URL.</p>
        <p><strong>Link/Outlet:</strong> Navigates and displays nested child components.</p>
      </div>
    </div>
  );
};


const ProductDetails = ({ onCalculate, onReset }) => {
  const [name, setName] = useState('');
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);

  const handleReset = () => {
    setName('');
    setQty(0);
    setPrice(0);
    onReset();
  };

  return (
    <div className="input-container">
      <div className="field">
        <label>Product Name</label>
        <input type="text" placeholder="Enter item name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label>Quantity</label>
        <input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
      </div>
      <div className="field">
        <label>Unit Price</label>
        <input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
      </div>
      <div className="button-group">
        <button className="btn-calc" onClick={() => onCalculate({ name, qty, price })}>Calculate</button>
        <button className="btn-reset" onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
};


const BillingDetails = ({ data }) => {
  const total = data.qty * data.price;
  return (
    <div className="billing-details fade-in">
      <h3>Billing Summary</h3>
      <div className="bill-row"><span>Item:</span> <strong>{data.name}</strong></div>
      <div className="bill-row"><span>Quantity:</span> <strong>{data.qty}</strong></div>
      <div className="bill-row"><span>Unit Price:</span> <strong>${data.price.toFixed(2)}</strong></div>
      <div className="bill-total">Total: ${total.toFixed(2)}</div>
    </div>
  );
};


const PriceChecker = () => {
  const [billData, setBillData] = useState(null);

  useEffect(() => {
    document.title = 'Price Checker'; // Requirement: Set title
  }, []);

  return (
    <div className="fade-in">
      <h1 className="navy-title">Price Checker</h1>
      <ProductDetails 
        onCalculate={(data) => setBillData(data)} 
        onReset={() => setBillData(null)} 
      />
      {/* Requirement: Conditional Rendering */}
      {billData && <BillingDetails data={billData} />}
    </div>
  );
};


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
