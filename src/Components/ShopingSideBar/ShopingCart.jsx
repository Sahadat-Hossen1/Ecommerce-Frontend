import React, { useContext } from "react";
import { MdClose } from "react-icons/md";
import { Product_Context } from "../ContextApi/ContextApi";

export default function ShopingCart({ item, i }) {
  const { All_addToCart_p, setAll_addToCart_p } = useContext(Product_Context);
  //for remove items from shopingCartSideBar
  // console.log(All_addToCart_p)
  const handleRemoveCart = (id) => {
    const removeItem=All_addToCart_p.filter((item)=>item.id !== id);
    setAll_addToCart_p(removeItem)
    // console.log(removeItem);
    
  };
  return (
    <article
      key={i}
      className="relative flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition hover:border-gray-200 hover:shadow-md"
    >
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50">
        <img
          src={item.image}
          alt={item.model}
          className="h-full w-full object-contain p-2"
        />
      </div>

      <div className="min-w-0 flex-1 pr-8 text-left">
        <h2 className="line-clamp-2 text-sm font-semibold leading-snug text-gray-950">
          {item.model}
        </h2>
        <div className="mt-3 space-y-1 text-sm text-gray-500">
          <p>
            Qty: <span className="font-semibold text-gray-800">{item?.quantity}</span>
          </p>
          <p>
            Unit: <span className="font-semibold text-gray-800">${item.price}</span>
          </p>
          <p className="pt-1 text-base font-bold text-gray-950">
            ${item.totalPrice}
          </p>
        </div>
      </div>

      <button
        onClick={() => handleRemoveCart(item.id)}
        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full text-gray-400 transition hover:bg-red-50 hover:text-red-600"
        aria-label="Remove item"
      >
        <MdClose className="h-5 w-5" />
      </button>
    </article>
  );
}
