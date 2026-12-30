import { useState } from 'react';
import { ARTICLES } from './data/articles';
import type { Article } from './data/types';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { EastWestDivider } from './components/layout/EastWestDivider';
import { SearchModal } from './components/layout/SearchModal';
import { HeroSection } from './components/home/HeroSection';
import { CategoryCards } from './components/home/CategoryCards';
import { EditorialMagazine, type QuickToolId } from './components/home/EditorialMagazine';
import { QaAccordion } from './components/home/QaAccordion';
import { VanXuongTimeline } from './components/home/VanXuongTimeline';
import { ArticleDrawer } from './components/article/ArticleDrawer';
import { EsotericToolsHub } from './components/tools/EsotericToolsHub';

export default function App() {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeToolTab, setActiveToolTab] = useState<QuickToolId>('tarot');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectQuickTool = (tool: QuickToolId) => {
    setActiveToolTab(tool);
    scrollToSection('ung-dung');
  };

  return (
    <div className="min-h-screen paper-texture text-ink flex flex-col">
      <Header
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateSection={scrollToSection}
      />

      <main className="flex-1">
        <HeroSection
          onStartJourney={() => scrollToSection('ung-dung')}
          onReadLatest={() => setActiveArticle(ARTICLES[0])}
        />

        <CategoryCards onSelectCategory={scrollToSection} />

        <EditorialMagazine
          onSelectArticle={setActiveArticle}
          onSelectQuickTool={handleSelectQuickTool}
        />

        <EastWestDivider className="my-14" />

        <EsotericToolsHub
          activeTab={activeToolTab}
          onTabChange={setActiveToolTab}
        />

        <EastWestDivider className="my-14" />

        <QaAccordion />

        <EastWestDivider className="my-14" />

        <VanXuongTimeline />
      </main>

      <Footer />

      <ArticleDrawer
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectArticle={setActiveArticle}
        onNavigateSection={scrollToSection}
      />
    </div>
  );
}
