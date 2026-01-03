import React from "react";

const cardStyle = {
  width: "280px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  padding: "16px",
  background: "#f3fff9",
  textAlign: "center"
};

const Oppo = () => {
  const products = [
    {
      name: "Oppo Find X7 Ultra",
      price: "₹89,999",
      img: "https://image.oppo.com/content/dam/oppo/common/mkt/v2-2/find-x7-ultra/navigation/Find-X7-Ultra-black.png"
    },
    {
      name: "Oppo Reno11 Pro",
      price: "₹39,999",
      img: "https://image.oppo.com/content/dam/oppo/in/mkt/v2-2/reno11-pro/navigation/Reno11-Pro-white.png"
    },
    {
      name: "Oppo Enco Air3 Pro",
      price: "₹4,999",
      img: "https://image.oppo.com/content/dam/oppo/in/mkt/v2-2/enco-air3-pro/navigation/Enco-Air3-Pro.png"
    }
  ];

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {products.map((p) => (
        <div key={p.name} style={cardStyle}>
          <img src={p.img} alt={p.name} style={{ width: "100%", borderRadius: "12px" }} />
          <h3>{p.name}</h3>
          <p style={{ fontWeight: "bold", color: "#0b8043" }}>{p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Oppo;