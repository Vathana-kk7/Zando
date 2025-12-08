import React, { useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';

function CartPanel() {
  const { iscart, showcart, heart } = useContext(Datacontext);

  return (
      <div className={`fixed top-0 absolute bg-gray-400 h-[800px] p-4  w-800px z-50 transition-transform duration-500 
      ${iscart ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-5 flex justify-end border-b border-gray-200">
        
        <div onClick={showcart}>
          <IoCloseOutline className="text-3xl mt-3 left-5 top-0 absolute cursor-pointer overflow-hidden" />
        </div>
      </div>

      <div className="text-center">
        <h1 className="text-2xl font-bold mt-5">Your bag is empty</h1>
        <p className="p-7">Check out our latest arrivals stay up-to-date with latest styles</p>
        <h1 className="text-2xl font-eng">Start shopping</h1>
      </div>

      <div className="  mt-5 gap-3">
        <button className="bg-black text-white text-xl font-eng rounded mr-2 flex justify-center items p-2 w-full  mb-3">Shop Women</button>
        <button className="bg-black text-white text-xl font-eng rounded mr-2 flex justify-center items p-2 w-full  mb-3">Shop Men</button>
      </div>
    </div>
  );
}

export default CartPanel;

