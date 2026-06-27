import React, { useState } from "react";
import { MdClose, MdFilterList } from "react-icons/md";
import Filter_by_category from "./Filter_by_category";
import Filter_by_Brand from "./Filter_by_Brand";
import Filter_by_color from "./Filter_by_color";
import Filter_by_Price from "./Filter_by_Price";

export default function Filter({ handle_filter_togol }) {
  
  return (
     <div
      className="h-full w-full overflow-y-auto px-4 py-4"
     > 
      <div className="flex justify-end">
        <MdClose className="h-9 w-9 rounded-xl p-2 text-gray-700 transition hover:bg-gray-100 hover:text-gray-950" onClick={handle_filter_togol} />
      </div>
      <div className="">
        <Filter_by_Price/>
        <Filter_by_category />
        <Filter_by_Brand/>
        <Filter_by_color/>
      </div>
    </div>
  );
}
