import React, { useContext } from "react";
import { Product_Context } from "../../Components/ContextApi/ContextApi";
import Card from "../../Components/Cart/Card";

export default function Product() {
  const { After_Filter_Product, Products_Data } = useContext(Product_Context);

  return (
    <>
      {After_Filter_Product.length === 0 ? (
        <div className="grid place-items-center h-screen ">
          <h1 className="text-3xl font-bold text-red-600" >Search item not founded</h1>
        </div>
      ) : (
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-3 px-3 py-4 sm:gap-4 sm:px-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {After_Filter_Product.map((product, i) => (
            <Card product={product} key={product.id} i={i} />
          ))}
        </div>
      )}
    </>
  );
}
