import { Link } from "react-router";
import type { MainNavItem } from "@/types";
import { Icons } from "@/components/icons";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";

interface MainNavigationProps {
  items?: MainNavItem[];
}

export default function MobileNavigation({ items }: MainNavigationProps) {
  const [isDesktop, setIsDesktop] = useState(false);
  const query = "(min-width: 1024px)";

  useEffect(() => {
    function onChange(event: MediaQueryListEvent) {
      setIsDesktop(event.matches);
    }
    const result = matchMedia(query);
    result.addEventListener("change", onChange);

    return () => result.removeEventListener("change", onChange);
  }, [query]);

  if (isDesktop) return null;

  return (
    <div className="flex w-full items-center justify-between lg:hidden">
      <Link
        to="/"
        className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground"
        aria-label="Home"
      >
        <Icons.logo className="size-6" aria-hidden="true" />
      </Link>
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="link"
              size="icon"
              className="size-10 rounded-xl border bg-background  transition-all hover:bg-accent"
            />
          }
        >
          <Icons.menu className="size-5" aria-hidden="true" />
          <span className="sr-only">Toggle Menu</span>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="flex w-75 flex-col gap-0 p-0 sm:w-90"
        >
          {/* Header */}
          <div className="flex h-16 items-center border-b px-6">
            <SheetClose
              render={<Link to="/" className="flex items-center gap-3" />}
            >
              <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Icons.logo className="size-6" aria-hidden="true" />
              </div>

              <span className="text-base font-bold tracking-tight">
                {siteConfig.name}
              </span>

              <span className="sr-only">Home</span>
            </SheetClose>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1">
            <div className="space-y-6 px-5 py-7">
              <div>
                <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                  Menu
                </p>

                {/* Dropdown Navigation */}
                {items?.[0]?.card && (
                  <Accordion className="w-full">
                    <AccordionItem value="main-menu" className="border-b-0">
                      <AccordionTrigger className="rounded-xl px-3 py-3 text-sm font-medium hover:bg-accent hover:no-underline">
                        {items[0].title}
                      </AccordionTrigger>

                      <AccordionContent className="pb-2 pt-1">
                        <div className="ml-4 flex flex-col gap-1 border-l pl-3">
                          {items[0].card.map((item) => (
                            <SheetClose
                              key={item.title}
                              render={
                                <Link
                                  to={String(item.href)}
                                  className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                                />
                              }
                            >
                              {item.title}
                            </SheetClose>
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}

                {/* Regular Navigation */}
                <div className="mt-2 flex flex-col gap-1">
                  {items?.[0]?.menu?.map((item) => (
                    <SheetClose
                      key={item.title}
                      render={
                        <Link
                          to={String(item.href)}
                          className="flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                        />
                      }
                    >
                      {item.title}
                    </SheetClose>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>

          {/* Footer */}
          <div className="border-t bg-muted/30 px-6 py-5">
            <p className="text-sm font-semibold">{siteConfig.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
