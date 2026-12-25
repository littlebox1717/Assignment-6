import WorkoutCard from "@/components/workout/WorkoutCard";
import { libraryType } from "@/Type/type";

const getLibraryData = async () => {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog");
  const data = await res.json();
  return data;
};

const WorksPage = async () => {
  const libraryData = await getLibraryData();
  return (
    <div className="container mx-auto my-16 space-y-3">
     
        <h2 className="text-white font-bold text-3xl">THE LIBRARY</h2>
        <p className="text-gray-400 font-[7px] text-xl pb-4">Twelve lifts covering every major muscle group.</p>
     
      <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-12">
        {libraryData.map((workout: libraryType, ind: number) => {
          return <WorkoutCard key={ind} workout={workout} />;
        })}
      </div>
    </div>
  );
};

export default WorksPage;
