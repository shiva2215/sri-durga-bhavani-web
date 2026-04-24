export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <span className="text-white font-bold text-lg tracking-tight">Sri Durga Bhavani <span className="text-orange-500">Engineering Works</span></span>
          <p className="mt-2 text-sm text-slate-500">Precision Engine Rebuilding & Reboring Specialists.</p>
        </div>
        
        <div className="text-sm text-slate-500">
          &copy; {currentYear} Sri Durga Bhavani Engineering Works. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
