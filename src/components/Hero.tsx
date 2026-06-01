import { ArrowRight, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 min-h-screen flex items-stretch overflow-hidden bg-gray-50 border-b border-gray-100"
    >
      {/* Editorial Grid Structure */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-0">
        
        {/* Left Side: Deep Purple Interactive Editorial Feature Panel */}
        <div className="lg:col-span-6 bg-purple-950 text-white px-6 py-16 sm:py-20 sm:px-12 md:px-16 lg:px-20 flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle light mesh background representation */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-xl my-auto">
            {/* Elegant tracking label */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-purple-300 text-[10px] font-black uppercase tracking-[0.45em] mb-6 inline-block"
            >
              01 — Academic Excellence
            </motion.div>

            {/* Title in serif Playfair Display */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-black leading-[1.05] tracking-tight mb-8"
            >
              Expert O-Level <br />
              <span className="italic font-normal text-purple-300">&amp; A-Level</span> Tutoring.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-purple-200/90 text-sm sm:text-base leading-relaxed font-light max-w-md mb-10"
            >
              Personalised high school tutoring in Bulawayo and online nationwide. We construct precise learning maps to master mathematics, sciences, statistics, and commerce subjects successfully.
            </motion.p>

            {/* Outlined Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
            >
              <a
                id="hero-subjects-cta"
                href="#subjects"
                className="inline-flex items-center justify-center border border-purple-400 text-white px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.25em] hover:bg-white hover:text-purple-950 hover:border-white transition-all cursor-pointer text-center"
              >
                <span>Explore Subjects</span>
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </a>

              <a
                id="hero-whatsapp-cta"
                href="https://wa.me/263774675739"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#25D366] text-white px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.25em] hover:bg-green-600 active:bg-green-700 transition-colors cursor-pointer text-center"
              >
                <MessageSquare className="w-4 h-4 mr-2 fill-white" />
                <span>WhatsApp Us Now</span>
              </a>
            </motion.div>
          </div>

          {/* Core Values / Editorial Metadata Box */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-purple-800/60 relative z-10 max-w-xl">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-purple-300 mb-2">Our Mission</h3>
            <p className="text-xs text-purple-200/80 leading-relaxed italic font-light">
              Providing Bulawayo's high school community with dedicated home visits and structured digital study journals built on Cambridge International and ZIMSEC specifications.
            </p>
          </div>
        </div>

        {/* Right Side: Clean White/Gray Hybrid Grotesque Panel for Stats & Delivery modes */}
        <div className="lg:col-span-6 bg-white px-6 py-16 sm:py-20 sm:px-12 md:px-16 lg:px-20 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-gray-100">
          
          <div className="my-auto space-y-12 max-w-xl">
            <div className="space-y-4">
              <span className="text-purple-600 text-[10px] font-extrabold uppercase tracking-[0.35em]">
                Verified Study Environment
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-purple-950 font-bold tracking-tight">
                Designed to unlock high marks in commercial and mathematical pathways.
              </h2>
            </div>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-6 border-t border-gray-100">
              <div className="space-y-2">
                <span className="text-xs font-black text-purple-800 tracking-wider">01 — Home Visits</span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Flexible, private one-on-one sessions delivered in the safety of your home across Bulawayo suburbs.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-black text-purple-800 tracking-wider">02 — Virtual Room</span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Interactive online classrooms equipped with electronic whiteboards, recorded logs, and notes accessible Zimbabwe-wide.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-black text-purple-800 tracking-wider">03 — Textbooks</span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Direct learning integration with core course literature, textbooks, and interactive study planners.
                </p>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-black text-purple-800 tracking-wider">04 — Dedicated Support</span>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Ongoing direct contact lines with verified tutors Lawrence and Kennedy for homework assistance.
                </p>
              </div>
            </div>
          </div>

          {/* Quick interactive indicator bottom border line */}
          <div className="mt-12 sm:mt-16 pt-6 border-t border-gray-100 flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-gray-400">
            <span>Zimbabwe Syllabus Standard</span>
            <span className="text-purple-600 font-bold">ZIMSEC &amp; CAMBRIDGE</span>
          </div>
        </div>

      </div>
    </section>
  );
}
