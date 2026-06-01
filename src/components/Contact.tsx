import { Mail, MapPin, MessageSquare, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_PEOPLE } from '../data';

// Custom WhatsApp SVG Icon
export const WhatsAppIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.761.46 3.475 1.332 5.003L2 22l5.228-1.371a9.927 9.927 0 004.784 1.218h.005c5.502 0 10.001-4.482 10.001-9.988 0-2.662-1.037-5.163-2.92-7.049A9.905 9.905 0 0012.012 2zm6.935 14.103c-.272.748-1.554 1.341-2.148 1.411-.53.064-1.22.115-3.414-.789-2.8-1.155-4.577-4.004-4.717-4.191-.14-.187-1.144-1.521-1.144-2.903 0-1.381.724-2.062.981-2.343.257-.282.56-.352.748-.352h.536c.17 0 .399-.064.623.476.23.555.787 1.916.857 2.053.07.137.118.297.025.485-.093.187-.14.304-.28.468-.14.164-.294.368-.42.493-.14.137-.286.286-.123.567.164.281.729 1.201 1.564 1.944.823.733 1.517.96 1.733 1.053.216.094.34-.023.468-.164.128-.14.56-.655.709-.877.15-.222.3-.187.502-.11.205.07 1.303.613 1.528.725.225.111.375.164.43.257.054.1.054.577-.218 1.325z" />
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Main Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="text-purple-600 text-[10px] font-black uppercase tracking-[0.4em] block mb-3">
            06 — Contact Our Tutors
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-purple-950 tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-4 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed uppercase tracking-[0.05em]">
            Click the channels below to direct message Lawrence or Kennedy instantly.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Cards/Info with Editorial borders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-50/50 p-8 rounded border border-gray-150 space-y-6">
              <h3 className="font-serif font-black text-lg text-purple-950">
                Bulawayo Center Map
              </h3>
              
              {/* Location Node */}
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-9 h-9 rounded bg-purple-100 text-purple-850 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-[11px] uppercase tracking-wider text-purple-950">Location Coverage</h4>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 leading-normal">
                    Bulawayo, Zimbabwe
                  </p>
                </div>
              </div>

              {/* Hours Node */}
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-9 h-9 rounded bg-purple-100 text-purple-850 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-[11px] uppercase tracking-wider text-purple-950">Consultation Times</h4>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 leading-normal">
                    Mon - Sat: 8:00 AM - 6:00 PM CAT
                  </p>
                </div>
              </div>

              {/* Delivery Node */}
              <div className="flex items-start space-x-4">
                <div className="mt-1 w-9 h-9 rounded bg-purple-100 text-purple-850 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-[11px] uppercase tracking-wider text-purple-950">Online Operations</h4>
                  <p className="font-sans text-xs text-gray-500 mt-0.5 leading-normal">
                    Zoom, Google Meet and whiteboard logs.
                  </p>
                </div>
              </div>
            </div>

            {/* Suburb / Service scope note */}
            <p className="font-sans text-xs text-gray-500 leading-relaxed bg-gray-50/35 p-4 rounded border border-gray-100 text-center">
              💡 <strong>Note:</strong> Available for home tutoring in Bulawayo and online sessions nationwide.
            </p>
          </div>

          {/* Right Column: Dynamic WhatsApp CTA Buttons with specific mockup formatting */}
          <div className="lg:col-span-7 bg-purple-50/20 p-8 sm:p-10 rounded border border-purple-100 flex flex-col justify-center items-center text-center space-y-6">
            <div className="space-y-2">
              <span className="text-[9px] font-black tracking-widest uppercase text-purple-600 bg-purple-100/50 px-3 py-1 rounded">
                Direct WhatsApp
              </span>
              <h3 className="font-serif font-black text-2xl text-purple-950 pt-2">
                Launch Instant Discussion
              </h3>
              <p className="font-sans text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                Connect with our expert tutors to coordinate class hours, trial notes, and monthly billing options.
              </p>
            </div>

            <div className="w-full flex flex-col gap-4 max-w-md">
              {CONTACT_PEOPLE.map((tutor) => (
                <motion.a
                  key={tutor.name}
                  href={tutor.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="bg-[#25D366] text-white p-3.5 rounded hover:bg-green-600 active:bg-green-750 transition-colors text-xs font-black uppercase tracking-wider flex items-center justify-between gap-3 shadow-sm"
                >
                  <span className="flex items-center gap-2">
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>💬 Chat with {tutor.name}</span>
                  </span>
                  <span className="text-[10px] font-mono tracking-widest leading-none text-green-50">
                    {tutor.phone}
                  </span>
                </motion.a>
              ))}
            </div>

            <div className="pt-4 border-t border-purple-100/30 w-full">
              <p className="text-[10px] font-sans text-gray-400 capitalize">
                Lawrence &amp; Kennedy are certified high school syllabus mentors.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
