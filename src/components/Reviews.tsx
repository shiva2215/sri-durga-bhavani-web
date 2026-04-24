import { Star } from 'lucide-react';

export default function Reviews() {
  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">Trusted by Local Mechanics & Industries</h2>
        
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 p-8 md:p-12 rounded-3xl shadow-2xl relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-orange-500 text-slate-900 font-bold px-6 py-2 rounded-full shadow-lg flex items-center space-x-2">
            <span className="text-xl">5.0</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-slate-900 text-slate-900" />
              ))}
            </div>
          </div>
          
          <p className="text-xl md:text-2xl text-slate-300 italic mb-6 leading-relaxed mt-4">
            "Exceptional machining quality and extremely reliable turnaround times. 
            The team here is knowledgeable, and they always go the extra mile. 
            <span className="text-orange-400 font-semibold"> Friendly and skilled staff.</span> Highly recommended for any serious engine work."
          </p>
          
          <div className="flex items-center justify-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-slate-600">
              KV
            </div>
            <div className="text-left">
              <div className="text-white font-semibold">K. Venkatesh</div>
              <div className="text-slate-400 text-sm">Local Auto Garage Owner</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
