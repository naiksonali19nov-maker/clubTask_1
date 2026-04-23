import { FaLaptop, FaPercent, FaTruck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Landing() {

  const navigate = useNavigate();
  const navItems = ["Catalogue", "Business", "Shopping"];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#2D2A5A] to-[#1E1B4B] text-white overflow-hidden">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 relative z-20">
        <h1 className="text-xl font-bold">Picksell</h1>

        {/* Navbar Links */}
        <div className="hidden md:flex gap-8">

          {navItems.map((item) => (
            <div
              key={item}
              className="relative cursor-pointer group"
            >
              <span className="text-gray-300 group-hover:text-white transition duration-300">
                {item}
              </span>

              {/* Hover underline ONLY */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-blue-400 to-cyan-300 transition-all duration-500 group-hover:w-full shadow-[0_0_8px_rgba(96,165,250,0.8)]"></span>
            </div>
          ))}

        </div>

        {/* Buttons */}
        <div className="space-x-4">

          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 border border-white rounded-lg hover:bg-yellow-400 hover:text-black"
          >
            Sign in
          </button>

          <button className="px-4 py-2 border border-white text-white rounded-lg font-semibold transition-all duration-300 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 hover:scale-110 hover:shadow-xl">
            Get Started
          </button>

        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col md:flex-row items-center px-10 py-20 gap-10">

        {/* Left */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            The hassle-free platform <br />
            to sell globally for less
          </h1>

          <p className="text-gray-300">
            Connect your bank account and start selling to the world today!
          </p>

          <div className="flex gap-4">

            <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 hover:scale-110 hover:shadow-xl">
              Get Started
            </button>

            <button className="border border-white px-6 py-3 rounded-lg transition-all duration-300 hover:bg-yellow-400 hover:text-black hover:border-yellow-400 hover:scale-110 hover:shadow-xl">
              Book a demo
            </button>

          </div>
        </div>

        {/* Right */}
        <div className="flex-1 flex justify-center relative">
          <div className="relative w-64 h-64">

            <div className="absolute w-52 h-52 bg-teal-400 rounded-2xl rotate-12 top-6 left-10"></div>

            <div className="absolute w-52 h-52 bg-red-400 rounded-2xl -rotate-6 top-10 left-0"></div>

            <div className="absolute w-52 h-52 bg-yellow-300 rounded-2xl rotate-6 top-0 left-6 flex items-center justify-center">

              <div className="relative w-full h-full">
                <div className="absolute left-[30%] top-[28%] w-4 h-6 bg-black rounded-full"></div>
                <div className="absolute right-[30%] top-[28%] w-4 h-6 bg-black rounded-full"></div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Curve Line */}
      <div className="absolute bottom-32 left-0 w-full pointer-events-none">
        <svg viewBox="0 0 1440 320">
          <path
            fill="none"
            stroke="#34d399"
            strokeWidth="3"
            d="M0,220 C400,320 900,80 1440,200"
          />
        </svg>
      </div>

      {/* Feature Section */}
      <div className="px-10 pb-20 grid md:grid-cols-3 gap-10 relative z-10">

        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl backdrop-blur-md hover:scale-105 hover:shadow-xl transition-all duration-300">
          <div className="bg-white text-black p-3 rounded-lg">
            <FaLaptop />
          </div>
          <div>
            <h3 className="font-semibold">Instant Web & App</h3>
            <p className="text-gray-300 text-sm">Start selling today</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl backdrop-blur-md hover:scale-105 hover:shadow-xl transition-all duration-300">
          <div className="bg-white text-black p-3 rounded-lg">
            <FaPercent />
          </div>
          <div>
            <h3 className="font-semibold">Integrated payments</h3>
            <p className="text-gray-300 text-sm">&lt;1% transaction fees</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl backdrop-blur-md hover:scale-105 hover:shadow-xl transition-all duration-300">
          <div className="bg-white text-black p-3 rounded-lg">
            <FaTruck />
          </div>
          <div>
            <h3 className="font-semibold">Integrated global delivery</h3>
            <p className="text-gray-300 text-sm">Live tracking</p>
          </div>
        </div>

      </div>

    </div>
  );
}