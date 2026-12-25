import Image from "next/image";
import logo from "@/asset/logo.png";
import Link from "next/link";
import PlanButton from "./navbuttons/PlanButton";
import SaveButton from "./navbuttons/SaveButton";
import Navbutton from "./navbuttons/Navbutton";

const Navbar = () => {
  return (
    <div>
      <div className="flex justify-between items-center container mx-auto py-8 px-4">
        <div className="flex gap-4 items-center">
          <Image src={logo} alt="logo-nav" width={33} height={8} />
          <h3 className="font-semibold text-2xl text-white">FITLOG</h3>
        </div>

        <div>
          <ul className="hidden md:flex gap-3 text-gray-400">
            <li>
              <Link href="/">Workouts</Link>
            </li>
            <li>
              <Link href="/myplan">My Plan</Link>
            </li>
          </ul>
        </div>

        <div className="flex gap-3">
          <PlanButton />
          <SaveButton />
        </div>

        <div className="md:hidden">
          <Navbutton />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
