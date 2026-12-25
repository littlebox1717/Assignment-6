"use client";

import { useState } from "react";
import Link from "next/link";
import { AiOutlineAlignLeft } from "react-icons/ai";
import { RxCross2 } from "react-icons/rx";

const Navbutton = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative">
      <button className=" md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? (
          <div className="dropdown dropdown-open">
            <div>
              <RxCross2 className="text-white font-bold text-2xl" />
            </div>
            <ul
              className="dropdown-content menu text-white w-66 "
            >
              <li>
                <Link href="/">Workouts</Link>
              </li>

              <li>
                <Link href="/myplan">My Plan</Link>
              </li>
            </ul>
          </div>
        ) : (
          <AiOutlineAlignLeft className="text-white text-3xl" />
        )}
      </button>
    </div>
  );
};

export default Navbutton;
