import { useTranslation } from "react-i18next";

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const isEnglish = i18n.language === "en";

  const toggleLanguage = () => {
    i18n.changeLanguage(isEnglish ? "es" : "en");
  };

  return (
    <button
      onClick={toggleLanguage}
      className="relative w-24 h-10 bg-gray-200 rounded-full p-1 flex items-center"
    >
      {/* Slider */}
      <div
        className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-full shadow-md transition-all duration-300 ${
          isEnglish ? "left-[calc(50%+2px)]" : "left-1"
        }`}
      />

      {/* Labels */}
      <div className="relative z-10 flex w-full text-sm font-semibold">
        <div className="w-1/2 flex justify-center items-center">
          <span className={!isEnglish ? "text-black" : "text-gray-500"}>
            ES
          </span>
        </div>
        <div className="w-1/2 flex justify-center items-center">
          <span className={isEnglish ? "text-black" : "text-gray-500"}>
            <i> </i>EN
          </span>
        </div>
      </div>
    </button>
  );
};

export default LanguageSelector;
