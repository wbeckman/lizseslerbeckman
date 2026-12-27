// Header.jsx

import PianoIcon from "./PianoIcon";

const Header = ({ activeTab, onNavClick }) => {
  const navLinks = [
    { name: "Home", href: "Home" },
    { name: "About", href: "About" },
    { name: "Upcoming", href: "Upcoming" },
    { name: "Resonance Trio", href: "Resonance Trio" },
    // { name: "Recordings", href: "Recordings" },
    // { name: "Testimonials", href: "Testimonials" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white text-black z-50">
      <div className="max-w-screen-xl mx-auto flex flex-col items-start gap-2 px-4 py-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
        {/* Left side: ESB + Piano */}
        <div className="flex items-center space-x-3">
          <span
            style={{ fontFamily: "'Mea Culpa', cursive" }}
            className="text-2xl cursor-pointer"
            // Make it behave like a Home button:
            onClick={() => onNavClick('Home')}
          >
            ESB
          </span>
          <PianoIcon />
        </div>

        {/* Right side: Navigation */}
        <nav
          className="flex w-full flex-wrap justify-between gap-x-2 text-sm font-normal min-[480px]:w-auto min-[480px]:gap-x-6 min-[480px]:text-base"
          style={{ fontFamily: "'Instrument Sans', sans-serif" }}
        >
          {navLinks.map((link) => (
            <button
              key={link.name}
              type="button"
              aria-current={activeTab === link.href ? "page" : undefined}
              onClick={() => onNavClick(link.href)}
              className={`${
                activeTab === link.href ? "underline" : ""
              } whitespace-nowrap text-black hover:underline transition-colors`}
            >
              {link.name}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
