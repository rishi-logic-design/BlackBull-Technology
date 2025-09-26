import React, { useState } from "react";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import "./layout.scss";
import Nav from "./Nav";

const Layout = () => {
  return (
    <div>
      {/* <Navbar /> */}
      <div className="header" data-scroll-container>
        <Nav />
      </div>
      <div className="content" data-scroll-container>
        <Outlet />
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default Layout;
