import React, { useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';

function MenuPanel() {
  const { isopen, toggle } = useContext(Datacontext);

  return (
    <div className={`bg-gray-100 shadow-lg w-full h-[550px] absolute z-50 top-0 transition-all duration-500 ${isopen ? "right-0" : "right-full"}`}>
      <div onClick={toggle} className="w-9 h-10 mt-3 ml-3 flex justify-center items-center rounded-full hover:bg-gray-200">
        <IoCloseOutline className="text-4xl text-gray-600" />
      </div>
    </div>
  );
}

export default MenuPanel;
