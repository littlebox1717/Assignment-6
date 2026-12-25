import Image from "next/image";
import bannerlogo from "@/asset/banner.png";
const Banner = () => {
  return (
    <div className=" container mx-auto bg-[#222630] border rounded-xl">
      <div className="grid sm:grid-cols-1 md:grid-cols-2  justify-between max-w-6xl mx-auto pt-12 pb-4">
        <div className="space-y-4 sm:pl-4 sm:max-w-xl md:max-w-2xl ">
          <h2 className="text-[#C2F800] text-xl">WORKOUT LIBRARY</h2>
          <h1 className=" font-semibold text-6xl text-white">
            TRAIN WITH INTENT. LOG EVERY SET.
          </h1>
          <p className="text-[#9CA3AF] text-xl font-normal">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
            into todays plan, and watch the weeks work add up.
          </p>

          <button className="bg-[#C2F800] border rounded-[10px] py-2 px-6 font-semibold">
            BROWSE WORKOUTS
          </button>
        </div>
        <div className="sm:flex justify-center items-center ">
          <Image src={bannerlogo} alt="banner logo" height={350} width={350} className="sm:pt-16 md:py-10"/>
        </div>
      </div>
    </div>
  );
};

export default Banner;
