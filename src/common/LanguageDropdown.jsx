/* eslint-disable no-unused-vars */
import React, { useEffect, useMemo, useRef, useState } from "react";

const LanguageDropdown = ({ setIsOpen, isOpen }) => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [googleTranslateLoaded, setGoogleTranslateLoaded] = useState(false);
  const dropdownRef = useRef(null);
  const googleTranslateRef = useRef(null);

  const languages = useMemo(
    () => [
      { code: "en", name: "English", icon: "https://flagcdn.com/gb.svg" },
      { code: "fr", name: "French", icon: "https://flagcdn.com/fr.svg" },
      { code: "pt", name: "Portuguese", icon: "https://flagcdn.com/br.svg" },
      { code: "es", name: "Spanish", icon: "https://flagcdn.com/es.svg" },
      { code: "de", name: "German", icon: "https://flagcdn.com/de.svg" },
      { code: "ar", name: "Arabic", icon: "https://flagcdn.com/sa.svg" },
      { code: "ht", name: "Haitian Creole", icon: "https://flagcdn.com/ht.svg" },
    ],
    []
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsOpen]);

  useEffect(() => {
    // Initialize with saved language or default to English
    const savedLanguage = localStorage.getItem("selectedLanguage") || "en";
    setSelectedLanguage(savedLanguage);

    const initializeGoogleTranslate = () => {
      window.googleTranslateElementInit = () => {
        googleTranslateRef.current =
          new window.google.translate.TranslateElement(
            {
              pageLanguage: "en",
              includedLanguages: languages.map((lang) => lang.code).join(","),
              layout:
                window.google.translate.TranslateElement.InlineLayout
                  .HORIZONTAL,
              autoDisplay: false,
            },
            "google_translate_element"
          );

        // Set the initial language after Google Translate loads
        setTimeout(() => {
          const select = document.querySelector(".goog-te-combo");
          if (select) {
            select.value = savedLanguage;
            const event = new Event("change", { bubbles: true });
            select.dispatchEvent(event);
            setGoogleTranslateLoaded(true);
          }
        }, 1000);
      };

      if (!window.google || !window.google.translate) {
        const script = document.createElement("script");
        script.src =
          "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      } else {
        window.googleTranslateElementInit();
      }
    };

    initializeGoogleTranslate();

    return () => {
      if (window.googleTranslateElementInit) {
        delete window.googleTranslateElementInit;
      }
    };
  }, [languages]);

  const handleLanguageChange = (langCode) => {
    setSelectedLanguage(langCode);
    localStorage.setItem("selectedLanguage", langCode);
    setIsOpen(false);

    const applyTranslation = () => {
      const select = document.querySelector(".goog-te-combo");
      if (select) {
        select.value = langCode;
        const event = new Event("change", { bubbles: true });
        select.dispatchEvent(event);
      } else {
        setTimeout(applyTranslation, 300);
      }
    };

    applyTranslation();
  };

  const currentLanguage =
    languages.find((lang) => lang.code === selectedLanguage) || languages[0];

  return (
    <div className="language-selector">
      {/* Hidden Google Translate Element */}
      <div id="google_translate_element" style={{ display: "none" }}></div>

      {/* Custom Dropdown */}
      <div className="relative" ref={dropdownRef}>
        {isOpen && (
          <div className="absolute  mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
            <div className="py-1">
              {languages.map((language) => (
                <button
                  key={language.code}
                  type="button"
                  onClick={() => handleLanguageChange(language.code)}
                  className={`flex items-center w-full px-4 py-2 md:py-3 text-sm text-left ${selectedLanguage === language.code
                      ? "bg-white text-custom-primary"
                      : "text-gray-700 hover:bg-orange-50"
                    }`}
                >
                  <img
                    src={language.icon}
                    alt={language.name}
                    className="w-5 h-5 mr-3 rounded-full object-cover"
                  />
                  <p translate="no"> {language.name}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageDropdown;
