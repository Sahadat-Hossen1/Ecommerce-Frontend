import React, { useContext } from "react";
import { useParams } from "react-router-dom";

import { Product_Context } from "../../Components/ContextApi/ContextApi";
import { useNavigate } from "react-router-dom";
import QuantityCunter from "./QuantityCunter";
import Review from "./Review";

export default function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    After_Filter_Product,
    Counter,
    setCounter,
    All_addToCart_p,
    setAll_addToCart_p,
  } = useContext(Product_Context);
  let openedProduct = After_Filter_Product.find(
    (product) => product.id === parseInt(id)
  );
  // console.log(openedProduct);
  let totalPrice = openedProduct?.price * Counter;
  const AddToCartFunc = (id) => {
    const newProduct = {
      id,

      model: openedProduct.model,
      price: openedProduct.price,
      image: openedProduct.image,
      quantity: Counter,
      totalPrice: totalPrice,
    };

    try {
      // debugger
      const exites = All_addToCart_p.find((item) => item.id === id);
      // debugger
      // console.log(exites)
      if (exites) {
        const updateQuantity = All_addToCart_p.map((item) =>
          item.id === id ? { ...item, quantity: Counter } : item
        );
        return setAll_addToCart_p(updateQuantity);
      } else {
        setAll_addToCart_p([...All_addToCart_p, newProduct]);
      }
    } catch (error) {
      console.log(error);
    } finally {
      navigate(-1);
    }
  };
  // console.log(All_addToCart_p);

  if (!openedProduct) {
    return <h1>Product not found </h1>;
  }
  return (
    <div className="min-h-screen w-full bg-gray-100 px-4 py-8 sm:py-10 flex justify-center">
      <div className="flex w-full max-w-6xl flex-col gap-6 rounded-2xl bg-white p-4 shadow-lg ring-1 ring-black/5 sm:p-6 lg:p-8">
        {/* img & contens */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="flex w-full items-center justify-center overflow-hidden rounded-xl bg-gray-50 shadow-sm ring-1 ring-black/5 h-[280px] sm:h-[360px] md:h-[420px] lg:h-[520px] lg:w-[48%]">
            <img
              src={openedProduct?.image}
              alt=""
              className="h-full w-full object-contain p-4 sm:p-6 transition-transform duration-300 hover:scale-[1.02]"
            />
          </div>
          {/* contents */}
          <div className="flex-1 space-y-4 lg:pt-2">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              {openedProduct.model}
            </h1>

            <p className="text-sm text-gray-500 sm:text-base">
              Brand: {" "}
              <span className="uppercase font-semibold text-gray-700">
                {openedProduct.brand}
              </span>
            </p>

            <p className="text-2xl font-semibold text-emerald-600 sm:text-3xl">
              $ {openedProduct.price}
            </p>

            <p className="text-base leading-7 text-gray-700 sm:text-lg">
              {openedProduct.title}
            </p>
            {/* cunter */}

            {/* Buy Button */}
            <div className="space-y-4 pt-2 sm:pt-4">
              {/* quantity Counter & total price */}
              <div className="flex flex-col gap-3 rounded-xl bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <QuantityCunter Counter={Counter} setCounter={setCounter} />
                <h6 className="text-lg font-semibold text-gray-900 sm:text-xl lg:text-2xl">
                  Total Price: {totalPrice} {" "}
                </h6>
              </div>
              <button
                onClick={() => AddToCartFunc(id)}
                className="w-full rounded-xl bg-green-600 px-4 py-3 text-base font-semibold uppercase text-white transition-all duration-200 hover:bg-green-700 hover:shadow-md sm:text-lg"
              >
                Add To Cart
              </button>
            </div>
          </div>
        </div>
        {/* description and reviews */}
        <Review openedProduct={openedProduct} />
      </div>
    </div>
  );
}
