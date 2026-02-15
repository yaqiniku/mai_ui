"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Button from "./Button";
import LanguageSelector from "./LanguageSelector";

interface MenuItem {
  label: string;
  href?: string;
  subMenu?: { label: string; href: string }[];
}

const menuItems: MenuItem[] = [
  {
    label: "Homepage",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Product",
    subMenu: [
      { label: "Security Services", href: "/product/1" },
      { label: "Hardware", href: "/product/2" },
    ],
  },
  {
    label: "Find Dealer",
    href: "/dealer",
  },
  {
    label: "Media & Information",
    subMenu: [
      { label: "News", href: "/news" },
      { label: "Brochure", href: "/brochure" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  {
    label: "Warranty Claim",
    href: "/warranty",
  },
];

// Konfigurasi Shop Button
const shopButtonConfig = {
  text: "Shop Now",
  href: "/shop",
};

// ============================================
// KOMPONEN HEADER
// ============================================
export default function Header() {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [currentLang, setCurrentLang] = useState("EN");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMouseEnter = (label: string) => {
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    setOpenDropdown(null);
  };

  // Check if menu is active
  const isActive = (href?: string) => {
    if (!href) return false;
    return pathname === href;
  };

  // Check if dropdown has active submenu
  const hasActiveSubmenu = (subMenu?: { label: string; href: string }[]) => {
    if (!subMenu) return false;
    return subMenu.some((item) => pathname === item.href);
  };

  return (
    <header className="w-full bg-white border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-gray-700 font-medium text-sm">
            {menuItems.map((item, index) => {
              if (item.subMenu) {
                const isDropdownActive = hasActiveSubmenu(item.subMenu);
                return (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button 
                      className={`flex items-center gap-1 hover:text-blue-900 transition-colors pb-1 ${
                        isDropdownActive ? "text-blue-900 border-b-2 border-blue-900" : ""
                      }`}
                    >
                      {item.label} <ChevronDown size={16} />
                    </button>

                    {openDropdown === item.label && (
                      <div className="absolute top-8 left-0 bg-white shadow-lg rounded-xl p-4 min-w-[200px] z-50">
                        {item.subMenu.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className={`block py-2 hover:text-blue-900 transition-colors ${
                              pathname === subItem.href ? "text-blue-900 font-semibold" : ""
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={index}
                  href={item.href || "#"}
                  className={`hover:text-blue-900 transition-colors pb-1 whitespace-nowrap ${
                    isActive(item.href) ? "text-blue-900" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Side - Desktop */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <LanguageSelector
              currentLang={currentLang}
              onLanguageChange={setCurrentLang}
            />
            <Button 
              text="Contact Us" 
              href="/contact" 
              size="small"
              iconSize={15}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-gray-700 ml-auto"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 md:top-20 bg-black bg-opacity-50 z-40" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-16 md:top-20 right-0 h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] w-80 max-w-[85%] bg-white shadow-xl transform transition-transform duration-300 z-50 overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="p-6 space-y-4">
          {menuItems.map((item, index) => {
            if (item.subMenu) {
              const isDropdownActive = hasActiveSubmenu(item.subMenu);
              const isOpen = openDropdown === item.label;
              
              return (
                <div key={index}>
                  <button
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`w-full flex items-center justify-between py-2 font-medium ${
                      isDropdownActive ? "text-blue-900" : "text-gray-700"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pl-4 mt-2 space-y-2">
                      {item.subMenu.map((subItem, subIndex) => (
                        <Link
                          key={subIndex}
                          href={subItem.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block py-2 text-sm ${
                            pathname === subItem.href
                              ? "text-blue-900 font-semibold"
                              : "text-gray-600 hover:text-blue-900"
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={index}
                href={item.href || "#"}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-2 font-medium ${
                  isActive(item.href) ? "text-blue-900" : "text-gray-700 hover:text-blue-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-6 border-t space-y-4">
            <LanguageSelector
              currentLang={currentLang}
              onLanguageChange={setCurrentLang}
            />
            <Button 
              text="Contact Us" 
              href="/contact" 
              size="small"
              iconSize={15}
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        </nav>
      </div>
    </header>
  );
}
