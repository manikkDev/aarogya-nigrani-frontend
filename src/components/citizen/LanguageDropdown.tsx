import { useLanguage, LANGUAGE_LABELS, type Language } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

const LanguageDropdown = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded-xl border border-border/50 px-3 py-2 shadow-sm">
      <Globe className="w-4 h-4 text-primary shrink-0" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Language)}
        className="bg-transparent text-sm font-semibold text-foreground cursor-pointer focus:outline-none appearance-none pr-4"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right center' }}
      >
        {(Object.keys(LANGUAGE_LABELS) as Language[]).map((key) => (
          <option key={key} value={key}>
            {LANGUAGE_LABELS[key]}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageDropdown;
