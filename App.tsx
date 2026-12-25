import { useState, useCallback } from 'react';
import MatrixBackground from './components/MatrixBackground';
import CursorGlow from './components/CursorGlow';
import LoadingScreen from './components/LoadingScreen';
import Navigation from './components/Navigation';
import Home from './sections/Home';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import TerminalSection from './sections/TerminalSection';
import Chatbot from './sections/Chatbot';
import Contact from './sections/Contact';
import { AlertTriangle } from 'lucide-react';

export default function App() {
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState('home');
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const navigate = useCallback((id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const downloadSource = useCallback(async () => {
    setDownloadError(null);
    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/download-source`;
      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
      });
      if (!res.ok) throw new Error(`Download failed (${res.status})`);

      const blob = await res.blob();
      if (!blob.type.includes('zip') && !blob.type.includes('octet')) {
        throw new Error('The server did not return a valid ZIP file.');
      }

      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'rack-portfolio-source.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(link.href);
    } catch (err) {
      setDownloadError(
        err instanceof Error
          ? err.message
          : 'Could not download the source right now. Try again later.'
      );
      setTimeout(() => setDownloadError(null), 8000);
    }
  }, []);

  if (!booted) {
    return <LoadingScreen onDone={() => setBooted(true)} />;
  }

  return (
    <div className="relative min-h-screen">
      <MatrixBackground />
      <CursorGlow />
      <Navigation active={active} onNavigate={navigate} />

      <main>
        <Home onNavigate={navigate} onDownloadSource={downloadSource} />
        <About />
        <Skills />
        <Projects />
        <TerminalSection />
        <Chatbot />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/60 py-6 text-center">
        <p className="font-mono text-xs text-slate-500">
          <span className="neon-text-blue">RACK</span> © {new Date().getFullYear()} —
          Student | Future Developer. Built with React + Vite.
        </p>
      </footer>

      {downloadError && (
        <div
          role="alert"
          className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2 rounded-lg border border-red-400/40 bg-red-950/90 px-4 py-3 text-sm text-red-200 backdrop-blur-md"
        >
          <AlertTriangle size={16} className="shrink-0 text-red-300" />
          {downloadError}
        </div>
      )}
    </div>
  );
}
