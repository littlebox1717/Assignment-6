"use client";

import { Plancontext } from "@/context/PlanProvider";
import { useContext } from "react";



const SaveButton = () => {

    const context = useContext(Plancontext);
    
      if (!context) return null;
    
      const { save } = context;
    return (
        <div>
             <button className="btn btn-neutral">Saved </button>
             <button className="text-white">{`${save.length}`}</button>
        </div>
    );
};

export default SaveButton;