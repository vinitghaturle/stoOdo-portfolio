import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "../ui/ResizableNavbar";

const NAV_ITEMS = [
  { name: "About", link: "#about" },
  { name: "Story", link: "#story" },
  { name: "Work", link: "#work" },
  { name: "Services", link: "#services" },
];

export default function PortfolioNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Navbar>
      <NavBody>
        <NavbarLogo href="#top" label="STOODO" />
        <NavItems items={NAV_ITEMS} />
        <div className="rnav-actions">
          <NavbarButton href="#work" variant="secondary">
            Projects
          </NavbarButton>
          <NavbarButton href="#contact" variant="gradient">
            Let&apos;s Talk
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo href="#top" label="STOODO" />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={`mobile-link-${idx}`}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="rnav-mobile-link"
            >
              {item.name}
            </a>
          ))}
          <div className="rnav-mobile-actions">
            <NavbarButton
              href="#work"
              onClick={() => setIsMobileMenuOpen(false)}
              variant="primary"
              className="rnav-btn--full"
            >
              Projects
            </NavbarButton>
            <NavbarButton
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              variant="gradient"
              className="rnav-btn--full"
            >
              Let&apos;s Talk
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
