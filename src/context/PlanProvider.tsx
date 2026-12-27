"use client";

import { libraryType } from "@/Type/type";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";


type PlanContextType = {
  plan: libraryType[];
  setPlan: Dispatch<SetStateAction<libraryType[]>>;
  save: libraryType[];
  setSave: Dispatch<SetStateAction<libraryType[]>>;
};

export const Plancontext = createContext<PlanContextType>({
  plan:[],
  setPlan:()=>{},
  save:[],
  setSave:()=>{},
});

const PlanProvider = ({ children }: { children: ReactNode }) => {
  const [plan, setPlan] = useState<libraryType[]>([]);
  const [save, setSave] = useState<libraryType[]>([]);

  const shareData = {
    plan,
    setPlan,
    save,
    setSave,
  };
  return (
    <div>
      <Plancontext.Provider value={shareData}>{children}</Plancontext.Provider>
    </div>
  );
};

export default PlanProvider;
