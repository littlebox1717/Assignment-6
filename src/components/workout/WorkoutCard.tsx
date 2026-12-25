import { libraryType } from "@/Type/type";
import Image from "next/image";
import { AiTwotoneFire } from "react-icons/ai";

import { TiStarOutline } from "react-icons/ti";
import { FaRegClock } from "react-icons/fa";
import Link from "next/link";

const WorkoutCard = ({ workout }: { workout: libraryType }) => {
  return (
    <div>
      <Link href={`/library/${workout.id}`}>
        <div className="container mx-auto w-full bg-[#171717] border border-[#9CA3AF] rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-2">
          <div className="relative h-64 sm:h-145 md:h-80 lg:h-100 w-full overflow-hidden object-contain">
            <Image
              src={workout.image}
              alt={workout.name}
              width={400}
              height={350}
              className="w-full h-full  object-cover"
            />
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex justify-between">

            <div className="flex flex-wrap gap-2 mb-4">
              {workout.muscleGroups.map((muscle: string, index: number) => (
                <span
                  key={index}
                  className="bg-[#C2F800] text-black text-[10px] font-bold px-3 py-1 rounded-full"
                >
                  {muscle.toUpperCase()}
                </span>
              ))}
            </div>
            <span className=" bg-black text-white text-xs py-2 px-4 rounded-full">
              {workout.difficulty}
            </span>
            </div>
            <h2 className="text-white text-lg sm:text-xl font-bold uppercase ">
              {workout.name}
            </h2>

            <p className="text-gray-400 text-sm mb-5">
              <span className="text-gray-500"></span> {workout.equipment}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-2 border-t border-[#84878b] pt-4">
              <div className="flex items-center gap-2">
                <FaRegClock className="text-gray-400 shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">
                    {workout.duration} min
                  </p>
                  <p className="text-gray-500 text-[10px]">Duration</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <AiTwotoneFire className="text-gray-400 shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">
                    {workout.caloriesBurned} kcal
                  </p>
                  <p className="text-gray-500 text-[10px]">Calories</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <TiStarOutline className="text-gray-400 shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">
                    {workout.rating}
                  </p>
                  <p className="text-gray-500 text-[10px]">Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default WorkoutCard;
