import React from "react";

const cardStyle = {
  width: "280px",
  borderRadius: "16px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  padding: "16px",
  background: "#fff",
  textAlign: "center"
};

const Apple = () => {
  const products = [
    {
      name: "iPhone 15 Pro",
      price: "₹1,34,900",
      img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-1-202309"
    },
    {
      name: "MacBook Air M2",
      price: "₹1,14,900",
      img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-m2-midnight-gallery1-20220606"
    },
    {
      name: "Apple Watch Series 9",
      price: "₹41,900",
      img: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-s9-aluminum-midnight-cell-202309"
    }
  ];

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {products.map((p) => (
        <div key={p.name} style={cardStyle}>
          <img src={p.img} alt={p.name} style={{ width: "100%", borderRadius: "12px" }} />
          <h3>{p.name}</h3>
          <p style={{ fontWeight: "bold", color: "#555" }}>{p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default Apple;