import React from "react";
import { Link, Outlet } from "react-router-dom";

const NavLayout = () => {
  return (
    <>
      <div className="navbar">
        <Link to="/city-form"
        className="navlink"
        >
          
          <p>City Form</p>
        </Link>

        <Link to="/city-list"
        className="navlink">
          
          <p>City List</p>
        </Link>

        <Link to="/weather"
        className="navlink">
          
          <p>City Weather</p>
        </Link>
      </div>
      <div>
        <Outlet />
      </div>
    </>
  );
};

export default NavLayout;
