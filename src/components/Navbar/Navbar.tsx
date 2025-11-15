import Logo from "../../assets/imges/logo.svg";

export default function Navbar() {
  return (
    <nav className="bg-[#49BBBD] text-white">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* الشعار مع كلمة TOTC */}
          <div className="flex items-center space-x-2">
            {/* use <img> because SVGR isn't configured; import gives a URL */}
            <img src={Logo} className="w-8 h-8" alt="TOTC logo" />
<a href="index.html" className="font-bold text-xl">TOTC</a>
          </div>

        {/* قائمة التنقل */}
        <ul className="flex space-x-6">
          <li>
            <a href="/home" className="hover:text-gray-200">Home</a>
          </li>
          <li>
            <a href="/about" className="hover:text-gray-200">About</a>
          </li>
          <li>
            <a href="/career" className="hover:text-gray-200">Career</a>
          </li>
          <li>
            <a href="/courses" className="hover:text-gray-200">Courses</a>
          </li>
          <li>
            <a href="/blog" className="hover:text-gray-200">Blog</a>
          </li>
        </ul>

        {/* أزرار تسجيل الدخول والتسجيل */}
        <div className="flex space-x-4 items-center">
          <a
            href="/login"
            className="px-4 py-2 rounded border border-transparent hover:bg-white hover:text-[#49BBBD] transition-colors duration-300 cursor-pointer"
            style={{ borderRadius: "50px" }}
          >
            Login
          </a>
          <a
            href="/signup"
            className="px-4 py-2 rounded border border-transparent hover:bg-white hover:text-[#49BBBD] transition-colors duration-300 cursor-pointer"
            style={{ borderRadius: "50px" }}
          >
            Sign Up
          </a>
        </div>
      </div>
    </nav>
  );
}
