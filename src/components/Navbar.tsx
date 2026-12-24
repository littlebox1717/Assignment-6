import Image from "next/image";
import logo from "@/asset/logo.png";
import Link from "next/link";
import PlanButton from "./navbuttons/PlanButton";
import SaveButton from "./navbuttons/SaveButton";

const Navbar = () => {
  return (
    <div className="flex justify-between container mx-auto py-8">
      <div className="flex gap-4">
        <Image src={logo} alt="logo-nav" width={33} height={8} />
        <h3 className="font-semibold text-2xl text-white">FITLOG</h3>
      </div>
      <div>
        <ul className="flex gap-4 text-[#9CA3AF]">
          <li>
            <Link href="/">Workouts</Link>
          </li>
          <li>
            <Link href="/myplan">My Plan</Link>
          </li>
        </ul>
      </div>
      <div className="flex gap-3 ">
        <PlanButton />
        <SaveButton />
      </div>
    </div>
  );
};

export default Navbar;
