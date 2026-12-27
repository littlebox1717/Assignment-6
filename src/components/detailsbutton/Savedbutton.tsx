"use client";
import { Plancontext } from "@/context/PlanProvider";
import { libraryType } from "@/Type/type";
import { useContext } from "react";
import toast from "react-hot-toast";
import { LuBookmark } from "react-icons/lu";


const Savedbutton = ({ work }: { work: libraryType }) => {
  const context = useContext(Plancontext);

  if (!context) {
    throw new Error("Addbutton must be used inside PlanProvider");
  }

  const { save, setSave } = context;

  const isSave = save.some((s)=>s.id === work.id);
  const isFull = save.length >= 5;

  const handleSave = () => {
    if(isFull) return toast.error('Filled five!');
    if(isSave) return toast.error('Already Selected!')
    setSave([...save, work]);
    toast.success('Selected!');

  };

  return (
    <div>
      <button
        className="border border-white/20 bg-[#171D2A] text-white font-bold rounded-xl px-5 py-3 flex justify-center items-center gap-2 hover:border-[#CCFF00] hover:text-[#CCFF00] hover:-translate-y-1 transition duration-300 disabled:cursor-not-allowed disabled:pointer-events-auto"
        onClick={handleSave}
        disabled={isSave}
      >
        <LuBookmark className="text-xl" />
        Save for later
      </button>
    </div>
  );
};

export default Savedbutton;
