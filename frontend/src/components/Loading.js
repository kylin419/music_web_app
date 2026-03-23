export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] flex-col gap-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-white/5 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-accent rounded-full animate-spin shadow-[0_0_15px_var(--accent-glow)]"></div>
      </div>
      <p className="font-outfit text-sm tracking-widest uppercase opacity-40 animate-pulse">
        Tuning in...
      </p>
    </div>
  );
}