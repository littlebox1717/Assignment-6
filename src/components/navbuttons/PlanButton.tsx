"use client";

import { Plancontext } from "@/context/PlanProvider";
import Link from "next/link";
import { useContext } from "react";

const PlanButton = () => {
  const context = useContext(Plancontext);

  if (!context) return null;

  const { plan } = context;

  return (
    <div>
      <Link href="/myplan">
      <button className="btn btn-neutral ">Plan</button>
      <button className="bg-[#ccff00] border-0 rounded-[100%] px-2">{`${plan.length}`}</button>
      </Link>
    </div>
  );
};

export default PlanButton;
