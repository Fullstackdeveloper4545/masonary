"use client";
import Image from "next/image";
import Link from "next/link";
import logo from "../public/assets/JP-Masonry-Logo.webp";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {

  const [isOpen, setIsOpen]= useState(false);

  return (
    <>
      <header className="flex items-center justify-between border-b text-lg">
        <div>
          <Image src={logo} alt="logo" width={100} height={100}/>
        </div>

        <div className="hidden md:flex gap-6 ">
          <Link href="/home">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="flex items-center gap-2">
          <a
            className="hidden md:block items-center justify-center p-5 bg-[#ff761b] text-white font-bold"
            href="tel:(209) 20200-6629"
          >
            Call (209) 200-6629
          </a>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden ml-2">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>
      
        {
            isOpen && ( 
                <div className=" flex flex-col items-center gap-4  bg-white shadow-xl rounded-lg m-auto w-11/12  md:hidden  ">   
                    <Link href="/home">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/services">Services</Link>
                    <Link href="/gallery">Gallery</Link>
                    <Link href="/contact">Contact</Link>
                </div>
            )
        }

    </>
  );
}

