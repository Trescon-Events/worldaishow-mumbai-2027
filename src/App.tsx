import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgressBar } from './components/ScrollReveal';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SeriesHighlightsSection } from './components/SeriesHighlightsSection';
import { AftermovieSection } from './components/AftermovieSection';
import { SpeakersSection } from './components/SpeakersSection';
import { AgendaSection } from './components/AgendaSection';
import { WhosInTheRoomSection } from './components/WhosInTheRoomSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PartnerWithUsSection } from './components/PartnerWithUsSection';
import { TicketsSection } from './components/TicketsSection';
import { FaqSection } from './components/FaqSection';
import { OrganizerSection } from './components/OrganizerSection';
import { SITE_META } from './data/siteData';
import { FooterSection } from './components/FooterSection';
import { RouterProvider, useRouter } from './router/Router';
import { FORM_PAGES } from './data/innerPagesData';
import {
  AttendAssociationPartnerPage,
  AttendDelegatePage,
  AttendMediaPartnerPage,
  AttendOverviewPage,
  AttendSponsorPage,
} from './pages/AttendPages';
import {
  AgendaCallForSpeakersPage,
  AgendaOverviewPage,
  AgendaSchedulePage,
  AgendaThemesPage,
  AgendaVisionPage,
} from './pages/AgendaPages';
import { SpeakersPage } from './pages/SpeakersPage';
import { ExhibitionPage, PartnersPage } from './pages/PartnersAndExhibitionPages';
import {
  AIMatchmakingPage,
  AttendeeAppPage,
  NetworkingOverviewPage,
  PhotoGalleryPage,
} from './pages/NetworkingPages';
import { EnquiryOrOnboardingPage } from './pages/FormPages';
import { AgendaDisplayPage, SessionTrackerPage } from './pages/UtilityPages';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'World AI Show: The Enterprise Edition | Mumbai 2027',
  '/attend': 'Attend | World AI Show: The Enterprise Edition | Mumbai 2027',
  '/attend/delegate': 'Delegate Pass | Attend | World AI Show: The Enterprise Edition | Mumbai 2027',
  '/attend/sponsor': 'Commercial Packages & Booth Standards | Attend | World AI Show: Mumbai 2027',
  '/attend/media-partner': 'Press Accreditation | Attend | World AI Show: Mumbai 2027',
  '/attend/association-partner': 'Trade Bodies & Alliances | Attend | World AI Show: Mumbai 2027',
  '/agenda': 'Executive Programme | World AI Show: The Enterprise Edition | Mumbai 2027',
  '/agenda/agenda': 'Full 2-Day Timeline | Agenda | World AI Show: Mumbai 2027',
  '/agenda/the-2030-vision': 'Enterprise AI Value & India Series Trajectory | Agenda | World AI Show: Mumbai 2027',
  '/agenda/themes': 'The 5 Master Content Pillars | Agenda | World AI Show: Mumbai 2027',
  '/agenda/call-for-speakers': 'Call for Enterprise Speakers | Agenda | World AI Show: Mumbai 2027',
  '/speakers': 'Speakers Hub | World AI Show: The Enterprise Edition | Mumbai 2027',
  '/partners': 'Partners & Sponsors | World AI Show: The Enterprise Edition | Mumbai 2027',
  '/exhibition': 'Exhibition & Booth Footprints | World AI Show: Mumbai 2027',
  '/networking': 'Networking Suite | World AI Show: The Enterprise Edition | Mumbai 2027',
  '/networking/ai-matchmaking': 'AI Matchmaking | Networking | World AI Show: Mumbai 2027',
  '/networking/attendee-app': 'Attendee App | Networking | World AI Show: Mumbai 2027',
  '/networking/photo-gallery': 'Photo Gallery | Networking | World AI Show: Mumbai 2027',
  '/agenda-display': 'Agenda TV Display | World AI Show: Mumbai 2027',
  '/session-tracker': 'Session Tracker | World AI Show: Mumbai 2027',
  '/home-v2': 'World AI Show: The Enterprise Edition | Mumbai 2027 (Hero Preview V2)',
  '/home-v3': 'World AI Show: The Enterprise Edition | Mumbai 2027 (Hero Preview V3)',
};

