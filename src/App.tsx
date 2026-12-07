/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutProjectSection } from './components/AboutProjectSection';
import { CategoriesSection } from './components/CategoriesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { KnowMunicipalitySection } from './components/KnowMunicipalitySection';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A2320]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <InteractiveMapSection />
        <CategoriesSection />
        <KnowMunicipalitySection />
        <AboutProjectSection />
      </main>
      <Footer />
    </div>
  );
}
