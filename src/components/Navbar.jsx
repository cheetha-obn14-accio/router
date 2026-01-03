import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <NavLink to="/home"> Home </NavLink>
      <NavLink to="/blog"> Blog </NavLink>

      <NavLink to="/contact"> Contact </NavLink>

      <NavLink to="/about"> About </NavLink>
    </div>
  );
};

export default Navbar;

//  <a href="/home"> Home</a>
//       <a href="/blog"> Blog</a>
//       <a href="/contact"> Contact</a>
//       <a href="/about"> About</a>

//  <Link to="/home"> Home </Link>
//           <Link to="/blog"> Blog </Link>

//       <Link to="/contact"> Contact </Link>

//       <Link to="/about"> About </Link>
