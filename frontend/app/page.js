"use client";

import Header from "@/components/header";
import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <>
    <Header/>
    <section>
      <div className="flex justify-evenly ">
        <div className="">
          <h1 className="text-[60px] font-bold">
            Dedicated to 
            <br/>Expert Masonry
          </h1>
          </div>
          <div className="hidden md:block w-4/12">
            <p>
              Experts in Masonry: CMU, stone & brick work. From commercial and multi-family to custom homes, we deliver durable, detailed craftsmanship built to last.
            </p>
            <button>
              Get Your Free Estimate
            </button>
          </div>
      </div>

    </section>
    </>
  );
}
