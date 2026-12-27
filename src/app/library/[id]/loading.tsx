const Loading = () => {
  return (
    <div className="container mx-auto px-4 py-10 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="overflow-hidden">
          <div className="w-full h-87.5 md:h137.5 bg-[#1E2330] rounded-2xl" />
        </div>

        <div className="space-y-6">
          <div className="h-10 w-3/4 bg-[#1E2330] rounded-lg" />

          <div className="space-y-3">
            <div className="h-4 w-full bg-[#1E2330] rounded" />
            <div className="h-4 w-full bg-[#1E2330] rounded" />
            <div className="h-4 w-2/3 bg-[#1E2330] rounded" />
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-8 w-24 bg-[#2A3040] rounded-full" />
            ))}
          </div>

          <div className="border border-white/10 rounded-2xl bg-[#1E2330] overflow-hidden divide-y divide-white/10">
            {Array.from({ length: 7 }).map((_, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-5 px-5"
              >
                <div className="h-3 w-24 bg-[#343B4B] rounded" />
                <div className="h-4 w-28 bg-[#343B4B] rounded" />
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="h-7 w-48 bg-[#1E2330] rounded" />

            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-4 w-full bg-[#1E2330] rounded" />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="h-12 w-full sm:w-1/2 bg-[#2A3040] rounded-xl" />
            <div className="h-12 w-full sm:w-1/2 bg-[#2A3040] rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
