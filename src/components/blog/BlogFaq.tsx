import { BlogFaqItem, BlogLanguage } from "@/lib/blog/types";
import { HelpCircle } from "lucide-react";

interface BlogFaqProps {
  faqs?: BlogFaqItem[];
  language?: BlogLanguage;
}

export default function BlogFaq({ faqs, language = "en" }: BlogFaqProps) {
  if (!faqs || faqs.length === 0) return null;

  const isBn = language === "bn";

  return (
    <section
      id="faq"
      className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-md space-y-5"
    >
      <div className="flex items-center gap-2.5 border-b border-slate-800/80 pb-4">
        <HelpCircle className="h-5 w-5 text-cyan-400 shrink-0" />
        <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
          {isBn ? "সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)" : "Frequently Asked Questions"}
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 sm:p-5 space-y-2"
          >
            <h3 className="text-base sm:text-lg font-semibold text-slate-100">
              {faq.question}
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
