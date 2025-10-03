'use client';

import { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' 
    ? 'bg-gradient-to-r from-emerald-500 to-green-600' 
    : 'bg-gradient-to-r from-rose-500 to-red-600';
  const icon = type === 'success' ? '✅' : '❌';

  return (
    <div className={`fixed bottom-4 right-4 ${bgColor} text-white px-6 py-4 rounded-2xl shadow-2xl z-50 animate-slide-up border-2 border-white/20 backdrop-blur-sm max-w-md`}>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <span className="font-semibold flex-1">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 w-6 h-6 flex items-center justify-center rounded-lg hover:bg-white/20 transition-all"
        >
          <span className="text-xl">×</span>
        </button>
      </div>
    </div>
  );
}
