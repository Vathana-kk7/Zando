import React, { useState, useContext } from 'react';
import { IoCloseOutline } from 'react-icons/io5';
import { Datacontext } from '../Context/Datacontext';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Checkbox } from '@mui/material';
function AuthModal() {
  const { isAuth, toggleAuth } = useContext(Datacontext);
  const { login, togglelogin } = useContext(Datacontext);

  const [tab, setTab] = useState("login");

  return (
    <div className={`fixed top-0 left-0 w-full bg-amber-400 h-screen bg-opacity-40
      flex justify-center items-center z-50 transition-all duration-500
      ${isAuth ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="bg-white w-80 h-[670px]  rounded-lg shadow-lg relative">
            <IoCloseOutline onClick={toggleAuth} className="text-3xl absolute right-3 top-3 cursor-pointer" />
            <h1>Me</h1>
        <div className={`bg-gray-200 shadow-lg  h-[550px]  mt-10 p-5 z-50 ${login? "opacity-0 pointer-events-none" :"opacity-100 pointer-events-auto"} `}>
              <IoCloseOutline onClick={togglelogin} className="text-balck text-3xl right- cursor-pointer" />
          <div className="flex  border-b pb-2 mb-4">
            <button onClick={() => setTab("login")} className={`${tab === "login" ? "font-bold text-black " : "text-gray-500 mr-5"}`}>Login</button>
            <button onClick={() => setTab("register")} className={`${tab === "register" ? "font-bold text-black" : "text-gray-500 ml-5"}`}>Register</button>
          </div>

          {tab === "login" && (
            <div>
              <label htmlFor="" className='text-sm'>Mobal number</label>
              <input type="" placeholder="Enter phone number" className="border p-1 w-full rounded mb-3" />
              <label htmlFor="" className='text-sm'>Password</label>
              <input type="password" placeholder="Enter password" className="border p-1 w-full rounded mb-7" />
              <button className="bg-black text-white w-full p-2 rounded font-roboto text-xl mb-3">Login</button>
              <button >
                  <a href="" className='ms-15 font-roboto text-black ' >Forgot your password?</a>
                  <h5 className='ms-15'>OR</h5>
              </button>
              <button className='flex border p-1 w-full rounded shadow-lg mb-3 font-roboto' type='button'>
                <img src="/ggg.png"className='w-[15px] h-[15px] mt-1 ms-2' alt="" />
                <h5 className='ms-10'>Continue with Google</h5>
              </button>
              <button className='flex border p-1 w-full rounded shadow-lg mb-3' type='button'>
                <img src="/fff.png"className='w-[25px] h-[18px] mt-1 ms-2' alt="" />
                <h5 className='ms-10 font-roboto'>Continue with Facebook</h5>
              </button>
              <h5 class="text-sm">
                <a href="#" class=" hover:underline ms-18 font-roboto" onClick={() => setTab("register")} className={`${tab === "register" ? "font-bold text-black" : "text-gray-500 ml-5"}`}>
                  New to Zando ? Register
                </a>
              </h5>
            </div>
          )}

          {tab === "register" && (
            <div>
              <form action="" method=''>
                <div className='flex gap-3 mb-3'>
                  <label className='font-roboto'>Gender(Required)</label>
                  <div>
                    <input type="radio" />
                    <label htmlFor="" className='ms-2 font-roboto'>Male</label>
                  </div>
                  <div>
                    <input type="radio" />
                    <label htmlFor="" className='ms-2 mb-3 font-roboto'>Femal</label>
                  </div>
              </div>
              <div className='flex gap-2 mb-2'>
                  <div>
                      <label htmlFor="" className='text-gray-400 font-roboto'>First name</label>
                      <input type="text" className='w-full py-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 transition  focus:ring-blue-500'  placeholder=' Enter first name' />
                  </div>
                  <div>
                      <label htmlFor="" className='text-gray-400 font-roboto'>First name</label>
                      <input type="text" className='w-full py-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 transition  focus:ring-blue-500'  placeholder=' Enter first name' />
                  </div>
              </div>
              <div className='mb-7'>
                  <div>
                      <label htmlFor="" className='text-gray-400 font-roboto'>Mobile number</label>
                      <input type="text" className='w-full py-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 transition  focus:ring-blue-500'  placeholder=' Enter phone number' />
                  </div>
                  <div>
                      <label htmlFor="" className='text-gray-400 font-roboto'>Email</label>
                      <input type="text" className='w-full py-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 transition  focus:ring-blue-500'  placeholder=' Enter Email' />
                  </div>
              </div>
              <div className='flex gap-2 mb-2'>
                  <div class="w-1/2">
                      <select name="" id="" class="w-full py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
                          <option value="">Cambodia</option>
                          <option value="cambodia">Cambodia</option>
                          <option value="vietnam">Vietnam</option>
                          <option value="thailand">American</option>
                      </select>
                  </div>
                  <div>
                      <select name="" id="" className='w-full py-2 px-2 border border-gray-300  focus:outline-none rounded-md focus:ring-2 focus:ring-blue-500 transition'>
                        <option value="">City/province</option>
                        <option value="Banteay Meanchey">Banteay Meanchey</option>
                        <option value="Battambang">Battambang</option>
                        <option value="Kampong Cham">Kampong Cham</option>
                        <option value="Kampong Cham">Kampong Cham</option>
                        <option value="Kampong Chhnang">Kampong Chhnang</option>
                        <option value="Kampong Thom">Kampong Thom</option>
                        <option value="Kandal">Kandal</option>
                        <option value="Preah Vihear">Preah Vihear</option>

                      </select>
                  </div>
              </div>
                <div className='bg-blue-200 w-full p-3 mt-11 rounded relative flex justify-between border border-b-gray-300'>
                    <FormControlLabel
                        className='cursor-pointe'
                        control={<Checkbox/>}
                        label="I'm not a tobot"
                    />
                    <div >
                      <img src="./re.png" className='w-[60px] absolute right-2' alt="" />
                    </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthModal;
