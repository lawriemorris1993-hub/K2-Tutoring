import { MapPin, BookOpen, Clock, Laptop } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const features = [
    {
      icon: MapPin,
      title: 'Bulawayo Home Visits',
      description: 'Personalised home tutoring available for residents across Bulawayo suburbs, ensuring comfortable physical learning.',
    },
    {
      icon: Laptop,
      title: 'Nationwide Online Sessions',
      description: 'Seamless online interactive sessions featuring digital whiteboards and recordings for flexible access anywhere in Zimbabwe.',
    },
    {
      icon: BookOpen,
      title: 'ZIMSEC & Cambridge Syllabus',
      description: 'Comprehensive curriculum targeting exact exam specifications, past questions, and key scoring techniques.',
    },
    {
      icon: Clock,
      title: 'Flexible Schedules',
      description: 'Classes scheduled during weekdays or weekends, perfectly fitting your high school timeline.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Text Column */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="space-y-4">
              <span className="text-purple-600 text-[10px] font-black uppercase tracking-[0.4em] block">
                02 — About K2 Tutoring
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-purple-950 tracking-tight leading-tight">
                Empowering Students to Reach Their <span className="italic font-normal text-purple-700">Full Potential</span>
              </h2>
            </div>
            
            <div className="space-y-6 font-sans text-sm sm:text-base text-gray-600 leading-relaxed">
              <p>
                At <strong className="text-purple-950 font-bold">K2 Home and Online Tutoring</strong>, we believe every student possesses unique latent capabilities. We provide specialized, tailored learning programs to help high schoolers in Bulawayo and all of Zimbabwe build concrete confidence and ace their examinations.
              </p>

              <p className="text-sm text-gray-500">
                Whether you need close assistance with foundational mathematical equations, advanced calculus, balance sheets, macroeconomic graphs, or corporate logistics models—our tailored mentoring bridges knowledge gaps effectively.
              </p>
            </div>

            <div className="pt-2">
              <a
                id="about-contact-cta"
                href="#contact"
                className="inline-flex items-center justify-center font-sans font-black text-[10px] uppercase tracking-[0.2em] text-purple-700 hover:text-purple-950 duration-150 group"
              >
                <span>Learn more about Lawrence & Kennedy</span>
                <span className="ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Right Features Column - Classic Editorial Grid with Minimal Borders */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feat, index) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 bg-gray-50/50 border border-gray-100 hover:border-purple-200 transition-all rounded-lg group"
                  >
                    <div className="w-10 h-10 rounded bg-purple-900 text-white flex items-center justify-center mb-5 group-hover:bg-purple-800 transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif font-bold text-base text-purple-950 mb-2">
                      {feat.title}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 leading-relaxed">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
