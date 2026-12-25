"use client";

import { Plancontext } from "@/context/PlanProvider";
import Link from "next/link";
import { useContext } from "react";



const SaveButton = () => {

    const context = useContext(Plancontext);
    
      if (!context) return null;
    
      const { save } = context;
    return (
        <div>
            <Link href="/myplan">
             <button className="btn btn-neutral">Saved </button>
             <button className="text-white">{`${save.length}`}</button>
            </Link>
        </div>
    );
};

export default SaveButton;