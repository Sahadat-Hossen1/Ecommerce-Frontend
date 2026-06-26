import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Product_Context } from "../ContextApi/ContextApi";

export default function Card({ product, i }) {
  const { setCounter } = useContext(Product_Context);
  const navigate = useNavigate();
  const singleProducsNavigate = () => {
    // alert()
    navigate(`/product/${product.id}`);
    setCounter(1);
  };

  return (
    <article
      key={i}
      onClick={singleProducsNavigate}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-xl focus-within:ring-2 focus-within:ring-gray-900"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
        <img
          src={product.image}
          alt={product.model}
          loading="lazy"
          className="h-full w-full object-contain p-4 transition duration-500 group-hover:scale-105 sm:p-5"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gray-700 shadow-sm">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {product.brand}
          </p>
          <h1 className="line-clamp-2 min-h-11 text-base font-semibold leading-snug text-gray-950 sm:text-lg">
            {product.model}
          </h1>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-gray-950 sm:text-xl">
            ${product.price}
          </h2>
          {/* <button  className="bg-gray-200 px-5 py-2 rounded-2xl text-lg hover:bg-gray-400"
          onClick={singleProducsNavigate}>
            Details
          </button> */}
          <button
            className="rounded-lg bg-gray-950 px-3 py-2 text-sm font-semibold text-white transition hover:bg-gray-800 sm:px-4"
            onClick={(event) => {
              event.stopPropagation();
              singleProducsNavigate();
            }}
          >
            Buy
          </button>
        </div>
      </div>
    </article>
  );
}
