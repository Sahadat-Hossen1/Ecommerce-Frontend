import React, { useContext } from "react";
import { MdClose } from "react-icons/md";
import { Product_Context } from "../ContextApi/ContextApi";
import ShopingCart from "./ShopingCart";
import CheckOUt from "./CheckOUt";
export default function ShopingCartSideBar({ isCart, toggleCart }) {
  const { All_addToCart_p } = useContext(Product_Context);
  // console.log(All_addToCart_p.price);
  //total is for showing total prices
  const total = All_addToCart_p.reduce((acc, item) => {
    return acc + item.totalPrice;
  }, 0);


  return (
    <aside className="flex h-screen w-full flex-col overflow-hidden bg-white shadow-2xl ring-1 ring-gray-200">
      {/* close cart sidebar */}
      <div className="flex items-start justify-between border-b border-gray-100 px-4 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">
            Your Bag
          </p>
          <h2 className="mt-1 text-2xl font-bold text-gray-950">
            Shopping Cart
          </h2>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-950 hover:text-white"
          onClick={toggleCart}
          aria-label="Close cart"
        >
          <MdClose className="h-5 w-5" />
        </button>
      </div>
      {/* cart items length */}
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 text-sm whitespace-nowrap">
        <span className="rounded-full bg-gray-950 px-3 py-1 font-semibold uppercase text-white">
          {All_addToCart_p.length} items
        </span>
        <span className="font-semibold uppercase tracking-wide text-gray-500">view cart</span>
      </div>
      {/* show all added cart */}
      <div className="flex-1 overflow-y-auto bg-gray-50 px-3 py-4">
        {All_addToCart_p.length >= 1 ? (
          <div className="flex flex-col gap-3 rounded-md">
            {All_addToCart_p.map((item, i) => (
              <ShopingCart item={item} i={i} />
            ))}
          </div>
        ) : (
          <div className="grid h-full place-items-center px-6 text-center">
            <div>
              <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-white shadow-sm ring-1 ring-gray-100">
                <span className="text-2xl font-bold text-gray-300">0</span>
              </div>
              <h1 className="text-xl font-semibold text-gray-950">Your cart is empty</h1>
              <p className="mt-2 text-sm text-gray-500">
                Add products to your cart and they will appear here.
              </p>
            </div>
          </div>
        )}
      </div>
      
      {/* checkout button and total price */}
      <CheckOUt total={total} toggleCart={toggleCart} />
    </aside>
  );
}
