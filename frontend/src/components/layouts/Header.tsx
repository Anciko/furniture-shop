import { ModeToggle } from "../mode-toggle";
import MainNavigation from "../shared/MainNavigation";
import MobileNavigation from "../shared/MobileNavigation";
import { siteConfig } from "@/config/site";
function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background">
      <div className="section-container flex h-16 items-center gap-3">
        <MainNavigation items={siteConfig.mainNav} />
        <MobileNavigation items={siteConfig.mainNav} />
        <div className="flex flex-1 items-center justify-end mr-8 ">
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}

export default Header;
