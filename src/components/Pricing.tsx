import { Check, Sparkles, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Pricing() {
  const oLevelSubjects = ['Mathematics', 'Accounting', 'Economics', 'Business Studies'];
  const aLevelSubjects = ['Mathematics', 'Statistics', 'Accounting', 'Economics', 'Business Studies'];

  return (
    <section id="pricing" className="py-24 bg-white border-b border-gray-150">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-purple-600 text-[10px] font-black uppercase tracking-[0.4em] block mb-3">
            04 — Pricing Model
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-purple-950 tracking-tight">
            Flexible Tuition Rates
          </h2>
          <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed uppercase tracking-[0.05em]">
            No hidden fees. Premium physical or online monthly rates tailored for student success.
          </p>
        </div>

        {/* 3-Column Grid following Editorial Mockup styling */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Card 1: Ordinary Level with border-b-4 border-purple-500 */}
          <motion.div
            id="pricing-olevel"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded border border-gray-150 border-b-4 border-b-purple-500 p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
                O-LEVEL CLASS
              </span>
              <h3 className="mt-4 font-serif font-black text-xl text-purple-950">Ordinary Level</h3>
              <p className="text-[11px] text-gray-500 mt-0.5">Comprehensive curriculum monthly support</p>
              
              <div className="mt-6 flex items-baseline">
                <span className="font-serif font-black text-5xl text-purple-950">$10</span>
                <span className="ml-2 font-sans text-xs font-bold text-gray-400">/ subject / month</span>
              </div>

              {/* Subject list */}
              <div className="mt-8 border-t border-gray-50 pt-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-purple-900 mb-4">
                  Syllables Included
                </h4>
                <ul className="space-y-3">
                  {oLevelSubjects.map((sub) => (
                    <li key={sub} className="flex items-center space-x-2.5 text-xs text-gray-600">
                      <Check className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" />
                      <span className="font-medium font-sans">{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="block text-center w-full py-3 px-4 font-sans font-black text-[10px] uppercase tracking-wider text-purple-900 bg-purple-50 hover:bg-purple-100 transition-colors rounded"
              >
                Enroll in O-Level
              </a>
            </div>
          </motion.div>

          {/* Card 2: COMBO SPECIAL highlighted card insidebg-purple-900 */}
          <motion.div
            id="pricing-combo"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative bg-gradient-to-br from-purple-800 to-purple-950 text-white rounded p-8 flex flex-col justify-between shadow-lg border border-purple-500/20 md:scale-105 z-10"
          >
            {/* Best Value gold/yellow indicator */}
            <div className="absolute top-6 right-6 flex items-center space-x-1 bg-yellow-400 text-purple-900 text-[8px] font-black tracking-widest uppercase px-3 py-1 rounded shadow-sm">
              <Sparkles className="w-3 h-3 fill-purple-900 text-purple-900" />
              <span>Best Value</span>
            </div>

            <div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-200">
                Combo program
              </span>
              <h3 className="mt-4 font-serif font-black text-2xl text-white">COMBO VALUE BOOKING</h3>
              <p className="text-[11px] text-purple-200/80 mt-0.5 font-light">Enrol in 3 or more subjects</p>
              
              <div className="mt-6 flex items-baseline">
                <span className="font-serif font-black text-4xl text-yellow-300">10% DISCOUNT</span>
              </div>

              {/* Promo Pitch Description */}
              <div className="mt-8 border-t border-purple-700 pt-6">
                <p className="font-sans text-[11px] text-purple-100 leading-relaxed font-light mb-6">
                  Maximize academic results across commercial, analytical, and mathematical tracks. Enroll in <strong className="text-yellow-200 font-bold">3 or more subjects</strong> simultaneously (O-Level or A-Level) and receive a automatic <strong className="text-yellow-200 font-bold">10% flat discount</strong> on your total monthly invoice!
                </p>
                <div className="bg-purple-900/60 p-3 rounded border border-purple-500/10 text-[10px] text-purple-200 font-light italic">
                  ✓ Combines physical home assistance and state-of-the-art nationwide online rooms.
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://wa.me/263774675739"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3.5 px-4 font-sans font-black text-[10px] uppercase tracking-widest text-purple-950 bg-white hover:bg-yellow-300 hover:text-purple-950 transition-all rounded shadow-md space-x-2"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-purple-950" />
                <span>Claim Combo Offer</span>
              </a>
            </div>
          </motion.div>

          {/* Card 3: Advanced Level with border-b-4 border-purple-800 */}
          <motion.div
            id="pricing-alevel"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded border border-gray-150 border-b-4 border-b-purple-800 p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-purple-600 bg-purple-50 px-2 py-0.5 rounded">
                A-LEVEL CLASS
              </span>
              <h3 className="mt-4 font-serif font-black text-xl text-purple-950">Advanced Level</h3>
              <p className="text-[11px] text-gray-500 mt-0.5">Intensified high school focus monthly program</p>
              
              <div className="mt-6 flex items-baseline">
                <span className="font-serif font-black text-5xl text-purple-950">$15</span>
                <span className="ml-2 font-sans text-xs font-bold text-gray-400">/ subject / month</span>
              </div>

              {/* Subject list */}
              <div className="mt-8 border-t border-gray-50 pt-6">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-purple-900 mb-4">
                  Syllables Included
                </h4>
                <ul className="space-y-3">
                  {aLevelSubjects.map((sub) => (
                    <li key={sub} className="flex items-center space-x-2.5 text-xs text-gray-600">
                      <Check className="w-3.5 h-3.5 text-purple-700 flex-shrink-0" />
                      <span className="font-medium font-sans">{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="block text-center w-full py-3 px-4 font-sans font-black text-[10px] uppercase tracking-wider text-purple-900 bg-purple-50 hover:bg-purple-100 transition-colors rounded"
              >
                Enroll in A-Level
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
