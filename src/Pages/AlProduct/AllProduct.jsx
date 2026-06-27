import React, { useState } from "react";
import Filter from "../../Components/Product_Filter/Filter";
import Product from "./Product";
import { MdFilterList } from "react-icons/md";
import "./Style.css";

export default function AllProduct() {
  const [isOpen, setisOpen] = useState(false);
  const handle_filter_togol = () => {
    setisOpen(!isOpen);
    
  };
  return (
    <div className="flex flex-col ">
      <div className="flex-1">
        <div className="w-full  bg-white shadow-2xl pl-2 mb-4">
          <button
            className="bg-gray-200 px-3 py-2 rounded-xl flex space-x-0.5 hover:scale-x-105 "
            onClick={handle_filter_togol}
          >
            {" "}
            <span>Filter</span>
            <MdFilterList className="w-6 h-6" />{" "}
          </button>
        </div>
        
        {isOpen && (
          <div
            className={`fixed inset-y-0 left-0 z-[80] h-screen w-[min(88vw,320px)] overflow-y-auto bg-white shadow-2xl ring-1 ring-gray-200 
                transform transition-all duration-300 ease-in-out
              `}
          >
            <Filter handle_filter_togol={handle_filter_togol} />
          </div>
        )}

      </div>
      <Product />
    </div>
  );
}
