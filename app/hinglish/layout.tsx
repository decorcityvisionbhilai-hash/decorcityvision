import { htmlLang } from "@/lib/i18n";

// The root <html> is lang="en"; this marks the Hinglish subtree correctly for
// screen readers, browser translation prompts and search engines.
export default function HinglishLayout({ children }: { children: React.ReactNode }) {
  return <div lang={htmlLang.hi}>{children}</div>;
}
