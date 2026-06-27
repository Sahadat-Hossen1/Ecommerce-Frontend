import React, { useState } from 'react'

export default function Review( {openedProduct}) {
    const [Toggle,setToggle]=useState(false)
   
  return (
<div className="border-t border-gray-200 pt-4 flex flex-col items-center justify-center gap-4 group">
          <ul className="flex flex-wrap items-center justify-center gap-3 rounded-full bg-gray-50 px-3 py-2 text-sm font-medium text-gray-600 sm:text-base">
            <li onClick={()=>setToggle(false)}
            className={`${!Toggle ? "border-b-2 border-gray-900 text-gray-900" : "border-transparent text-gray-500"} cursor-pointer pb-1 transition-colors duration-200`} >Description
             
            </li>
            <li onClick={()=>setToggle(!Toggle)} className={`${Toggle ? "border-b-2 border-gray-900 text-gray-900" : "border-transparent text-gray-500"} cursor-pointer pb-1 transition-colors duration-200`} > Reviews</li>
          </ul>
         {
          !Toggle&&  <p className='w-full rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-700 shadow-sm sm:w-[90%] lg:w-[80%]'>
            {openedProduct.description}
          </p>
         }
{
Toggle && <p className='w-full rounded-xl bg-gray-50 p-4 text-sm leading-7 text-gray-700 shadow-sm sm:w-[90%] lg:w-[80%]'><p className='text-center font-medium text-gray-900'>{openedProduct.title} </p></p>
}
        </div>  )
}
