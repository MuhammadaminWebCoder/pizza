import { AboutSection, Header, Categories, HeroSection, PortfolioSection, Products } from "@/modules";
import ErrorBoundary from "@/components/ErrorBoundary";

export default function Home() {
  return (
    <ErrorBoundary>
      <main className="min-h-screen overflow-hidden bg-white">
        <Header />
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <section id="menu" className="bg-[#fff7ec] py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1340px] px-5 sm:px-8 lg:px-11">
            <Categories />
            <Products />
          </div>
        </section>
      </main>
    </ErrorBoundary>
  );
}
