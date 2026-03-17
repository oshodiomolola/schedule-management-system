const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      
      {/* Spinner */}
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-slate-700 border-t-violet-500"></div>
      </div>

      {/* Optional label */}
      <p className="mt-4 text-sm text-slate-400">
        Loading...
      </p>
    </div>
  );
};

export default Loader;