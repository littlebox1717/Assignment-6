"use client";
import MyPlanCard from "@/components/MyplanCard";
import MyPlanCardTwo from "@/components/MyplanCardTwo";
import { Plancontext } from "@/context/PlanProvider";
import Link from "next/link";
import { useContext, useState } from "react";

const PlanPage = () => {
  const { plan, setPlan, save, setSave } = useContext(Plancontext);

  const [active, setActive] = useState<"plan" | "save">("plan");

  const [sortBy, setSortBy] = useState<"calories" | "minutes" | "rating">(
    "calories",
  );

  const currentList = active === "plan" ? plan : save;

  const sortedList = [...currentList].sort((a, b) => {
    if (sortBy === "calories") {
      return b.caloriesBurned - a.caloriesBurned;
    }

    if (sortBy === "minutes") {
      return b.duration - a.duration;
    }

    if (sortBy === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  const handleRemove = (id: number) => {
    if (active === "plan") {
      setPlan(plan.filter((item) => item.id !== id));
    } else {
      setSave(save.filter((item) => item.id !== id));
    }
  };

  const totalProduct = currentList.length;

  const totalCalories = currentList.reduce(
    (sum, item) => sum + item.caloriesBurned,
    0,
  );

  const totalMinutes = currentList.reduce(
    (sum, item) => sum + item.duration,
    0,
  );

  const renderTabContent = () => {
    if (sortedList.length === 0) {
      return (
        <div className="text-center border border-gray-500 p-8 sm:p-16 lg:p-40 rounded-2xl space-y-3">
          <h2 className="text-2xl sm:text-4xl text-white font-bold">
            NOTHING HERE YET
          </h2>

          <p className="text-gray-400 text-sm sm:text-xl font-thin">
            Browse the library and add a lift to get today moving.
          </p>

          <Link
            href="/"
            className="inline-block text-base sm:text-xl font-semibold px-4 py-2 rounded-2xl bg-[#CCFF00] text-black hover:bg-lime-400 transition duration-300"
          >
            Go to Workouts
          </Link>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-5">
        {sortedList.map((workout) => {
          const Card = active === "save" ? MyPlanCardTwo : MyPlanCard;
          return (
            <Card key={workout.id} workout={workout} onRemove={handleRemove} />
          );
        })}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 flex flex-col">
      <h3 className="text-white font-bold text-3xl my-3">MY PLAN</h3>

      <p className="text-gray-400 font-thin text-base sm:text-lg">
        Cap of five lifts for today. Finish them, then load more.
      </p>

      <div className="grid grid-cols-3 border border-[#333840] px-3 sm:px-6 rounded-3xl my-8 sm:my-12 py-5 gap-2">
        <div className="stat col-span-1 px-2">
          <div className="stat-title text-gray-400 text-xs sm:text-xl font-thin">
            Exercises
          </div>

          <div className="stat-value text-2xl sm:text-4xl text-white">
            {totalProduct}
          </div>
        </div>

        <div className="stat col-span-1 px-2">
          <div className="stat-title text-gray-400 text-xs sm:text-xl font-thin">
            Minutes
          </div>

          <div className="stat-value text-2xl sm:text-4xl text-white">
            {totalMinutes}
          </div>
        </div>

        <div className="stat col-span-1 px-2">
          <div className="stat-title text-gray-400 text-xs sm:text-xl font-thin">
            Calories
          </div>

          <div className="stat-value text-2xl sm:text-4xl text-white">
            {totalCalories}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 bg-[#171A21] p-1.5 rounded-xl w-fit">
          <button
            onClick={() => setActive("plan")}
            className={`px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
              active === "plan"
                ? "bg-[#374151] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Todays Plan
          </button>

          <button
            onClick={() => setActive("save")}
            className={`px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
              active === "save"
                ? "bg-[#374151] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Saved
          </button>
        </div>

        <div className="flex items-center gap-3 justify-end">
          <p className="text-[#8A92A0] text-sm">Sort By</p>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "calories" | "minutes" | "rating")
            }
            className="select select-bordered bg-[#171A21] border-[#333840] text-white w-36 focus:outline-none"
          >
            <option value="calories">Calories</option>
            <option value="minutes">Duration</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </div>

      <div className="mt-2 mb-10">{renderTabContent()}</div>
    </div>
  );
};

export default PlanPage;
