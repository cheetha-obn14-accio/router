import React from "react";

const cardStyle = {
  width: "280px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  padding: "16px",
  background: "#f9fbff",
  textAlign: "center"
};

const Samsung = () => {
  const products = [
    {
      name: "Galaxy S24 Ultra",
      price: "₹1,29,999",
      img: "https://images.samsung.com/is/image/samsung/p6pim/in/2401/gallery/in-galaxy-s24-ultra-sm-s928bzta-539364965"
    },
    {
      name: "Galaxy Z Fold5",
      price: "₹1,64,999",
      img: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-f946bzkeinu/gallery/in-galaxy-z-fold5-f946-sm-f946bzkeinu-537319173"
    },
    {
      name: "Galaxy Watch 6",
      price: "₹36,999",
      img: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-r940nzaainu/gallery/in-galaxy-watch6-44mm-sm-r940-sm-r940nzaainu-537179262"
    }
  ];

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {products.map((p) => (
        <div key={p.name} style={cardStyle}>
          <img src={p.img} alt={p.name} style={{ width: "100%", borderRadius: "12px" }} />
          <h3>{p.name}</h3>
          <p style={{ fontWeight: "bold", color: "#1a237e" }}>{p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Samsung;