/** Exact, untouched existing Home Page */
const HomePageContent: React.FC<{ heroVideoSrc?: string; heroPosterSrc?: string }> = ({
  heroVideoSrc,
  heroPosterSrc,
}) => (
  <>
    {/* 2. Hero */}
    <HeroSection videoSrc={heroVideoSrc} posterSrc={heroPosterSrc} />

    {/* 3 & 4. Combined Series Highlights / Our Reach Auto-Shifting Band */}
    <SeriesHighlightsSection />

    {/* What Clients Say About Us Video Showcase */}
    <AftermovieSection
      id="client-stories"
      widgetId={1}
      headingLead="What clients"
      headingAccent="say about us"
      videoUrl={SITE_META.youtubeReelUrl}
      videoTitle="What Clients Have to Say About World AI Show India Edition"
      posterCaption="WORLD AI SHOW INDIA — WHAT CLIENTS SAY ABOUT US"
      showTopBorder={false}
    />

    {/* 5. Past Series Speakers */}
    <SpeakersSection />

    {/* 6. Five pillars */}
    <AgendaSection />

    {/* 7. Who's in the room */}
    <WhosInTheRoomSection />

    {/* 8. Testimonials (Logo Wall + 3D Coverflow Quotes) */}
    <TestimonialsSection />

    {/* 9. Partner with us (Media Partner + Association Partner) */}
    <PartnerWithUsSection />

    {/* 10. Tickets (Delegate Pass) */}
    <TicketsSection />

    {/* 11. FAQ */}
    <FaqSection />

    {/* 12. Watch World AI Show 2019 Aftermovie Showcase (Below FAQs) */}
    <AftermovieSection
      id="aftermovie"
      widgetId={2}
      headingLead="Watch World AI Show"
      headingAccent="2019 Aftermovie"
      videoUrl={SITE_META.youtubeAftermovieUrl}
      videoTitle="Watch World AI Show 2019 Aftermovie"
      posterCaption="WORLD AI SHOW 2019 — OFFICIAL AFTERMOVIE"
      showTopBorder={true}
    />

    {/* Organised by Trescon Signature Band */}
    <OrganizerSection />
  </>
);

const AppRoutes: React.FC = () => {
  const { pathname } = useRouter();

  useEffect(() => {
    const formConfig =
      FORM_PAGES[pathname] ||
      (pathname === '/association-onboarding'
        ? FORM_PAGES['/association-partner-onboarding']
        : undefined);
    document.title =
      formConfig?.pageTitle ||
      ROUTE_TITLES[pathname] ||
      'World AI Show: The Enterprise Edition | Mumbai 2027';
  }, [pathname]);

  // Fullscreen standalone utility routes (no standard header/footer chrome)
  if (pathname === '/agenda-display') {
    return <AgendaDisplayPage />;
  }
  if (pathname === '/session-tracker') {
    return <SessionTrackerPage />;
  }

  const renderPage = () => {
    // Enquiry & Onboarding HubSpot pages
    if (FORM_PAGES[pathname]) {
      return <EnquiryOrOnboardingPage config={FORM_PAGES[pathname]} />;
    }
    if (pathname === '/association-onboarding') {
      return <EnquiryOrOnboardingPage config={FORM_PAGES['/association-partner-onboarding']} />;
    }

    switch (pathname) {
      case '/':
        return <HomePageContent />;
      case '/home-v2':
        return (
          <HomePageContent
            heroVideoSrc="/videos/hero-circuit-board-qhd.mp4"
            heroPosterSrc="/images/hero-circuit-board-poster.jpg"
          />
        );
      case '/home-v3':
        return (
          <HomePageContent
            heroVideoSrc="/videos/hero-ai-agent-gold-qhd.mp4"
            heroPosterSrc="/images/hero-ai-agent-poster.jpg"
          />
        );

      // Attend Group
      case '/attend':
        return <AttendOverviewPage />;
      case '/attend/delegate':
        return <AttendDelegatePage />;
      case '/attend/sponsor':
        return <AttendSponsorPage />;
      case '/attend/media-partner':
        return <AttendMediaPartnerPage />;
      case '/attend/association-partner':
        return <AttendAssociationPartnerPage />;

      // Agenda Group
      case '/agenda':
        return <AgendaOverviewPage />;
      case '/agenda/agenda':
        return <AgendaSchedulePage />;
      case '/agenda/the-2030-vision':
        return <AgendaVisionPage />;
      case '/agenda/themes':
        return <AgendaThemesPage />;
      case '/agenda/call-for-speakers':
        return <AgendaCallForSpeakersPage />;

      // Speakers
      case '/speakers':
        return <SpeakersPage />;

      // Partners & Exhibition
      case '/partners':
        return <PartnersPage />;
      case '/exhibition':
        return <ExhibitionPage />;

      // Networking Group
      case '/networking':
        return <NetworkingOverviewPage />;
      case '/networking/ai-matchmaking':
        return <AIMatchmakingPage />;
      case '/networking/attendee-app':
        return <AttendeeAppPage />;
      case '/networking/photo-gallery':
        return <PhotoGalleryPage />;

      default:
        return <HomePageContent />;
    }
  };

  return (
    <div className="min-h-screen bg-[#08121E] text-[#08121E]">
      {/* Subtle Global Top Scroll Progress Rail */}
      <ScrollProgressBar />

      {/* 1. Nav (sticky) */}
      <Navbar />

      <main id="main-content">{renderPage()}</main>

      {/* Site Footer & Dynamic Anti-Collision Scroll-to-Top */}
      <FooterSection />
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <AppRoutes />
      </RouterProvider>
    </MotionConfig>
  );
}

export default App;
