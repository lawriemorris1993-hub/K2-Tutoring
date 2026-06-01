import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '../data';

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-gray-50/40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-purple-600 text-[10px] font-black uppercase tracking-[0.4em] block mb-3">
            05 — Study Resources
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-purple-950 tracking-tight">
            Our Learning Materials
          </h2>
          <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed uppercase tracking-[0.05em]">
            Delivering high-end structured study journals and core textbook companions during all terms.
          </p>
        </div>

        {/* Gallery Cards Grid - High contrast borders and modern flat structure */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {GALLERY_IMAGES.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group bg-white rounded border border-gray-150 p-3 hover:border-purple-300 hover:shadow-lg transition-all duration-300"
            >
              {/* Image Box */}
              <div id={`image-container-${img.id}`} className="relative aspect-[4/3] overflow-hidden bg-gray-100 rounded-sm mb-4">
                <img
                  src={img.src}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                {/* Minimal editorial tracking overlays */}
                <div className="absolute bottom-2.5 left-2.5 bg-purple-950/90 backdrop-blur-xs text-[8px] font-black uppercase tracking-widest text-purple-200 px-2 py-1 rounded">
                  {img.category}
                </div>
              </div>

              {/* Text Card Metadata */}
              <div className="px-1.5 pb-2">
                <h3 className="font-serif font-black text-base text-purple-950 group-hover:text-purple-700 transition-colors">
                  {img.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs text-gray-500 leading-relaxed font-light">
                  Expertly engineered content matching Cambridge international standard layouts and ZIMSEC high school review tracks.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
