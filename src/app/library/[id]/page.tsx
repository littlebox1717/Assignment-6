import Addbutton from "@/components/detailsbutton/Addbutton";
import Savedbutton from "@/components/detailsbutton/Savedbutton";
import { libraryType } from "@/Type/type";
import Image from "next/image";
import { notFound } from "next/navigation";

type TAppDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

const getDetailsData = async (id: string): Promise<libraryType> => {
  const res = await fetch(`https://api.abcz.workers.dev/api/fitlog/${id}`);

  if (!res.ok) notFound();
  const data = await res.json();
  return data;
};

const detailsPage = async ({ params }: TAppDetailsProps) => {
  const { id } = await params;

  const work = await getDetailsData(id);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="col-span-1 overflow-hidden">
          <Image
            src={work.image}
            alt={work.name}
            width={500}
            height={900}
            className=" w-full md:h-full object-contain rounded-2xl overflow-hidden "
          />
        </div>

        <div className="col-span-1">
          <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            {work.name}
          </h3>

          <p className="text-xl font-thin md:text-lg text-[#9CA3AF] my-5 leading-7">
            {work.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {work.muscleGroups.map((muscle: string, index: number) => (
              <span
                key={index}
                className="bg-[#C2F800]  text-xs font-bold px-4 py-2 rounded-full"
              >
                {muscle.toUpperCase()}
              </span>
            ))}
          </div>

          <div className="border border-white/10 rounded-2xl bg-[#1E2330] text-[#9CA3AF]  overflow-hidden divide-y divide-white/10">
            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">EQUIPMENT</p>
              <p className=" font-semibold text-sm">{work.equipment}</p>
            </div>

            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">DIFFICULTY</p>
              <p className=" font-semibold text-sm">{work.difficulty}</p>
            </div>

            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">SETS</p>
              <p className=" font-semibold text-sm">{work.sets}</p>
            </div>

            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">REPS</p>
              <p className=" font-semibold text-sm">{work.reps}</p>
            </div>

            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">DURATION</p>
              <p className=" font-semibold text-sm">{work.duration}</p>
            </div>

            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">CALORIES</p>
              <p className="font-semibold text-sm">{work.caloriesBurned}</p>
            </div>

            <div className="flex justify-between items-center py-4 px-5 hover:text-[#CCFF00] ">
              <p className="text-sm">RATING</p>
              <p className=" font-bold text-sm">{work.rating}</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mt-8 mb-5 hover:text-[#CCFF00] ">
            INSTRUCTIONS
          </h3>

          <ul className="text-[#9CA3AF] space-y-3 list-decimal list-inside text-xl font-thin leading-7">
            <li className="hover:text-[#CCFF00]">
              Lie on the bench with eyes under the bar and feet planted.
            </li>
            <li className="hover:text-[#CCFF00]">
              Unrack with locked elbows and lower the bar to mid-chest.
            </li>
            <li className="hover:text-[#CCFF00]">
              Press up in a slight arc until elbows lock without bouncing.
            </li>
            <li className="hover:text-[#CCFF00]">
              Keep shoulder blades pinched and a natural arch in the back.
            </li>
          </ul>

          <div className="gap-3 my-7 flex flex-col sm:flex-row">
            <Addbutton work={work}></Addbutton>
            <Savedbutton work={work}></Savedbutton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default detailsPage;
