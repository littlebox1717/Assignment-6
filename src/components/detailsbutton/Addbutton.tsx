"use client";

import { Plancontext } from "@/context/PlanProvider";
import { libraryType } from "@/Type/type";
import { useContext } from "react";
import toast from "react-hot-toast";
import { LuCalendarPlus2 } from "react-icons/lu";

const Addbutton = ({ work }: { work: libraryType }) => {

   
  const context = useContext(Plancontext);

  if (!context) {
    throw new Error("Addbutton must be used inside PlanProvider");
  }

 

  const { plan, setPlan } = context; 
  const isFull = plan.length >= 5;

  const isPlan = plan.some((p) => p.id === work.id);

  const handlePlan = () => {
    if(isFull)  return toast.error('Filled five!');
    if (isPlan) return toast.error("Already In Plan!");
    setPlan([...plan, work]);
    toast.success("Select for Plan!");
  };

  return (
    <div>
      <button
        className="bg-[#CCFF00] text-black font-bold rounded-xl px-5 py-3 flex justify-center items-center gap-2 hover:bg-[#b5e600] transition duration-300 disabled:cursor-not-allowed disabled:pointer-events-auto"
        disabled={isPlan}
        onClick={handlePlan}
      >
        <LuCalendarPlus2 />
        Add to today plan
      </button>
    </div>
  );
};

export default Addbutton;
