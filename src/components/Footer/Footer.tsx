import Logo from "../../assets/imges/logo.svg";


export default function Footer() {
  return (
    <footer className="bg-[#1f2334] text-white py-12">
      <div className="max-w-5xl mx-auto px-6">
        {/* Top row: logo + title centered */}
        <div className="flex flex-col items-center md:flex-row md:items-center md:justify-center gap-6 md:gap-12 border-b border-gray-700 pb-8">
          <div className="flex items-center space-x-4">
            <img src={Logo} alt="LMS logo" className="w-12 h-12" />
            <div className="h-10 w-px bg-gray-500" />
            <div className="text-center md:text-left">
              <div className="text-sm text-gray-300">Virtual Class</div>
              <div className="text-lg font-semibold">for Zoom</div>
            </div>
          </div>
        </div>

        {/* Subscribe */}
        <div className="mt-8 flex flex-col items-center">
          <h3 className="text-lg text-gray-300 font-medium mb-4">Subscribe to get our Newsletter</h3>
          <form className="flex items-center w-full max-w-lg">
            <input
              type="email"
              placeholder="Write Your Email"
              className="flex-1 px-5 py-3 rounded-full text-gray-300 focus:outline-none"
              style={{ border: '1px solid #83839A' }}
              required
            />
            <button
              type="submit"
              className="ml-4 bg-gradient-to-br from-[#49BBBD] to-[#2aa9a9] text-white px-6 py-2 rounded-full shadow-lg hover:opacity-95 transition"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Links and copyright */}
        <div className="mt-10 pt-8 border-t border-gray-700 flex flex-col md:flex-row md:items-center md:justify-between text-sm text-gray-400">
          <div className="flex items-center justify-center space-x-4 mb-4 md:mb-0">
            <a href="/careers" className="hover:underline">Careers</a>
            <span>|</span>
            <a href="/privacy-policy" className="hover:underline">Privacy Policy</a>
            <span>|</span>
            <a href="/terms" className="hover:underline">Terms & Conditions</a>
          </div>

          <div className="text-center md:text-right text-gray-400">
            <div>© 2026 Class Technologies Inc.</div>
            <div>
              Developed by <a href="https://www.linkedin.com/in/samar-khaled-abdradi" target="_blank" rel="noopener noreferrer" className="text-[#49BBBD] hover:underline">Samar, Khaled</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
