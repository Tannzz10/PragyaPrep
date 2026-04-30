import { useEffect, useState } from "react";
import { FiMenu, FiX, FiBell, FiSun, FiMoon, FiUser } from "react-icons/fi";

const sectionIds = ["Home", "AboutUs", "Topics", "Practice", "Dashboard"];

export const Header = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("#Home");
  const [darkMode, setDarkMode] = useState(false); // Light mode default

  // Handle dark mode toggle
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  // Prevent background scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? "hidden" : "auto";
  }, [showMobileMenu]);

  // Scrollspy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(`#${entry.target.id}`);
        });
      },
      { threshold: 0.5 }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  // Smooth scroll
  const handleNavClick = (href) => {
    setActiveLink(href);
    setShowMobileMenu(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-white via-blue-50 to-white shadow-lg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 py-3 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 text-transparent bg-clip-text cursor-pointer">
          SilentVoice
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700">
          {sectionIds.map((id) => {
            const href = `#${id}`;
            return (
              <li
                key={id}
                onClick={() => handleNavClick(href)}
                className={`cursor-pointer hover:text-orange-500 transition relative ${
                  activeLink === href
                    ? "text-orange-500 after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-orange-500 after:bottom-[-4px] after:left-0"
                    : ""
                }`}
              >
                {id === "AboutUs"
                  ? "About Us"
                  : id.charAt(0).toUpperCase() + id.slice(1)}
              </li>
            );
          })}
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative cursor-pointer group">
            <FiBell className="text-gray-600 text-xl hover:text-orange-500 transition" />
            <span className="absolute top-[-6px] right-[-6px] bg-red-500 text-white text-[10px] font-bold rounded-full px-[5px] py-[1px]">
              2
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
          >
            {darkMode ? (
              <FiSun className="text-yellow-400" />
            ) : (
              <FiMoon className="text-gray-600" />
            )}
          </button>

          {/* User Icon */}
          <div className="cursor-pointer p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition">
            <FiUser className="text-gray-700 text-xl" />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(true)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-200 transition"
          >
            <FiMenu className="text-2xl text-gray-700" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] sm:w-[60%] bg-white text-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          showMobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-5 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-blue-700">Menu</h2>
          <FiX
            className="text-2xl cursor-pointer hover:text-orange-500"
            onClick={() => setShowMobileMenu(false)}
          />
        </div>

        <ul className="flex flex-col gap-6 mt-6 px-6 text-lg font-medium">
          {sectionIds.map((id) => {
            const href = `#${id}`;
            return (
              <li
                key={id}
                onClick={() => handleNavClick(href)}
                className={`cursor-pointer hover:text-orange-500 transition ${
                  activeLink === href ? "text-orange-500" : ""
                }`}
              >
                {id === "AboutUs"
                  ? "About Us"
                  : id.charAt(0).toUpperCase() + id.slice(1)}
              </li>
            );
          })}
        </ul>

        {/* Mobile Bottom Icons */}
        <div className="mt-10 flex justify-center gap-6 text-2xl text-gray-600">
          <FiBell className="hover:text-orange-500 transition" />
          <FiUser className="hover:text-orange-500 transition" />
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? (
              <FiSun className="text-yellow-400 hover:scale-110 transition" />
            ) : (
              <FiMoon className="text-gray-600 hover:scale-110 transition" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
