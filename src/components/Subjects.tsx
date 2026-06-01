import { Calculator, BarChart2, FileSpreadsheet, TrendingUp, Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { SUBJECTS } from '../data';

const IconMap: { [key: string]: any } = {
  Calculator,
  BarChart2,
  FileSpreadsheet,
  TrendingUp,
  Briefcase,
};

export default function Subjects() {
  return (
    <section id="subjects" className="py-24 bg-gray-50/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header with Editorial Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-purple-600 text-[10px] font-black uppercase tracking-[0.4em] block mb-3">
            03 — Our Syllabus Coverage
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-purple-950 tracking-tight">
            Subjects Offered
          </h2>
          <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed uppercase tracking-[0.05em]">
            Strictly structured tuition built on Cambridge International &amp; ZIMSEC specifications.
          </p>
        </div>

        {/* Subjects Grid - Flat Editorial Panel Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {SUBJECTS.map((subject, index) => {
            const IconComponent = IconMap[subject.iconName] || Calculator;
            return (
              <motion.div
                key={subject.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-white p-6 border border-gray-100 hover:border-purple-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group rounded-md"
              >
                <div>
                  {/* Top Header: Title and Levels */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      {/* Levels badge as clean editorial tracking */}
                      <div className="text-[9px] text-purple-600 font-extrabold tracking-[0.2em] uppercase mb-1">
                        {subject.levels.join(' & ')}
                      </div>
                      <h3 className="text-sm font-black text-purple-950 tracking-wider uppercase group-hover:text-purple-600 transition-colors duration-150">
                        {subject.name}
                      </h3>
                    </div>
                    
                    {/* Tiny iconic representer */}
                    <div className="w-8 h-8 rounded bg-gray-50 text-purple-900 group-hover:bg-purple-900 group-hover:text-white flex items-center justify-center transition-all duration-350">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Description text */}
                  <p className="text-[11px] leading-relaxed text-gray-500 font-sans mb-6">
                    {subject.description}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="border-t border-gray-100 pt-3 flex items-center">
                  <a
                    href="#contact"
                    className="text-[9px] font-black tracking-widest uppercase text-gray-400 group-hover:text-purple-800 transition-colors duration-150"
                  >
                    Inquire Syllabus Details →
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
