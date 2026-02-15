
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import AboutPage from './components/AboutPage';
import ProductsPage from './components/ProductsPage';
import ServicesPage from './components/ServicesPage';
import NewsPage from './components/NewsPage';
import ContactPage from './components/ContactPage';
import LoginPage from './components/LoginPage';
import WhyChooseUs from './components/WhyChooseUs';
import RecentPosts from './components/RecentPosts';
import Footer from './components/Footer';

// Specialized product pages
import EntrySectionPage from './components/EntrySectionPage';
import FormingSizingPage from './components/FormingSizingPage';
import WeldingPage from './components/WeldingPage';
import CutOffPage from './components/CutOffPage';
import FinishingPage from './components/FinishingPage';
import StripProcessingPage from './components/StripProcessingPage';

// News Post pages
import PostDetailERW from './components/PostDetailERW';
import PostDetailEfficiency from './components/PostDetailEfficiency';
import PostDetailGuide from './components/PostDetailGuide';

// Firebase
import { auth } from './firebase';
import { onAuthStateChanged, User } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

export type View = 
  | 'home' | 'about' | 'products' | 'services' | 'news' | 'contact' | 'login'
  | 'entry-section' | 'forming-sizing' | 'welding' | 'cut-off' | 'finishing' | 'strip-processing'
  | 'news-erw-tech' | 'news-efficiency' | 'news-guide';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [user, setUser] = useState<User | null>(null);

  // Sync with Firebase Auth Backend
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <>
            <Hero />
            <div id="products-preview">
              <Products setView={setView} />
            </div>
            <div id="about-preview">
              <About />
            </div>
            <WhyChooseUs />
            <div id="news-preview">
              <RecentPosts setView={setView} />
            </div>
          </>
        );
      case 'about':
        return <AboutPage />;
      case 'products':
        return <ProductsPage setView={setView} />;
      case 'services':
        return <ServicesPage />;
      case 'news':
        return <NewsPage />;
      case 'contact':
        return <ContactPage />;
      case 'login':
        return <LoginPage setView={setView} />;
      case 'entry-section':
        return <EntrySectionPage setView={setView} />;
      case 'forming-sizing':
        return <FormingSizingPage setView={setView} />;
      case 'welding':
        return <WeldingPage setView={setView} />;
      case 'cut-off':
        return <CutOffPage setView={setView} />;
      case 'finishing':
        return <FinishingPage setView={setView} />;
      case 'strip-processing':
        return <StripProcessingPage setView={setView} />;
      case 'news-erw-tech':
        return <PostDetailERW setView={setView} />;
      case 'news-efficiency':
        return <PostDetailEfficiency setView={setView} />;
      case 'news-guide':
        return <PostDetailGuide setView={setView} />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-[#00084d] selection:text-white">
      <Header currentView={view} setView={setView} user={user} />
      <main className="pt-0">
        {renderView()}
      </main>
      <Footer setView={setView} />
    </div>
  );
};

export default App;
