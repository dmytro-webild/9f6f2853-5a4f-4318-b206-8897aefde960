import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarCentered from '@/components/ui/NavbarCentered';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    {
      "name": "Features",
      "href": "#features"
    },
    {
      "name": "Pricing",
      "href": "#pricing"
    },
    {
      "name": "About",
      "href": "#about"
    },
    {
      "name": "Hero",
      "href": "#hero"
    },
    {
      "name": "Products",
      "href": "#products"
    },
    {
      "name": "Faq",
      "href": "#faq"
    }
  ];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="noiseGradient" heroBackground="horizonGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarCentered
          logo="AI Studio"
          ctaButton={{
            text: "Get Started",
            href: "#contact",
          }}
          navItems={navItems}
        />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimple
          brand="AI Studio"
          columns={[
            {
              title: "Products",
              items: [
                {
                  label: "UI Engine",
                  href: "#",
                },
                {
                  label: "Analytics",
                  href: "#",
                },
              ],
            },
            {
              title: "Support",
              items: [
                {
                  label: "Help",
                  href: "#",
                },
                {
                  label: "Docs",
                  href: "#",
                },
              ],
            },
          ]}
          copyright="© 2024 AI Studio. All rights reserved."
          links={[
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ]}
        />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}