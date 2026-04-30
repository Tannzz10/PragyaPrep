import { Facebook, Instagram, Linkedin, Github, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-orange-500 to-yellow-400 dark:from-gray-800 dark:to-gray-900 text-white py-10 px-6 transition-all duration-500">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo & Description */}
        <div>
          <h2 className="text-3xl font-extrabold mb-3 tracking-wide">
            Pragya<span className="text-gray-900 dark:text-yellow-400">Prep</span>
          </h2>
          <p className="text-sm opacity-90">
            Master aptitude the smart way — an intelligent learning platform integrating
            conceptual learning, real-time practice, and personalized progress tracking.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 uppercase">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {["Home", "About", "Topics", "Contact"].map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-gray-900 dark:hover:text-yellow-300 transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 uppercase">Contact</h3>
          <p className="text-sm opacity-90 flex items-center gap-2">
            <Mail className="w-4 h-4" /> support@pragyaprep.com
          </p>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 uppercase">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-white/30 mt-8 pt-5 text-center text-sm opacity-90">
        © {new Date().getFullYear()} PragyaPrep. All Rights Reserved.
      </div>
    </footer>
  );
};
