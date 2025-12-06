import React, { useContext } from 'react';
import { IoCloseOutline, IoSearch } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';

function SearchPanel() {
  const { issearch, toggles } = useContext(Datacontext);

  return (
    <div className='relative'>
      <div className={`bg-white shadow-lg absolute z-50  w-full transition-transform duration-500 h-auto
      ${issearch ? "translate-y-0" : "-translate-y-full"}`}>
      <div onClick={toggles}>
        <IoCloseOutline className="text-3xl right-5 mt-4 absolute cursor-pointer" />
        <div className="flex items-center gap-2 my-10 p-4 border-b text-gray-400">
          <div className="w-full pb-2">What are you searching for?</div>
          <div className="relative">
            <IoSearch className="text-xl text-black mr-15" />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default SearchPanel;
