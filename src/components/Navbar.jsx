'use client'

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full z-50 ">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-white text-xl font-semibold">
          Monks Event
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          <Link href={"/"}><li className="hover:text-white cursor-pointer">Home</li></Link>
          <Link href={"/#about"}><li className="hover:text-white cursor-pointer">About</li></Link>
          <Link href={"/#speakers"}><li className="hover:text-white cursor-pointer">Speakers</li></Link>
          <Link href={"/#gallery"}><li className="hover:text-white cursor-pointer">Gallery</li></Link>
          <Link href={"/contact"}><li className="hover:text-white cursor-pointer">Contact</li></Link>
        </ul>

        {/* Button */}
        <div className="hidden md:block">
          <button className="border border-purple-500 text-white px-5 py-2 rounded-lg hover:bg-purple-600 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black px-6 pb-4">
          <ul className="flex flex-col gap-4 text-gray-300">
           <Link href={"/"}><li>Home</li></Link>
           <Link href={"/#about"}> <li>About</li></Link>
           <Link href={"/#speakers"}><li>Speakers</li></Link>
           <Link href={"/#gallery"}><li>Gallery</li></Link>
           <Link href={"/contact"}> <li>Contact</li></Link>
           </ul>

          <button className="mt-4 w-full border border-purple-500 text-white py-2 rounded-lg">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;



