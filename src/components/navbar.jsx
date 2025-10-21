import logo from '../assets/logo.png';
import {Menu, X} from 'lucide-react';
import React from 'react';
import { useState } from 'react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    const toggleMobileDrawer = () => {
        setMobileDrawerOpen(!mobileDrawerOpen);
    };
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b-neutral-700/80">
        <div className="container px-4 mx auto relative text-sm">
            <div className="flex justify-between items-center">
                <div className="flex items-center shrink-0">
                    <img className='h-10 w-10 mr-2' src="./assets/logo.png" alt="logo" srcset="" />
                    <span className='text-xl tracking-tight text-white'>My Portfolio</span>
                </div>
                <ul className='hidden lg:flex ml-14 space-x-12'>
                    {navItems.map((item, index) => (
                        <li key={index}>
                            <a href={item.href}>
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="hidden lg:flex justigy-center space-x-12 items-center">
                    <a href="#" className='py-2 px-3 border rounded-md'>
                        Sign In
                    </a>
                    <a href="#" className=' bg-linear-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md '>
                        Create an Account
                    </a>
                </div>
                <div className="lg:hidden md:flex flex-col justify-end">
                    <button onClick={toggleMobileDrawer}>
                        {mobileDrawerOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>
            {mobileDrawerOpen && (
                <div className='fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden'>
                    <ul>
                        {navItems.map((item, index) => (
                            <li key={index} className='py-4'>
                                <a href={item.href} onClick={toggleMobileDrawer}>
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="flex space-x-6">
                        <a href="#" className='py-2 px-3 border rounded-md'>
                            Sign In
                        </a>
                        <a href="#" className='py-2 px-3 rounded-md bg-linear-to-r from-orange-500 to-orange-800'>
                            Create an Account
                        </a>
                    </div>
                </div>
            )}
        </div>
    </nav>
  );
};

export default Navbar;
