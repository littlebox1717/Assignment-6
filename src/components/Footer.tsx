import Image from "next/image";
import logo from "@/asset/logo.png";

const Footer = () => {
  return (
    <div className=" bg-[#0B0F19]">
      <div className="container mx-auto flex justify-between items-center  bg-[#0B0F19] py-6">
        <div className="flex gap-4 items-center">
          <Image src={logo} alt="logo-nav" width={23} height={23} />
          <h3 className="font-semibold sm:text-[16px] md:text-xl text-white">
            FITLOG
          </h3>
        </div>
        <div>
          <p className="text-gray-500 sm:text-[10px] md:text-[16px]">
            © 2026 FitLog — Workout Library. Train hard, log honest.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
