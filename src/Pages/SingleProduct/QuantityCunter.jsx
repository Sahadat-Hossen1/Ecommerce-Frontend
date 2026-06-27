import React from "react";

export default function QuantityCunter({Counter,setCounter}) {
  const increseCounter = () => {
    if(Counter == 1) return
    if(Counter >1){

        setCounter(Counter -1)
    }
    
  };
  const dicresCounter = () => {
    setCounter(Counter +1)
  };
  return (
    <div className="inline-flex items-center overflow-hidden rounded-xl border border-gray-200 bg-white text-2xl font-semibold text-gray-900 shadow-sm sm:text-3xl">
      {" "}
      <button className="px-4 py-2 transition-colors duration-200 hover:bg-gray-100 active:bg-gray-200" onClick={increseCounter}>-</button>
      <span className="min-w-12 border-x border-gray-200 px-4 py-2 text-center">{Counter} </span>
      <button className="px-4 py-2 transition-colors duration-200 hover:bg-gray-100 active:bg-gray-200" onClick={dicresCounter}>+</button>
    </div>
  );
}
