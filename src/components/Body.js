import React from "react";
import Sidebar from "./Sidebar";
import { useSelector } from "react-redux";
import { Outlet } from "react-router-dom";

const Body = () => {
  const SidebarToggle = useSelector((store) => store.app.isMenuOpen);
  return (
    <div className="grid grid-flow-col">
      {SidebarToggle && <Sidebar />}
      {/* <MainConatiner />
      <Watchpage /> */}
      <Outlet />
    </div>
  );
};

export default Body;
