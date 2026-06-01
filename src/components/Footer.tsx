export default function Footer() {
  const currentYear = 2025; // As strictly specified in user prompt

  return (
    <footer
      id="footer-main"
      className="bg-gray-900 text-white py-12 border-t border-gray-800 text-[10px] uppercase tracking-[0.15em] font-medium"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Block */}
          <div className="text-center md:text-left opacity-75">
            &copy; {currentYear} K2 Home and Online Tutoring. Bulawayo, Zimbabwe. All rights reserved.
          </div>

          {/* Right Block */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-purple-300">
            <span>Nationwide Online</span>
            <span className="opacity-40">•</span>
            <span>Home Tutoring Bulawayo</span>
          </div>

        </div>
      </div>
    </footer>
  );
}
