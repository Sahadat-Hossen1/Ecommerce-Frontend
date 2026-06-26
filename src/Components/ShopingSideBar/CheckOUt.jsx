import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Product_Context } from "../ContextApi/ContextApi";

export default function CheckOUt({total,toggleCart}) {
    const navigate=useNavigate()
    const {All_addToCart_p,setAll_addToCart_p}=useContext(Product_Context);
  //handle checkout for perses all product  and send info in addmine dasboard and backend
  const handleCheckOut=()=>{
    //send all added product list and data to addmine
    //ematy all_addtocart_p and befor ematy it it will show a loading in ui 
      setAll_addToCart_p([])
      //close sidebar
      toggleCart()
    //rediect to all product page 
    navigate("/allproduct")
  }
  return (
    <div className="border-t border-gray-100 bg-white p-4 shadow-[0_-12px_30px_rgba(15,23,42,0.06)]">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold uppercase tracking-wide text-gray-500">
          Total
        </span>
        <label className="text-2xl font-bold text-gray-950">
          ${total}
        </label>
      </div>
      <button
        onClick={handleCheckOut}
        className="w-full rounded-xl bg-gray-950 py-3 text-base font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-gray-800 hover:shadow-lg"
      >
        checkout
      </button>
    </div>
  );
}
