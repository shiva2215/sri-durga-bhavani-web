import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'Inline-4 Cylinder Block Honing',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Custom Shaft Turning on Center Lathe',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Valve Seat Resurfacing',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'Heavy-Duty Crankshaft Balancing',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Engine Block Resleeve',
    image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'Precision Surface Grinding',
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Project Gallery</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Precision in Practice</h3>
          <p className="text-slate-600 text-lg">
            A glimpse into our workshop, showcasing the advanced machining techniques we use to bring engines back to life.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative h-72 w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm border border-slate-200 transition-all duration-500 group-hover:shadow-xl group-hover:border-orange-200">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Subtle overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
              <div className="mt-5 text-center">
                <h4 className="text-lg font-bold text-slate-800 transition-colors duration-300 group-hover:text-orange-600">
                  {project.title}
                </h4>
                <div className="mt-2 mx-auto w-12 h-1 bg-orange-500 rounded-full scale-0 transition-transform duration-500 group-hover:scale-100 origin-center" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
