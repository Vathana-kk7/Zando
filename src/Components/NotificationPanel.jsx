import React, { useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { PiBellSimpleRinging } from 'react-icons/pi';
import { Datacontext } from '../Context/Datacontext';

function NotificationPanel() {
  const { isring, change } = useContext(Datacontext);

  return (
    <div className={`-mt-26 fixed top-0 w-full h-screen bg-white z-50 overflow-y-auto transition-all duration-500
      ${isring ? "right-0" : "-right-full"}`}>
      <div className="relative bg-gray-100">
        <div className="p-4 fixed z-50 w-full shadow-lg font-bold text-gray-900 bg-white flex justify-between">
          <div className='flex justify-center items-center text-xl'>Notification</div>
          <IoCloseOutline className="text-3xl mt-3 cursor-pointer flex justify-center items-center" onClick={change} />
        </div>

        <div className="mt-25 p-4 flex gap-2">
          <PiBellSimpleRinging className="text-2xl mt-1 text-gray-800" />
          <div className="text-2xl font-bold">👋 Welcome to Zando!</div>
        </div>
        <div className="p-4">
          <img src="/zan1.png" alt="" />
          <p className="text-gray-800 text-sm">
            Register your account and get an instant $5 Off Voucher. Contact our customer service for more info. Happy Shopping!
          </p>
          <button className="flex justify-center items-center text-white bg-black p-2.5 mt-3 rounded w-full font-bold">
            Register Now
          </button>
          <div className="border-b mt-3 border-gray-300"></div>
        </div>
      </div>
    </div>
  );
}

export default NotificationPanel;
