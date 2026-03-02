import { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import WhyVaonixSection from "@/components/WhyVaonixSection";
import ProductsSection from "@/components/ProductsSection";
import ScrollytellingSection from "@/components/ScrollytellingSection";
import ComparisonTable from "@/components/ComparisonTable";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SEOHead } from "@/components/SEOHead";
import { useLanguage } from "@/context/LanguageContext";

const Index = () => {
  useScrollReveal();
  const { t, language } = useLanguage();

  useEffect(() => {
    // Smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Vaonix Shop",
    "url": "https://vaonix-shop.fr"
  };

  return (
    <main className="overflow-hidden">
      <SEOHead
        title={language === 'en'
          ? "Vaonix — SFP, SFP+, QSFP, QSFP-DD, OSFP Optical Modules | Multi-vendor compatible"
          : "Vaonix — Modules SFP, SFP+, QSFP, QSFP-DD, OSFP | Compatibilité multi-constructeurs"
        }
        description={language === 'en'
          ? "Reliable optical modules: SFP, SFP+, QSFP, QSFP-DD, OSFP. Performance, multi-vendor compatibility, European stock and expert technical support."
          : "Modules optiques de confiance : SFP, SFP+, QSFP, QSFP-DD, OSFP. Performance, compatibilité multi-constructeurs, stock français et support technique expert."
        }
        url="https://vaonix-shop.fr"
        structuredData={structuredData}
      />

      <HeroSection />
      <WhyVaonixSection />
      <ProductsSection />
      <ScrollytellingSection />
      <ComparisonTable />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
