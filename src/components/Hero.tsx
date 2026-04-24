import { Phone, MapPin, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/40 z-10" />
        <Image
          src="https://images.unsplash.com/photo-1590088019460-642571fde6cc?q=80&w=2070&auto=format&fit=crop"
          alt="Engine machining background"
          fill
          className="object-cover opacity-40 mix-blend-overlay"
          priority
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 sm:py-32 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-orange-500/10 rounded-full px-4 py-1.5 mb-8 border border-orange-500/20">
            <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-sm font-medium text-orange-400 tracking-wide uppercase">
              Sri Durga Bhavani Engineering Works
            </span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-8">
            Precision Engine <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
              Rebuilding & Reboring
            </span><br />
            in Vizag
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
            Delivering reliable, heavy-duty machining with uncompromising precision. 
            We specialize in extending the life of your engines through expert craftsmanship 
            and state-of-the-art reboring techniques.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="tel:+910000000000" 
              className="group flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-900 bg-orange-500 hover:bg-orange-400 transition-all duration-300 rounded-lg shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
            >
              <Phone className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Call Now
            </a>
            <a 
              href="#contact" 
              className="group flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-slate-800/80 hover:bg-slate-700 backdrop-blur-md border border-slate-700 transition-all duration-300 rounded-lg"
            >
              <MapPin className="w-5 h-5 mr-2 text-orange-400" />
              Get Directions
              <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Decorative tech grid */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
    </section>
  );
}
