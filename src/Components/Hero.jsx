import React, { useContext } from 'react';
import { HiMenu } from 'react-icons/hi';
import { Datacontext } from '../Context/Datacontext';
import Navbar from './Navbar';
// import MenuPanel from './MenuPanel';
import MenuPanel from './MenuPanel';
import SearchPanel from './SearchPanel';
import NotificationPanel from './NotificationPanel';
import WishlistPanel from './WishlistPanel';
import CartPanel from './CartPanel';
import AuthModal from './AuthModal';

function Hero() {
  const { toggle, isopen } = useContext(Datacontext);

  return (
    <div className="relative">
      <Navbar />
      <MenuPanel />
      <SearchPanel />
      <NotificationPanel />
      <WishlistPanel />
      <CartPanel />
      <AuthModal />
    </div>
  );
}

export default Hero;
