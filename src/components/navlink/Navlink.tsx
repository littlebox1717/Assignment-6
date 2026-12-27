"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


const Navlink = () => {

    const pathname = usePathname();
    return (
         <div>
          <ul className="hidden md:flex gap-3 text-gray-400">
            <li>
              <Link href="/" className={pathname ==="/"?"text-lime-400":""} >Workouts</Link>
            </li>
            <li>
              <Link href="/myplan" className={pathname === "/myplan"?"text-lime-400":""} >My Plan</Link>
            </li>
          </ul>
        </div>
    );
};

export default Navlink;