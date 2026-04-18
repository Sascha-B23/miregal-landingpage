import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function AnimatedHero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["entscheiden", "kochen", "einkaufen gehen", "Rezepte sammeln", "Meal Prep machen", "planen"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full">
      <div className="mx-auto max-w-[var(--container-max-width)]">
        <div className="flex flex-col items-center justify-center gap-8 py-2 lg:py-4">
          <div>
            <Button
              variant="secondary"
              size="sm"
              className="gap-4"
              style={{
                fontFamily: "var(--font-family-body)",
                backgroundColor: "var(--color-primary-light)",
                color: "var(--color-primary)",
                borderRadius: "var(--radius-full)",
              }}
            >
              <span data-de="Für Paare, die gerne kochen" data-en="For couples who love to cook">
                Für Paare, die gerne kochen
              </span>
              <MoveRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-col gap-4">
            <h1
              className="max-w-2xl text-center text-5xl tracking-tighter md:text-7xl"
              style={{
                fontFamily: "var(--font-family-display)",
                color: "var(--color-text-primary)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              <span>Weil man nicht alleine</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold"
                    style={{ color: "var(--color-primary)" }}
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
              <span>will.</span>
            </h1>

            <p
              className="max-w-2xl text-center text-lg leading-relaxed tracking-tight md:text-xl"
              style={{
                fontFamily: "var(--font-family-body)",
                color: "var(--color-text-secondary)",
              }}
            >
              <span
                data-de={`Rezepte sammeln, gemeinsam entscheiden, eine Einkaufsliste. MirEgal macht Schluss mit der täglichen Frage \u201EWas essen wir?\u201C`}
                data-en={`Save recipes, agree together, one grocery list. MirEgal ends the nightly "what are we eating?" loop.`}
              >
                Rezepte sammeln, gemeinsam entscheiden, eine Einkaufsliste.
                {" "}MirEgal macht Schluss der täglichen Frage {"\u201E"}Was essen wir?{"\u201C"}
              </span>
            </p>
          </div>
          <div className="flex flex-row gap-3">
            <a
              href="#cta"
              id="cta-hero-appstore"
              data-cta="hero-appstore"
              className="inline-flex min-h-[52px] items-center gap-3 px-6 py-3 text-white transition-all duration-150 ease-out hover:scale-[1.03] hover:brightness-125 md:min-h-[56px]"
              style={{
                backgroundColor: "var(--color-text-primary)",
                borderRadius: "var(--radius-md)",
              }}
              aria-label="Download on the App Store"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 21.99 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 21.99C7.79 22.03 6.8 20.68 5.96 19.47C4.25 16.99 2.97 12.5 4.7 9.56C5.55 8.1 7.13 7.19 8.82 7.17C10.1 7.15 11.32 8.04 12.11 8.04C12.91 8.04 14.37 6.96 15.92 7.13C16.57 7.16 18.39 7.39 19.56 9.04C19.47 9.1 17.39 10.28 17.41 12.79C17.44 15.79 20.06 16.82 20.09 16.83C20.07 16.89 19.67 18.27 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" fill="currentColor"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] font-normal leading-tight opacity-80" data-de="Laden im" data-en="Download on the">Laden im</div>
                <div className="text-sm font-semibold leading-tight">App Store</div>
              </div>
            </a>
            <a
              href="#cta"
              id="cta-hero-playstore"
              data-cta="hero-playstore"
              className="inline-flex min-h-[52px] items-center gap-3 px-6 py-3 text-white transition-all duration-150 ease-out hover:scale-[1.03] hover:brightness-125 md:min-h-[56px]"
              style={{
                backgroundColor: "var(--color-text-primary)",
                borderRadius: "var(--radius-md)",
              }}
              aria-label="Get it on Google Play"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734c0-.382.218-.72.548-.894L3.61 1.814ZM14.5 12.707l2.55 2.55-8.97 5.1 6.42-7.65ZM17.71 10.12l2.96 1.686a1 1 0 0 1 0 1.738L17.71 15.23l-2.83-3.23 2.83-2.88ZM8.08 3.643l8.97 5.1-2.55 2.55-6.42-7.65Z" fill="currentColor"/>
              </svg>
              <div className="text-left">
                <div className="text-[10px] font-normal leading-tight opacity-80" data-de="Jetzt bei" data-en="Get it on">Jetzt bei</div>
                <div className="text-sm font-semibold leading-tight">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export { AnimatedHero };
