import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FiAlignJustify,
  FiSearch,
  FiUser,
  FiShoppingCart,
} from "react-icons/fi";

import { MdClose } from "react-icons/md";
import SearchBar from "./SearchBar";
import { Product_Context } from "../../ContextApi/ContextApi";
import ShopingCartSideBar from "../../ShopingSideBar/ShopingCartSideBar";
import { use_Auth_Data_Context } from "../../ContextApi/AuthContext";
import Nav_User_Icon from "./Nav_User_Icon";

export default function Nav() {
  //user info
  const { User } = use_Auth_Data_Context();

  //for show how many items added or items length
  const { All_addToCart_p } = useContext(Product_Context);
  // console.log(All_addToCart_p);
  const items = All_addToCart_p.length;
  const [isOpen, setIsOpen] = useState(false);
  // for toggle menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  // for open search box
  const [isOpenSearch, setIsOpnSearch] = useState(false);
  const toggleSearch = () => {
    // alert()
    setIsOpnSearch(!isOpenSearch);
  };
  // for shoping cart
  const [isCart, setIsCart] = useState(false);
  const toggleCart = () => {
    setIsCart(!isCart);
  };
  // this for ul items
  const ulItems = (
    <>
      <li className="rounded-xl px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-gray-950 hover:shadow-sm">
        <NavLink to="/">home</NavLink>
      </li>
      <li className="rounded-xl px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-gray-950 hover:shadow-sm">
        <NavLink to="/about">about</NavLink>
      </li>
      <li className="rounded-xl px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-gray-950 hover:shadow-sm">
        <NavLink to="/allproduct">allproduct</NavLink>
      </li>
      <li className="rounded-xl px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-white hover:text-gray-950 hover:shadow-sm">
        <NavLink to="/contact">contact</NavLink>
      </li>
    </>
  );
  return (
    <div className="flex w-full justify-between bg-transparent">
      <nav className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-3 py-3 sm:px-4 md:px-6 lg:px-8">
        {/* this is for nav logo  */}
        <div className="flex items-center justify-center space-x-3">
          {!isOpen ? (
            <FiAlignJustify
              className="h-10 w-10 rounded-xl p-2 text-gray-700 transition hover:bg-gray-100 hover:text-gray-950 md:hidden"
              onClick={toggleMenu}
            />
          ) : (
            <li onClick={toggleMenu}>
              <MdClose className="h-10 w-10 rounded-xl p-2 text-gray-700 transition hover:bg-gray-100 hover:text-gray-950" />
            </li>
          )}

          <NavLink to="/" className="rounded-xl px-1 text-xl font-extrabold uppercase tracking-wide text-gray-950 transition hover:text-gray-700 sm:text-2xl">won shop</NavLink>
        </div>
        {/* this is for desktop menu */}
        <ul className="hidden items-center gap-1 rounded-2xl bg-gray-50/80 p-1 text-sm font-semibold uppercase tracking-wide text-gray-600 ring-1 ring-gray-100 md:flex">
          {ulItems}
        </ul>
        {/* this for mobile menu */}
        {isOpen && (
          <div className="absolute left-3 right-3 top-16 z-50 rounded-2xl border border-gray-100 bg-white/95 p-2 shadow-xl backdrop-blur md:hidden">
            <ul className="flex flex-col gap-1 text-sm font-semibold uppercase tracking-wide">
              {ulItems}
            </ul>
          </div>
        )}

        {/* this for nav icon */}

        <div className="flex items-center justify-end pr-1 sm:pr-2">
          <ul className="flex items-center gap-1 sm:gap-2">
            {/* for search icon */}
             <li onClick={toggleSearch} className="relative grid h-10 w-10 cursor-pointer place-items-center rounded-xl text-gray-700 transition hover:bg-gray-100 hover:text-gray-950">
              <FiSearch className="h-5 w-5 sm:h-6 sm:w-6" />
            </li>
             <li onClick={toggleCart} className="relative grid h-10 w-10 cursor-pointer place-items-center rounded-xl text-gray-700 transition hover:bg-gray-100 hover:text-gray-950">
              <FiShoppingCart className="inline h-5 w-5 sm:h-6 sm:w-6" />
              <span className="absolute -right-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full bg-gray-950 px-1 text-[11px] font-bold leading-none text-white ring-2 ring-white">
                {items}{" "}
              </span>
             </li>
            <li>
             <Nav_User_Icon User={User}/>
            </li>
          </ul>
        </div>
        {/* for showing searchbar in nave */}
        {isOpenSearch && (
          <div className="absolute right-3 top-1/2 z-50 w-[min(80vw,360px)] -translate-y-1/2 rounded-2xl border border-gray-100 bg-white p-1 shadow-xl transition-all duration-300 md:right-6 md:w-96">
            <SearchBar
              isOpenSearch={isOpenSearch}
              toggleSearch={toggleSearch}
            />
          </div>
        )}
        {/* for show shoping cart */}
        {isCart && (
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md sm:w-[420px] transition-all duration-300">
            <ShopingCartSideBar isCart={isCart} toggleCart={toggleCart} />
          </div>
        )}
      </nav>
    </div>
  );
}
