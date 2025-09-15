'use client';
import DogImage from "../src/Nav-logo.webp";
import Link from 'next/link';
import Image from 'next/image';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import NavImg from "../src/nav-ny-så.webp";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="text-white bg-transparent">

    <div className="relative w-full h-[150px]">

      <Image
        src={NavImg}
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt="nav bild"
        priority
      />

      <nav className="flex justify-between items-center relative z-10 h-full px-4">
        {/* Logo */}
        <div>
          <Link href="/">
            <Image
              className="h-auto"
              src={DogImage}
              alt="Dog logo"
              width={100}
            />
          </Link>
        </div>
  
        {/* Meny stor */}
        <div className="hidden md:flex space-x-6 items-center px-6 text-black">
          <Link href="/" className="text-xl hover:underline">Hem</Link>
          <Link href="/about" className="text-xl hover:underline">Om oss</Link>
          <Link href="/breeds" className="text-xl hover:underline">Hundraser</Link>
        </div>
  
        {/* Meny mobil */}
        <div className="md:hidden">
          <button
            className={`text-black text-2xl focus:outline-none transition-transform duration-300 transform mx-4 ${
              isMenuOpen ? 'rotate-180' : 'rotate-0'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>
    </div>
  
    {/* Mobil Meny */}
    <div
      className={`md:hidden overflow-hidden transition-all duration-300 relative z-10 bg-[#e2d5c2] ${
        isMenuOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
      }`}
    >
      <div className="mt-4 space-y-4 text-center text-black">
        <Link
          href="/"
          className="block text-xl hover:underline border-b-2 border-white"
          onClick={() => setIsMenuOpen(false)}
        >
          Hem
        </Link>
        <Link
          href="/about"
          className="block text-xl hover:underline border-b-2 border-white"
          onClick={() => setIsMenuOpen(false)}
        >
          Om oss
        </Link>
        <Link
          href="/breeds"
          className="block text-xl hover:underline"
          onClick={() => setIsMenuOpen(false)}
        >
          Hundraser
        </Link>
      </div>
    </div>
  </header>
  

  );
};

export default Header;
