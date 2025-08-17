export function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
      {Array.from({ length: 8 }, (_, index) => (
        <div 
          key={index}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 animate-pulse"
          data-testid={`skeleton-pokemon-${index}`}
        >
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-slate-200 rounded-full"></div>
          </div>
          <div className="space-y-3">
            <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto"></div>
            <div className="h-3 bg-slate-200 rounded w-1/2 mx-auto"></div>
            <div className="flex justify-center gap-2">
              <div className="h-6 bg-slate-200 rounded-full w-16"></div>
              <div className="h-6 bg-slate-200 rounded-full w-16"></div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 bg-slate-200 rounded"></div>
              <div className="h-8 bg-slate-200 rounded"></div>
              <div className="h-8 bg-slate-200 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
