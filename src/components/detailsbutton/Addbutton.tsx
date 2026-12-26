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

  const isPlan = plan.some((p) => p.id === work.id);

  const handlePlan = () => {
    if (isPlan) return toast.error("Already In Plan!");
    setPlan([...plan, work]);
    toast.success("Select for Plan!");
  };

  return (
    <div>
      <button
        className="bg-[#CCFF00] text-black font-bold rounded-xl px-5 py-3 flex justify-center items-center gap-2 hover:bg-[#b5e600] transition duration-300"
        onClick={handlePlan}
      >
        <LuCalendarPlus2 />
        Add to today plan
      </button>
    </div>
  );
};

export default Addbutton;
