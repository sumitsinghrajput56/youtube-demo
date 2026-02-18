import React from "react";
import { HUMBERGER_MENU, MENU_LOGO, USER_LOGO } from "../utils/constants";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";

const Head = () => {
  const dispatch = useDispatch();

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  return (
    <div className="flex grid grid-flow-col shadow-lg px-2 py-2">
      <div className="flex col-span-1">
        <img
          className="h-10"
          src={HUMBERGER_MENU}
          alt="humberger-menu"
          onClick={toggleMenuHandler}
        />
        <img className="h-10" src={MENU_LOGO} alt="menu-MENU_LOGO" />
      </div>
      <div className="flex col-span-10">
        <input
          className="border border-black w-1/2 rounded-l-lg py-2"
          type="text"
          placeholder="Search Input Value"
        />
        <button
          type="button"
          className="h-11 w-[60px] border border-black rounded-r-lg bg-gray-700"
        >
          🔍
        </button>
      </div>
      <div className="col-span-1">
        <img className="h-10" src={USER_LOGO} alt="humberger-menu" />
      </div>
    </div>
  );
};

export default Head;
