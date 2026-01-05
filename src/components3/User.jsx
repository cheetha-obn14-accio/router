import React, { use, useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import { useNavigate } from "react-router-dom";

const userArr = [
  {
    id: 1,
    name: "Amit Sharma",
    age: 28,
    city: "Delhi",
    country: "India",
    description: "Frontend developer who loves building clean UI with React.",
  },
  {
    id: 2,
    name: "Priya Verma",
    age: 26,
    city: "Jaipur",
    country: "India",
    description: "Digital marketer focused on SEO and brand storytelling.",
  },
  {
    id: 3,
    name: "Rohan Mehta",
    age: 32,
    city: "Mumbai",
    country: "India",
    description: "Startup founder working on fintech products.",
  },
  {
    id: 4,
    name: "Sneha Iyer",
    age: 29,
    city: "Chennai",
    country: "India",
    description: "UX designer passionate about accessible design.",
  },
  {
    id: 5,
    name: "Kunal Gupta",
    age: 35,
    city: "Bengaluru",
    country: "India",
    description: "Backend engineer building scalable Node.js systems.",
  },
  {
    id: 6,
    name: "Neha Singh",
    age: 24,
    city: "Lucknow",
    country: "India",
    description: "Computer science student exploring AI and ML.",
  },
  {
    id: 7,
    name: "Arjun Patel",
    age: 31,
    city: "Ahmedabad",
    country: "India",
    description: "Operations manager optimizing business workflows.",
  },
  {
    id: 8,
    name: "Pooja Nair",
    age: 27,
    city: "Kochi",
    country: "India",
    description: "Content writer crafting stories for tech brands.",
  },
  {
    id: 9,
    name: "Vikas Malhotra",
    age: 38,
    city: "Gurgaon",
    country: "India",
    description: "Product manager leading cross-functional teams.",
  },
  {
    id: 10,
    name: "Anjali Rao",
    age: 34,
    city: "Hyderabad",
    country: "India",
    description: "Data analyst turning messy numbers into business insights.",
  },
];

const User = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const { id } = useParams(); // {id: }
  console.log(id)

  const navigate = useNavigate()

  useEffect(() => {
    setCurrentUser(userArr.find((item) => item.id == id));
  }, [id]);

  return (
    <div>
      {currentUser ? (
        <div className="user-card">
          <div className="avatar">{currentUser.name[0].toUpperCase()}</div>
          <h1>{currentUser.name}</h1>
          <p className="tagline">{currentUser.description}</p>

          <div className="info">
            <p>
              <span>Age:</span> {currentUser.age}
            </p>
            <p>
              <span>City:</span> {currentUser.city}
            </p>
            <p>
              <span>Country:</span> {currentUser.country}
            </p>
          </div>
        </div>
      ) : (
        <h1> No Such user Found</h1>
      )}

      <button onClick={()=> navigate("/user/3")}> Go to Profile 3</button>
    </div>
  );
};

export default User;
