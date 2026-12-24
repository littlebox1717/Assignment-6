"use client";

import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";

export type Workout = {
  id: number;
  name: string;
};

type PlanContextType = {
  plan: Workout[];
  setPlan: Dispatch<SetStateAction<Workout[]>>;
  save: Workout[];
  setSave: Dispatch<SetStateAction<Workout[]>>;
};

export const Plancontext = createContext<PlanContextType | null>(null);

const PlanProvider = ({ children }: { children: ReactNode }) => {
  const [plan, setPlan] = useState<Workout[]>([]);
  const [save, setSave] = useState<Workout[]>([]);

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
