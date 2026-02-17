'use client';

export function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-slate-200 h-8 w-48 rounded mb-4"></div>
      <div className="space-y-3">
        <div className="bg-slate-200 h-24 rounded-lg"></div>
        <div className="bg-slate-200 h-24 rounded-lg"></div>
        <div className="bg-slate-200 h-24 rounded-lg"></div>
      </div>
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="animate-pulse bg-white rounded-xl shadow-lg p-6 border border-slate-200">
      <div className="bg-slate-200 h-6 w-32 rounded mb-4"></div>
      <div className="space-y-3">
        <div className="bg-slate-200 h-10 rounded"></div>
        <div className="bg-slate-200 h-10 rounded"></div>
        <div className="bg-slate-200 h-10 rounded"></div>
        <div className="bg-slate-200 h-10 rounded"></div>
      </div>
    </div>
  );
}

export function SummarySkeleton() {
  return (
    <div className="animate-pulse bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl shadow-lg p-6">
      <div className="bg-white/20 h-6 w-24 rounded mb-4"></div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="bg-white/20 h-4 w-16 rounded mb-2"></div>
            <div className="bg-white/30 h-8 w-24 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
