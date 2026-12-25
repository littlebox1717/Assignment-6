import Link from "next/link";
import { FaDumbbell } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center px-4 py-10">
      <div className="max-w-xl w-full text-center">
        <h1 className="text-8xl sm:text-9xl font-extrabold text-[#C2F800] tracking-tighter">
          404
        </h1>

        <h2 className="text-white text-2xl sm:text-3xl font-bold mt-4">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-400 text-sm sm:text-base leading-7 mt-4 max-w-md mx-auto">
          Looks like you took a wrong turn! The page you are looking for doesnot
          exist or may have been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#C2F800] text-black font-bold px-7 py-3 rounded-xl hover:bg-white transition-all duration-300"
          >
            <IoArrowBack className="text-lg" />
            Back to Home
          </Link>
        </div>

        <p className="text-gray-600 text-xs mt-12 tracking-widest uppercase">
          FITLOG — Train Hard, Stay Strong
        </p>
      </div>
    </div>
  );
};

export default NotFound;
