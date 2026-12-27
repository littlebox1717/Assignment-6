"use client";

import Image from "next/image";
import { AiTwotoneFire } from "react-icons/ai";
import { FaRegClock } from "react-icons/fa";
import { TiStarOutline } from "react-icons/ti";

import { libraryType } from "@/Type/type";
import Link from "next/link";
import { X } from "lucide-react";
import toast from "react-hot-toast";

type MyPlanCardProps = {
  workout: libraryType;
  onRemove: (id: number) => void;
};

const MyPlanCard = ({ workout, onRemove }: MyPlanCardProps) => {
  return (
    <div className="grid grid-cols-3 bg-[#171717] border border-[#333] my-5 rounded-2xl p-4">
      <div className="rounded-xl overflow-hidden">
        <Image
          src={workout.image}
          alt={workout.name}
          height={170}
          width={200}
          className="object-cover hover:scale-105 transition duration-500"
        />
      </div>

      <div className="grid justify-center items-center p-4 gap-4">
        <div>
          <h2 className="text-white text-xl font-bold">{workout.name}</h2>
          <p className="text-gray-400 text-sm mt-2">{workout.equipment}</p>
        </div>
        <div className="grid grid-cols-3 gap-4 border-t border-[#444] pt-4">
          <div className="flex items-center gap-2">
            <FaRegClock className="text-gray-400 text-lg" />
            <div>
              <p className="text-white text-sm font-semibold">
                {workout.duration} min
              </p>
              <p className="text-gray-500 text-[10px]">Duration</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <AiTwotoneFire className="text-orange-400  text-xl" />
            <div>
              <p className="text-white text-sm font-semibold">
                {workout.caloriesBurned} kcal
              </p>
              <p className="text-gray-500 text-[10px]">Calories</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TiStarOutline className="text-yellow-400 shrink-0 text-xl" />
            <div>
              <p className="text-white text-sm font-semibold">
                {workout.rating}
              </p>
              <p className="text-gray-500 text-[10px]">Rating</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href={`/library/${workout.id}`}
          className="text-white border border-gray-400 hover:border-[#CCFF00] hover:text-[#CCFF00] px-5 py-2.5 rounded-3xl transition duration-300 text-sm font-medium"
        >
          View Details
        </Link>

        <button
          onClick={() =>{onRemove(workout.id)
            toast.success("Done Plan!!");
          }
          }
          className="bg-[#CCFF00] text-black border border-[#CCFF00]  px-5 py-2.5 rounded-3xl text-sm font-semibold"
          
        >
          Mark as Done
        </button>

        <button
          onClick={() => {onRemove(workout.id)
             toast.error("Removed!");
          }}
          aria-label="Remove workout"
          title="Remove workout"
          className="flex items-center justify-center w-10 h-10 text-gray-400 border border-[#444] hover:border-[#CCFF00]  hover:text-[#CCFF00] rounded-full transition duration-300"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};

export default MyPlanCard;
