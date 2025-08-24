import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../public/image/Frame 13.png"

const nav = () => {
  return (
    <div>
      <nav className="flex justify-between items-center w-[1200] h-[44] text-white pt-5">
        <div className="logo">
        <Image alt="logo" src={logo} height={32} width={92} />
        </div>
        <ul
          className="flex items-center justify-around w-[500] h-[22] gap-[32]
"
        >
          <li>
            <Link href="/"> Features</Link>
          </li>
          <li>
            <Link href="/">Benefits</Link>
          </li>
          <li>
            <Link href="/">Services</Link>
          </li>
          <li>
            <Link href="/">Why Crypgo</Link>
          </li>
          <li>
            <Link href="/">FAQs</Link>
          </li>
        </ul>
        <button className="py-[11] px-[20] bg-[#99E39E] rounded-[12px] ">Get template</button>
      </nav>
    </div>
  );
};

export default nav;
