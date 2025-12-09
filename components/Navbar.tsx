import React, { useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { NavItem } from "../types";
import { useCart } from "../context/CartContext";
import logo from "../assets/LOGO.png";

const NAV_ITEMS: NavItem[] = [
  { label: "About", path: "/about" },
  { label: "Shop", path: "/shop" },
  { label: "Journal & Events", path: "/journal" },
  // { label: "Events", path: "/journal?filter=event" },
];

// Helper to determine class names safely
const getLinkClass = (isActive: boolean, isMobile: boolean) => {
  if (isMobile) {
    return `block pl-3 pr-4 py-2 text-base font-medium transition-colors ${
      isActive
        ? "bg-zinc-50 text-black"
        : "text-zinc-500 hover:bg-zinc-50 hover:border-zinc-300 hover:text-zinc-700"
    }`;
  }
  return `relative inline-flex items-center px-1 pt-1 pb-2 mr-10 text-2xl font-medium transition-colors duration-200 ${
    isActive ? "text-black" : "text-zinc-500 hover:text-zinc-700"
  }`;
};

// Helper to get circle class
const getCircleClass = (isActive: boolean) => {
  return `absolute bottom-3.5 -left-2.5 w-2 h-2 rounded-full border-1 transition-colors duration-200 ${
    isActive ? "border-black bg-black" : "bg-transparent"
  }`;
};

// Component to render nav link with circle indicator
const NavLinkWithCircle: React.FC<{ item: NavItem }> = ({ item }) => {
  const location = useLocation();
  const isActive =
    location.pathname === item.path ||
    (item.path !== "/" && location.pathname.startsWith(item.path));

  return (
    <NavLink to={item.path} className={getLinkClass(isActive, false)}>
      {item.label.toUpperCase()}
      <span className={getCircleClass(isActive)} />
    </NavLink>
  );
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { cartCount } = useCart();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const content = (
    <>
      {/* Logo */}
      {location.pathname !== "/" && (
        <div className="shrink-0 flex items-center mr-12 mt-1.5">
          <Link to="/" className="relative z-10" onClick={closeMenu}>
            <img src={logo} className="w-48" />
          </Link>
        </div>
      )}

      {/* Desktop Menu */}
      <div className="hidden sm:flex sm:space-x-12 mt-1 w-full justify-between">
        <div className="grow-10">
          {NAV_ITEMS.map((item) => (
            <NavLinkWithCircle key={item.path} item={item} />
          ))}
        </div>
        {/* Cart Icon */}
        <Link
          to="/cart"
          className={`align-self-end relative inline-flex items-center px-1 pt-1 pb-2 text-2xl font-medium transition-colors duration-200 ${
            location.pathname === "/cart"
              ? "text-black"
              : "text-zinc-500 hover:text-zinc-700"
          }`}>
          CART
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-mono">
              {cartCount}
            </span>
          )}
          <span
            className={`absolute bottom-3.5 -left-2.5 w-2 h-2 rounded-full border-1 transition-colors duration-200 ${
              location.pathname === "/cart"
                ? "border-black bg-black"
                : "bg-transparent"
            }`}
          />
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="-mr-2 flex items-center sm:hidden">
        <button
          onClick={toggleMenu}
          type="button"
          className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-zinc-500 hover:bg-zinc-100 focus:outline-none"
          aria-controls="mobile-menu"
          aria-expanded={isOpen}>
          <span className="sr-only">Open main menu</span>
          {isOpen ? (
            <svg
              className="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 bg-linear-to-b from-white via-white/70 to-transparent font-canela">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        {location.pathname !== "/" ? (
          <div className="flex justify-between lg:justify-start h-20 items-start">
            {content}
          </div>
        ) : (
          <div className="flex justify-end lg:justify-start h-20 items-start">
            {content}
          </div>
        )}
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div
          className="sm:hidden border-t border-zinc-100 bg-white/90 absolute right-0 text-right top-10 w-screen"
          id="mobile-menu">
          <div className="pt-2 pb-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={({ isActive }) => getLinkClass(isActive, true)}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/cart"
              onClick={closeMenu}
              className={`block pl-3 pr-4 py-2 text-base font-medium transition-colors ${
                location.pathname === "/cart"
                  ? "bg-zinc-50 text-black"
                  : "text-zinc-500 hover:bg-zinc-50 hover:border-zinc-300 hover:text-zinc-700"
              }`}>
              Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
