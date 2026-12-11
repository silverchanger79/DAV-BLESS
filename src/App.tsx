import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Sparkles,
  Calendar,
  MapPin,
  ChevronDown,
  Ticket,
  Music,
  Mic,
  CheckCircle2,
  Clock,
  HelpCircle,
  Download,
  Lock,
  Unlock,
  Users,
  Search,
  Filter,
  LogIn,
  UserCheck,
  ShieldCheck,
  X,
  ArrowRight,
  GraduationCap,
  Heart,
  Plus,
  Trash2,
  Edit3,
  Power,
  FileSpreadsheet,
  Phone,
  BookOpen,
  Award,
  AlertCircle,
  Loader2,
  Home,
} from 'lucide-react';

// ============================================================================
// CONFIGURATION — Keep your deployed Google Apps Script Web App URL here
// ============================================================================
const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz_YOUR_DEPLOYED_SCRIPT_ID/exec';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================
type RoutePath = '/' | '/form' | '/status' | '/dashboard';

interface SubmissionRecord {
  timestamp?: string;
  name: string;
  classSection: string;
  stream: string;
  phone: string;
  attendance: 'Yes, Joining!' | 'Not Sure Yet' | "Can't Make It" | string;
  singingParticipation: 'Yes' | 'No' | string;
  songName: string;
  speechParticipation: 'Yes' | 'No' | string;
  speechTopic: string;
  favSong: string;
  favTeacher: string;
  message: string;
}

interface OrganizerPermissions {
  attendance: boolean;
  stage: boolean;
  favSongs: boolean;
  favTeachers: boolean;
  phones: boolean;
  exportCsv: boolean;
}

interface OrganizerProfile {
  id: string;
  name: string;
  role: string;
  active: boolean;
  permissions: OrganizerPermissions;
}

const DEFAULT_PERMISSIONS: OrganizerPermissions = {
  attendance: true,
  stage: true,
  favSongs: false,
  favTeachers: false,
  phones: false,
  exportCsv: false,
};

const MASTER_ADMIN_PROFILE: OrganizerProfile = {
  id: '#2611A',
  name: 'Master Admin (Class 11)',
  role: 'Super Organizer',
  active: true,
  permissions: {
    attendance: true,
    stage: true,
    favSongs: true,
    favTeachers: true,
    phones: true,
    exportCsv: true,
  },
};

// ============================================================================
// FIXED FESTIVE INDIAN MANDALA PATTERN (Inline SVG Data URI — Zero Extra Calls)
// ============================================================================
const FESTIVE_MANDALA_SVG = `url("data:image/svg+xml,%3Csvg width='160' height='160' viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23fbbf24' stroke-opacity='0.09' stroke-width='1'%3E%3Ccircle cx='80' cy='80' r='68' stroke-dasharray='4 4'/%3E%3Ccircle cx='80' cy='80' r='50'/%3E%3Ccircle cx='80' cy='80' r='32' stroke='%23fb7185' stroke-opacity='0.12'/%3E%3Ccircle cx='80' cy='80' r='14'/%3E%3Cpath d='M80 12 L90 42 L120 32 L102 60 L132 70 L102 80 L132 90 L102 100 L120 128 L90 118 L80 148 L70 118 L40 128 L58 100 L28 90 L58 80 L28 70 L58 60 L40 32 L70 42 Z' stroke='%23f97316' stroke-opacity='0.11'/%3E%3Cpath d='M0 0 L24 24 M160 0 L136 24 M0 160 L24 136 M160 160 L136 136' stroke='%23fbbf24' stroke-opacity='0.1'/%3E%3Ccircle cx='0' cy='0' r='22'/%3E%3Ccircle cx='160' cy='0' r='22'/%3E%3Ccircle cx='0' cy='160' r='22'/%3E%3Ccircle cx='160' cy='160' r='22'/%3E%3C/g%3E%3C/svg%3E")`;

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [route, setRoute] = useState<RoutePath>(() => {
    const path = window.location.pathname as RoutePath;
    if (['/form', '/status', '/dashboard'].includes(path)) return path;
    return '/';
  });

  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const navigate = (to: RoutePath) => {
    setLoginModalOpen(false);
    setRoute(to);
    window.history.pushState({}, '', to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname as RoutePath;
      setRoute(['/form', '/status', '/dashboard'].includes(path) ? path : '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div
      className="min-h-screen text-amber-50 selection:bg-amber-400 selection:text-rose-950 relative overflow-x-hidden flex flex-col"
      style={{
        backgroundColor: '#190409',
        backgroundImage: `
          radial-gradient(circle at 18% 12%, rgba(249, 115, 22, 0.22), transparent 42%),
          radial-gradient(circle at 84% 25%, rgba(225, 29, 72, 0.24), transparent 46%),
          radial-gradient(circle at 50% 88%, rgba(236, 72, 153, 0.16), transparent 50%),
          ${FESTIVE_MANDALA_SVG}
        `,
        backgroundAttachment: 'fixed',
        backgroundSize: 'auto, auto, auto, 160px 160px',
      }}
    >
      {/* Top Festive Marigold-Crimson Accent Strip */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 fixed top-0 left-0 z-50" />

      {/* ====================================================================
          TOP NAVIGATION BAR (Clean — No Truncated School Name)
      ==================================================================== */}
      <header className="sticky top-1 z-40 px-3 sm:px-6 pt-2">
        <nav className="max-w-5xl mx-auto rounded-2xl bg-[#270710]/85 backdrop-blur-md border border-amber-400/25 shadow-[0_8px_30px_rgba(0,0,0,0.45)] px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2">
          {/* Left: Graduation Cap Emblem (Home Button) */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
            title="Home — DAV Khagaul Farewell"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-400/25 via-orange-500/20 to-rose-500/25 border border-amber-400/40 flex items-center justify-center text-amber-300 group-hover:scale-105 transition-transform shadow-inner">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="hidden sm:inline-block font-serif text-sm tracking-wide text-amber-200/90 group-hover:text-amber-300 transition-colors">
              Batch of 2026–27
            </span>
          </button>

          {/* Right: Login Button + Check My Status */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLoginModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-amber-400 via-amber-300 to-orange-400 text-rose-950 shadow-[0_0_20px_rgba(251,191,36,0.35)] hover:brightness-105 active:scale-95 transition-all"
            >
              <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Login</span>
            </button>

            <button
              onClick={() => navigate('/status')}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                route === '/status'
                  ? 'bg-rose-500/25 border-amber-400/60 text-amber-200'
                  : 'bg-[#360a16]/90 border-amber-400/30 text-amber-100 hover:border-amber-400/60 hover:bg-rose-950/70'
              }`}
            >
              <Ticket className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" />
              <span>Check My Status</span>
            </button>
          </div>
        </nav>
      </header>

      {/* ====================================================================
          ROUTE CONTENT
      ==================================================================== */}
      <main className="flex-1 flex flex-col">
        {route === '/' && (
          <LandingPage
            onNavigate={navigate}
            onOpenLogin={() => setLoginModalOpen(true)}
          />
        )}
        {route === '/form' && <RsvpFormPage onNavigate={navigate} />}
        {route === '/status' && <StatusLookupPage onNavigate={navigate} />}
        {route === '/dashboard' && <DashboardPage onNavigate={navigate} />}
      </main>

      {/* ====================================================================
          FOOTER (Requested 2-Line Structure)
      ==================================================================== */}
      <footer className="relative z-10 border-t border-amber-400/15 bg-[#160307]/85 backdrop-blur-sm py-8 px-4 pb-24 md:pb-10 text-center">
        <div className="max-w-3xl mx-auto space-y-2.5">
          <p className="text-xs sm:text-sm font-medium text-amber-200/80 flex items-center justify-center gap-1.5">
            <span>With love &amp; best wishes for your Boards — Class 11</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 inline" />
          </p>

          {/* Line 1: School & Batch (Organization removed from this line) */}
          <p className="text-xs sm:text-sm text-amber-100/75 tracking-wide">
            DAV Public School, Khagaul &bull; Batch of 2026–27
          </p>

          {/* Line 2: Confirm Your Spot • Login • Check My Status • Organizer Login */}
          <p className="text-xs sm:text-sm text-amber-100/75 tracking-wide flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <button
              onClick={() => navigate('/form')}
              className="hover:text-amber-300 underline decoration-amber-400/40 underline-offset-4 transition-colors"
            >
              Confirm Your Spot
            </button>
            <span className="text-amber-400/60">&bull;</span>
            <button
              onClick={() => setLoginModalOpen(true)}
              className="hover:text-amber-300 underline decoration-amber-400/40 underline-offset-4 transition-colors"
            >
              Login
            </button>
            <span className="text-amber-400/60">&bull;</span>
            <button
              onClick={() => navigate('/status')}
              className="hover:text-amber-300 underline decoration-amber-400/40 underline-offset-4 transition-colors"
            >
              Check My Status
            </button>
            <span className="text-amber-400/60">&bull;</span>
            <button
              onClick={() => navigate('/dashboard')}
              className="hover:text-amber-300 underline decoration-amber-400/40 underline-offset-4 transition-colors"
            >
              Organizer Login
            </button>
          </p>
        </div>
      </footer>

      {/* ====================================================================
          MOBILE STICKY BOTTOM BAR (Single Centered Yellow "Login" Button —
          Clear of "Powered by Netlify" badge)
      ==================================================================== */}
      <div className="md:hidden fixed bottom-3 left-3 z-40">
        <button
          onClick={() => setLoginModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-rose-950 font-bold text-sm shadow-[0_6px_24px_rgba(251,191,36,0.45)] border border-amber-200/70 active:scale-95 transition-transform"
        >
          <LogIn className="w-4 h-4" />
          <span>Login</span>
        </button>
      </div>

      {/* ====================================================================
          UNIFIED LOGIN MODAL (Participant vs Organizer / Team Member)
      ==================================================================== */}
      {loginModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
          onClick={() => setLoginModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#2f0914] to-[#1d050b] border border-amber-400/35 shadow-[0_20px_60px_rgba(0,0,0,0.75)] p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-amber-400/10 border border-amber-400/25 flex items-center justify-center text-amber-200 hover:bg-amber-400/20 transition-colors"
              aria-label="Close login modal"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[11px] font-semibold uppercase tracking-widest mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>DAV Khagaul Portal</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100">
                Choose Your Login
              </h2>
              <p className="text-xs sm:text-sm text-amber-200/75 mt-1">
                Select how you would like to enter the Farewell Portal
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Option 1: Participant (Class 12 Senior) */}
              <button
                onClick={() => navigate('/status')}
                className="w-full text-left p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-rose-500/15 border border-amber-400/40 hover:border-amber-300 hover:from-amber-500/30 transition-all group flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-rose-950 flex items-center justify-center shrink-0 shadow-md">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-base text-amber-100 group-hover:text-amber-300 transition-colors">
                      Login as Participant
                    </div>
                    <p className="text-xs text-amber-200/70">
                      Class 12 Seniors — Check status, update RSVP &amp; download pass
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              {/* Option 2: Organizer / Team Member (Class 11) */}
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full text-left p-4 rounded-2xl bg-gradient-to-r from-rose-600/20 via-pink-600/15 to-amber-500/10 border border-rose-400/35 hover:border-rose-300 hover:from-rose-600/30 transition-all group flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-base text-amber-100 group-hover:text-rose-200 transition-colors">
                      Login as Organizer / Team Member
                    </div>
                    <p className="text-xs text-amber-200/70">
                      Class 11 Committee — Manage guest list, stage acts &amp; permissions
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-rose-300 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 1. LANDING PAGE
// ============================================================================
function LandingPage({
  onNavigate,
  onOpenLogin,
}: {
  onNavigate: (to: RoutePath) => void;
  onOpenLogin: () => void;
}) {
  const rsvpSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToRsvp = () => {
    rsvpSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex-1 flex flex-col items-center px-4">
      {/* HERO SECTION */}
      <section className="w-full max-w-3xl mx-auto pt-6 sm:pt-10 pb-14 text-center flex flex-col items-center">
        {/* DAV Khagaul Title placed cleanly in the upper hero space */}
        <div className="mb-4 sm:mb-5">
          <p className="font-serif text-xl sm:text-3xl font-bold tracking-[0.14em] uppercase bg-gradient-to-r from-amber-200 via-yellow-300 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(251,191,36,0.3)]">
            DAV Khagaul
          </p>
          <div className="mt-1.5 mx-auto w-24 h-0.5 rounded-full bg-gradient-to-r from-transparent via-amber-400/80 to-transparent" />
        </div>

        {/* Batch Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2e0914]/85 border border-amber-400/35 text-amber-300 text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase shadow-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Batch of 2026–27 &bull; Farewell &amp; Blessings</span>
        </div>

        {/* Main Display Title */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-amber-100 via-amber-300 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(249,115,22,0.25)] mb-5">
          Bye Bye, Class 12
        </h1>

        {/* Subtitle */}
        <p className="max-w-xl text-base sm:text-xl text-amber-100/90 leading-relaxed mb-8">
          A Farewell &amp; Blessing Ceremony for the Batch of 2026–27 —{' '}
          <span className="font-semibold text-amber-300">
            Organized with love by Class 11.
          </span>
        </p>

        {/* Date & Venue Card */}
        <div className="w-full max-w-md rounded-2xl bg-[#2a0812]/90 backdrop-blur-md border border-amber-400/30 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] space-y-3 mb-9">
          <div className="flex items-center justify-center gap-2.5 text-sm sm:text-base text-amber-100">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
            <span>
              <strong className="text-amber-300 font-semibold">Date:</strong> To
              be confirmed by mid Jan
            </span>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-amber-400/25 to-transparent" />
          <div className="flex items-center justify-center gap-2.5 text-sm sm:text-base text-amber-100">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-rose-400 shrink-0" />
            <span>
              <strong className="text-amber-300 font-semibold">Venue:</strong>{' '}
              DAV Khagaul
            </span>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <button
          onClick={scrollToRsvp}
          aria-label="Scroll to RSVP card"
          className="w-11 h-11 rounded-full bg-[#2e0914]/90 border border-amber-400/35 flex items-center justify-center text-amber-300 hover:border-amber-300 hover:translate-y-0.5 transition-all shadow-lg"
        >
          <ChevronDown className="w-5 h-5" />
        </button>
      </section>

      {/* RSVP & STAGE SPOTLIGHT CARD */}
      <section
        ref={rsvpSectionRef}
        className="w-full max-w-3xl mx-auto pb-16 pt-2"
      >
        <div className="rounded-3xl bg-gradient-to-br from-[#320916]/95 via-[#260610]/95 to-[#1f050c]/95 backdrop-blur-md border border-amber-400/30 p-7 sm:p-11 text-center shadow-[0_20px_60px_rgba(0,0,0,0.55)] relative overflow-hidden">
          {/* Decorative Corner Glows */}
          <div className="absolute -top-20 -left-20 w-44 h-44 rounded-full bg-orange-500/15 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-44 h-44 rounded-full bg-rose-500/20 blur-2xl pointer-events-none" />

          <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-400 mb-3">
            RSVP &amp; Stage Spotlight
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-amber-50 mb-4 leading-tight">
            Are You Joining? Confirm Your Spot
          </h2>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-amber-100/80 leading-relaxed mb-8">
            Feature your favorite song on the ceremony playlist and sign up if
            you&apos;d like to{' '}
            <span className="text-amber-300 font-semibold">
              sing or deliver a speech on stage!
            </span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <button
              onClick={() => onNavigate('/form')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm sm:text-base bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-rose-950 shadow-[0_0_28px_rgba(251,191,36,0.45)] hover:brightness-105 active:scale-95 transition-all"
            >
              <span>Confirm Your Spot</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('/status')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm sm:text-base bg-[#3a0b19]/90 border border-amber-400/35 text-amber-100 hover:border-amber-300 hover:bg-rose-950/80 transition-all"
            >
              <Ticket className="w-4 h-4 text-amber-400" />
              <span>Check My Status</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// 2. RSVP & STAGE PARTICIPATION FORM (/form)
// ============================================================================
function RsvpFormPage({ onNavigate }: { onNavigate: (to: RoutePath) => void }) {
  const [name, setName] = useState('');
  const [classSection, setClassSection] = useState('12-A');
  const [stream, setStream] = useState('Science (PCM)');
  const [phone, setPhone] = useState('');
  const [attendance, setAttendance] = useState<
    'Yes, Joining!' | 'Not Sure Yet' | "Can't Make It"
  >('Yes, Joining!');

  // Stage Participation
  const [noStage, setNoStage] = useState(true);
  const [singing, setSinging] = useState(false);
  const [songName, setSongName] = useState('');
  const [speech, setSpeech] = useState(false);
  const [speechTopic, setSpeechTopic] = useState('');

  // Memories & Playlist
  const [favSong, setFavSong] = useState('');
  const [favTeacher, setFavTeacher] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmissionRecord | null>(null);

  const toggleNoStage = () => {
    setNoStage(true);
    setSinging(false);
    setSongName('');
    setSpeech(false);
    setSpeechTopic('');
  };

  const toggleSinging = () => {
    const next = !singing;
    setSinging(next);
    if (next) {
      setNoStage(false);
    } else {
      setSongName('');
      if (!speech) setNoStage(true);
    }
  };

  const toggleSpeech = () => {
    const next = !speech;
    setSpeech(next);
    if (next) {
      setNoStage(false);
    } else {
      setSpeechTopic('');
      if (!singing) setNoStage(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (singing && !songName.trim()) {
      setError('Please enter the song title you plan to sing.');
      return;
    }
    if (speech && !speechTopic.trim()) {
      setError('Please enter your speech topic or theme.');
      return;
    }

    const payload: SubmissionRecord = {
      name: name.trim(),
      classSection,
      stream,
      phone: cleanPhone,
      attendance,
      singingParticipation: singing ? 'Yes' : 'No',
      songName: singing && songName.trim() ? songName.trim() : '-------',
      speechParticipation: speech ? 'Yes' : 'No',
      speechTopic: speech && speechTopic.trim() ? speechTopic.trim() : '-------',
      favSong: favSong.trim() || '-------',
      favTeacher: favTeacher.trim() || '-------',
      message: message.trim() || '-------',
    };

    setSubmitting(true);
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'submit', ...payload }),
      });
      setSubmittedRecord(payload);
    } catch (err) {
      setError('Network issue while saving RSVP. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="max-w-2xl mx-auto w-full px-4 py-10">
        <div className="rounded-3xl bg-[#2a0812]/95 border border-amber-400/40 p-6 sm:p-8 text-center shadow-2xl mb-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-amber-100 mb-2">
            Spot Confirmed, {submittedRecord.name}!
          </h2>
          <p className="text-sm text-amber-200/80 mb-6">
            Your RSVP and stage preferences have been recorded. Download your
            keepsake pass below!
          </p>
          <KeepsakePassCard record={submittedRecord} />
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate('/')}
              className="px-5 py-2.5 rounded-xl bg-[#3a0b19] border border-amber-400/30 text-sm text-amber-100 hover:border-amber-300"
            >
              Back to Home
            </button>
            <button
              onClick={() => onNavigate('/status')}
              className="px-5 py-2.5 rounded-xl bg-amber-400 text-rose-950 font-semibold text-sm"
            >
              View / Edit Status
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-8 sm:py-12">
      <button
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-amber-300/85 hover:text-amber-200 mb-5"
      >
        <Home className="w-4 h-4" />
        <span>Back to Invitation</span>
      </button>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-[#290711]/95 backdrop-blur-md border border-amber-400/30 p-6 sm:p-9 shadow-[0_20px_60px_rgba(0,0,0,0.6)] space-y-6"
      >
        <div className="border-b border-amber-400/20 pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400 mb-1">
            DAV Khagaul &bull; Batch of 2026–27
          </p>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-amber-50">
            Confirm Your Farewell Spot
          </h1>
          <p className="text-xs sm:text-sm text-amber-200/75 mt-1">
            Fill in your details below to generate your official keepsake pass.
          </p>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-950/90 border border-rose-400/50 text-rose-200 text-xs sm:text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Basic Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Aarav Sharma"
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              Class &amp; Section *
            </label>
            <select
              value={classSection}
              onChange={(e) => setClassSection(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 focus:outline-none focus:border-amber-400"
            >
              {['12-A', '12-B', '12-C', '12-D', '12-E'].map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              Stream *
            </label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 focus:outline-none focus:border-amber-400"
            >
              <option value="Science (PCM)">Science (PCM)</option>
              <option value="Science (PCB)">Science (PCB)</option>
              <option value="Commerce">Commerce</option>
              <option value="Humanities / Arts">Humanities / Arts</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              10-Digit Mobile Number (Used for Status Lookup) *
            </label>
            <input
              type="tel"
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              placeholder="e.g., 9876543210"
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
              required
            />
          </div>
        </div>

        {/* Attendance Status */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
            Will You Be Attending? *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {(
              ['Yes, Joining!', 'Not Sure Yet', "Can't Make It"] as const
            ).map((opt) => (
              <button
                type="button"
                key={opt}
                onClick={() => setAttendance(opt)}
                className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                  attendance === opt
                    ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-rose-950 border-amber-300 shadow-md'
                    : 'bg-[#1a040a] border-amber-400/25 text-amber-100/80 hover:border-amber-400/50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Stage Participation */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#1f050c]/90 border border-amber-400/25 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300">
              Stage Participation (Optional)
            </label>
            <p className="text-xs text-amber-200/70 mt-0.5">
              Select Singing, Speech, both, or simply enjoy the show.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={toggleSinging}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                singing
                  ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white border-rose-300 shadow-md'
                  : 'bg-[#2b0812] border-amber-400/25 text-amber-100 hover:border-amber-400/50'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>Singing</span>
            </button>

            <button
              type="button"
              onClick={toggleSpeech}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                speech
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-rose-950 border-amber-300 shadow-md'
                  : 'bg-[#2b0812] border-amber-400/25 text-amber-100 hover:border-amber-400/50'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>Speech</span>
            </button>

            <button
              type="button"
              onClick={toggleNoStage}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                noStage
                  ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                  : 'bg-[#2b0812] border-amber-400/25 text-amber-200/70 hover:border-amber-400/50'
              }`}
            >
              <span>No, Just Enjoying the Show</span>
            </button>
          </div>

          {singing && (
            <div>
              <label className="block text-xs font-medium text-rose-200 mb-1">
                Song Name / Medley Title *
              </label>
              <input
                type="text"
                value={songName}
                onChange={(e) => setSongName(e.target.value)}
                placeholder="e.g., Tera Yaar Hoon Main"
                className="w-full px-4 py-2.5 rounded-xl bg-[#160308] border border-rose-400/40 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
              />
            </div>
          )}

          {speech && (
            <div>
              <label className="block text-xs font-medium text-amber-200 mb-1">
                Speech Topic / Theme *
              </label>
              <input
                type="text"
                value={speechTopic}
                onChange={(e) => setSpeechTopic(e.target.value)}
                placeholder="e.g., 14 Years of Memories at DAV Khagaul"
                className="w-full px-4 py-2.5 rounded-xl bg-[#160308] border border-amber-400/40 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
              />
            </div>
          )}
        </div>

        {/* Playlist & Memories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              Favorite Song for DJ Playlist
            </label>
            <input
              type="text"
              value={favSong}
              onChange={(e) => setFavSong(e.target.value)}
              placeholder="e.g., Ilahi / Kesariya"
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              Favorite Teacher / Mentor
            </label>
            <input
              type="text"
              value={favTeacher}
              onChange={(e) => setFavTeacher(e.target.value)}
              placeholder="e.g., R.K. Verma Sir"
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              One Line for Class 12 / Juniors
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Drop a farewell quote or shoutout..."
              className="w-full px-4 py-3 rounded-xl bg-[#1a040a] border border-amber-400/30 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-rose-950 shadow-[0_8px_30px_rgba(251,191,36,0.4)] hover:brightness-105 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Confirming Your Spot...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Submit &amp; Confirm My Spot</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// 3. PARTICIPANT STATUS LOOKUP & KEEPSAKE PASS (/status)
// ============================================================================
function StatusLookupPage({
  onNavigate,
}: {
  onNavigate: (to: RoutePath) => void;
}) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [updatedBanner, setUpdatedBanner] = useState(false);
  const [record, setRecord] = useState<SubmissionRecord | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setUpdatedBanner(false);
    const clean = phone.replace(/\D/g, '');
    if (clean.length !== 10) {
      setError('Enter the 10-digit mobile number you used while registering.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(
        `${SCRIPT_URL}?action=lookup&phone=${encodeURIComponent(clean)}`
      );
      const data = await res.json();
      if (data && data.found && data.record) {
        setRecord(data.record);
      } else {
        setRecord(null);
        setError(
          'No RSVP found for this mobile number yet. Click "Confirm Your Spot" to register!'
        );
      }
    } catch {
      setError('Could not connect to server. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  const handleAttendanceChange = async (newAttendance: string) => {
    if (!record || record.attendance === newAttendance) return;
    setUpdating(true);
    setUpdatedBanner(false);
    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'updateAttendance',
          phone: record.phone,
          attendance: newAttendance,
        }),
      });
      setRecord({ ...record, attendance: newAttendance });
      setUpdatedBanner(true);
    } catch {
      setError('Failed to update attendance. Please retry.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4 py-8 sm:py-12">
      <button
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-amber-300/85 hover:text-amber-200 mb-5"
      >
        <Home className="w-4 h-4" />
        <span>Back to Invitation</span>
      </button>

      <div className="rounded-3xl bg-[#290711]/95 backdrop-blur-md border border-amber-400/30 p-6 sm:p-8 shadow-2xl">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <Ticket className="w-3.5 h-3.5" />
            <span>Participant Pass &amp; Status</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-amber-50">
            Check My Farewell Status
          </h1>
          <p className="text-xs sm:text-sm text-amber-200/75 mt-1">
            Enter your 10-digit mobile number to view your pass or update
            attendance.
          </p>
        </div>

        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
          <input
            type="tel"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter 10-digit mobile number"
            className="flex-1 px-4 py-3.5 rounded-xl bg-[#1a040a] border border-amber-400/35 text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-400 to-orange-400 text-rose-950 shadow-lg hover:brightness-105 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Search className="w-4 h-4" />
            )}
            <span>Find My Pass</span>
          </button>
        </form>

        {error && (
          <div className="mt-5 p-4 rounded-2xl bg-rose-950/90 border border-rose-400/40 text-rose-200 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>{error}</span>
            <button
              onClick={() => onNavigate('/form')}
              className="px-4 py-2 rounded-xl bg-amber-400 text-rose-950 font-bold text-xs shrink-0"
            >
              Confirm Your Spot &rarr;
            </button>
          </div>
        )}

        {record && (
          <div className="mt-8 space-y-6">
            {/* Quick Attendance Switcher */}
            <div className="p-4 rounded-2xl bg-[#1d050c] border border-amber-400/25">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                  Update Attendance Status
                </span>
                {updatedBanner && (
                  <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                    RSVP updated!
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  ['Yes, Joining!', 'Not Sure Yet', "Can't Make It"] as const
                ).map((opt) => (
                  <button
                    key={opt}
                    disabled={updating}
                    onClick={() => handleAttendanceChange(opt)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all ${
                      record.attendance === opt
                        ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-rose-950 border-amber-300'
                        : 'bg-[#2a0812] border-amber-400/20 text-amber-100/75 hover:border-amber-400/45'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Keepsake Pass Card + PNG Download */}
            <KeepsakePassCard record={record} />
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// KEEPSAKE PASS COMPONENT (Festive Crimson/Saffron/Marigold PNG Generator)
// ============================================================================
function KeepsakePassCard({ record }: { record: SubmissionRecord }) {
  const downloadPassPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Festive Maroon-Crimson-Orange Gradient Background
    const grad = ctx.createLinearGradient(0, 0, 900, 520);
    grad.addColorStop(0, '#2b0610');
    grad.addColorStop(0.5, '#4c0d1e');
    grad.addColorStop(1, '#26050d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 900, 520);

    // Outer & Inner Marigold Gold Borders
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.strokeRect(20, 20, 860, 480);

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(32, 32, 836, 456);

    // Header
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('DAV PUBLIC SCHOOL, KHAGAUL • BATCH OF 2026–27', 56, 78);

    ctx.fillStyle = '#fffbeb';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('Bye Bye, Class 12 — VIP Pass', 56, 130);

    // Divider
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.3)';
    ctx.beginPath();
    ctx.moveTo(56, 152);
    ctx.lineTo(844, 152);
    ctx.stroke();

    // Student Details
    ctx.fillStyle = '#fde68a';
    ctx.font = '16px sans-serif';
    ctx.fillText('SENIOR NAME', 56, 192);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(record.name, 56, 226);

    ctx.fillStyle = '#fde68a';
    ctx.font = '16px sans-serif';
    ctx.fillText('CLASS & STREAM', 56, 275);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px sans-serif';
    ctx.fillText(`${record.classSection} • ${record.stream}`, 56, 305);

    ctx.fillStyle = '#fde68a';
    ctx.font = '16px sans-serif';
    ctx.fillText('ATTENDANCE STATUS', 520, 192);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(record.attendance, 520, 226);

    const stageLabel =
      record.singingParticipation === 'Yes' &&
      record.speechParticipation === 'Yes'
        ? `Singing (${record.songName}) + Speech`
        : record.singingParticipation === 'Yes'
        ? `Singing: ${record.songName}`
        : record.speechParticipation === 'Yes'
        ? `Speech: ${record.speechTopic}`
        : 'Guest of Honor';

    ctx.fillStyle = '#fde68a';
    ctx.font = '16px sans-serif';
    ctx.fillText('STAGE SPOTLIGHT', 520, 275);
    ctx.fillStyle = '#fda4af';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(stageLabel.slice(0, 32), 520, 305);

    // Playlist Pick
    ctx.fillStyle = '#fde68a';
    ctx.font = '16px sans-serif';
    ctx.fillText('PLAYLIST REQUEST', 56, 365);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '20px sans-serif';
    ctx.fillText(record.favSong || '-------', 56, 395);

    // Footer
    ctx.fillStyle = 'rgba(253, 230, 138, 0.75)';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.fillText(
      'Organized with love by Class 11 • Venue: DAV Khagaul',
      56,
      462
    );

    const link = document.createElement('a');
    link.download = `DAV-Farewell-Pass-${record.name.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#3d0b1a] via-[#2b0712] to-[#1f040b] border-2 border-amber-400/50 p-5 sm:p-6 text-left shadow-xl space-y-4">
      <div className="flex items-start justify-between gap-3 border-b border-amber-400/20 pb-3.5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
            DAV Khagaul &bull; Official Keepsake Pass
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-50 mt-0.5">
            {record.name}
          </h3>
          <p className="text-xs text-amber-200/80">
            {record.classSection} &bull; {record.stream}
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 border border-amber-400/40 text-amber-300 shrink-0">
          {record.attendance}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
        <div className="p-3 rounded-xl bg-black/25 border border-amber-400/15">
          <span className="text-amber-300/80 block text-[11px] uppercase">
            Singing Act
          </span>
          <span className="font-semibold text-amber-50">
            {record.singingParticipation === 'Yes'
              ? `Yes — ${record.songName}`
              : 'No'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-black/25 border border-amber-400/15">
          <span className="text-amber-300/80 block text-[11px] uppercase">
            Speech Act
          </span>
          <span className="font-semibold text-amber-50">
            {record.speechParticipation === 'Yes'
              ? `Yes — ${record.speechTopic}`
              : 'No'}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={downloadPassPng}
        className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-rose-950 flex items-center justify-center gap-2 hover:brightness-105 transition-all"
      >
        <Download className="w-4 h-4" />
        <span>Download Keepsake Pass (PNG)</span>
      </button>
    </div>
  );
}

// ============================================================================
// 4. ORGANIZER / TEAM MEMBER DASHBOARD (/dashboard)
// ============================================================================
function DashboardPage({ onNavigate }: { onNavigate: (to: RoutePath) => void }) {
  const [accessCode, setAccessCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authenticating, setAuthenticating] = useState(false);
  const [currentUser, setCurrentUser] = useState<OrganizerProfile | null>(null);

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [organizers, setOrganizers] = useState<OrganizerProfile[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [streamFilter, setStreamFilter] = useState('All');
  const [attendanceFilter, setAttendanceFilter] = useState('All');
  const [stageFilter, setStageFilter] = useState('All');

  // Master Admin Organizer Modal
  const [showOrgManager, setShowOrgManager] = useState(false);
  const [newOrgId, setNewOrgId] = useState('');
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgRole, setNewOrgRole] = useState('Stage & Hospitality');
  const [newOrgPerms, setNewOrgPerms] =
    useState<OrganizerPermissions>(DEFAULT_PERMISSIONS);

  const isMaster = currentUser?.id === '#2611A';

  const fetchDashboardData = async (profile: OrganizerProfile) => {
    setLoadingData(true);
    try {
      const res = await fetch(`${SCRIPT_URL}?action=dashboard`);
      const data = await res.json();
      if (Array.isArray(data.submissions)) {
        setSubmissions(data.submissions);
      }
      if (profile.id === '#2611A' && Array.isArray(data.organizers)) {
        setOrganizers(data.organizers);
      }
    } catch {
      // Fallback keeps UI responsive if sheet is empty
    } finally {
      setLoadingData(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const code = accessCode.trim();
    if (!code) return;

    if (code === '#2611A') {
      setCurrentUser(MASTER_ADMIN_PROFILE);
      fetchDashboardData(MASTER_ADMIN_PROFILE);
      return;
    }

    setAuthenticating(true);
    try {
      const res = await fetch(
        `${SCRIPT_URL}?action=verifyOrganizer&id=${encodeURIComponent(code)}`
      );
      const data = await res.json();
      if (data && data.valid && data.organizer) {
        if (!data.organizer.active) {
          setAuthError('This Organizer ID has been paused by Master Admin.');
        } else {
          setCurrentUser(data.organizer);
          fetchDashboardData(data.organizer);
        }
      } else {
        setAuthError('Invalid Organizer ID. Please check with Class 11 Admin.');
      }
    } catch {
      setAuthError('Unable to verify ID right now. Please try again.');
    } finally {
      setAuthenticating(false);
    }
  };

  const handleCreateOrganizer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOrgId.trim() || !newOrgName.trim()) return;
    const created: OrganizerProfile = {
      id: newOrgId.trim().toUpperCase(),
      name: newOrgName.trim(),
      role: newOrgRole.trim() || 'Organizer',
      active: true,
      permissions: newOrgPerms,
    };
    setOrganizers((prev) => [...prev, created]);
    setNewOrgId('');
    setNewOrgName('');
    setNewOrgPerms(DEFAULT_PERMISSIONS);

    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'saveOrganizer', organizer: created }),
    });
  };

  const handleToggleOrganizerStatus = async (org: OrganizerProfile) => {
    const updated = { ...org, active: !org.active };
    setOrganizers((prev) => prev.map((o) => (o.id === org.id ? updated : o)));
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'saveOrganizer', organizer: updated }),
    });
  };

  const handleDeleteOrganizer = async (id: string) => {
    setOrganizers((prev) => prev.filter((o) => o.id !== id));
    await fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'deleteOrganizer', id }),
    });
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.classSection.toLowerCase().includes(q) ||
        (currentUser?.permissions.phones && s.phone.includes(q));

      const matchesStream =
        streamFilter === 'All' || s.stream.includes(streamFilter);

      const matchesAttendance =
        attendanceFilter === 'All' || s.attendance === attendanceFilter;

      const matchesStage =
        stageFilter === 'All' ||
        (stageFilter === 'Singing' && s.singingParticipation === 'Yes') ||
        (stageFilter === 'Speech' && s.speechParticipation === 'Yes') ||
        (stageFilter === 'Any Stage' &&
          (s.singingParticipation === 'Yes' ||
            s.speechParticipation === 'Yes'));

      return (
        matchesSearch && matchesStream && matchesAttendance && matchesStage
      );
    });
  }, [
    submissions,
    searchQuery,
    streamFilter,
    attendanceFilter,
    stageFilter,
    currentUser,
  ]);

  const exportFilteredCsv = () => {
    if (!currentUser?.permissions.exportCsv) return;
    const perms = currentUser.permissions;
    const headers = ['Name', 'Class', 'Stream'];
    if (perms.phones) headers.push('Phone');
    if (perms.attendance) headers.push('Attendance');
    if (perms.stage)
      headers.push('Singing', 'Song Name', 'Speech', 'Speech Topic');
    if (perms.favSongs) headers.push('Fav Song');
    if (perms.favTeachers) headers.push('Fav Teacher');

    const rows = filteredSubmissions.map((r) => {
      const cols = [r.name, r.classSection, r.stream];
      if (perms.phones) cols.push(r.phone);
      if (perms.attendance) cols.push(r.attendance);
      if (perms.stage)
        cols.push(
          r.singingParticipation,
          r.songName,
          r.speechParticipation,
          r.speechTopic
        );
      if (perms.favSongs) cols.push(r.favSong);
      if (perms.favTeachers) cols.push(r.favTeacher);
      return cols.map((c) => `"${String(c || '').replace(/"/g, '""')}"`).join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DAV-Khagaul-Farewell-Roster.csv`;
    a.click();
  };

  // LOCKED GATE VIEW
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto w-full px-4 py-12">
        <button
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-amber-300/85 hover:text-amber-200 mb-5"
        >
          <Home className="w-4 h-4" />
          <span>Back to Invitation</span>
        </button>

        <form
          onSubmit={handleLogin}
          className="rounded-3xl bg-[#2a0812]/95 border border-amber-400/35 p-7 shadow-2xl text-center space-y-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500/25 to-amber-400/25 border border-amber-400/40 text-amber-300 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-amber-50">
              Organizer Committee Login
            </h1>
            <p className="text-xs sm:text-sm text-amber-200/75 mt-1">
              Enter your Class 11 Organizer ID to access the farewell dashboard.
            </p>
          </div>

          {authError && (
            <div className="p-3 rounded-xl bg-rose-950 border border-rose-400/50 text-rose-200 text-xs">
              {authError}
            </div>
          )}

          <input
            type="password"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            placeholder="Enter Organizer ID"
            className="w-full px-4 py-3.5 rounded-xl bg-[#1a040a] border border-amber-400/35 text-center tracking-widest text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
          />

          <button
            type="submit"
            disabled={authenticating}
            className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 text-rose-950 shadow-lg hover:brightness-105 flex items-center justify-center gap-2"
          >
            {authenticating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Unlock className="w-4 h-4" />
            )}
            <span>Unlock Dashboard</span>
          </button>
        </form>
      </div>
    );
  }

  const perms = currentUser.permissions;
  const joiningCount = submissions.filter(
    (s) => s.attendance === 'Yes, Joining!'
  ).length;
  const singingCount = submissions.filter(
    (s) => s.singingParticipation === 'Yes'
  ).length;
  const speechCount = submissions.filter(
    (s) => s.speechParticipation === 'Yes'
  ).length;

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8 space-y-6">
      {/* Top Bar */}
      <div className="rounded-2xl bg-[#2a0812]/95 border border-amber-400/30 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/35">
              {currentUser.role}
            </span>
            <span className="text-xs text-amber-200/70">
              ID: {currentUser.id}
            </span>
          </div>
          <h1 className="font-serif text-xl sm:text-2xl font-bold text-amber-50 mt-1">
            Welcome, {currentUser.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isMaster && (
            <button
              onClick={() => setShowOrgManager(!showOrgManager)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-rose-600/30 border border-rose-400/45 text-rose-100 hover:bg-rose-600/45"
            >
              <ShieldCheck className="w-4 h-4 text-amber-300" />
              <span>Manage Organizers</span>
            </button>
          )}

          {perms.exportCsv && (
            <button
              onClick={exportFilteredCsv}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600/25 border border-emerald-400/40 text-emerald-200 hover:bg-emerald-600/35"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          )}

          <button
            onClick={() => setCurrentUser(null)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#1a040a] border border-amber-400/30 text-amber-200 hover:border-amber-300"
          >
            <Lock className="w-4 h-4" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Master Admin Organizer Manager Drawer */}
      {isMaster && showOrgManager && (
        <div className="rounded-3xl bg-[#250610]/95 border border-rose-400/40 p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg sm:text-xl font-bold text-amber-200">
              Class 11 Organizer Permissions
            </h2>
            <button
              onClick={() => setShowOrgManager(false)}
              className="text-amber-200/70 hover:text-amber-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form
            onSubmit={handleCreateOrganizer}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#190409] p-4 rounded-2xl border border-amber-400/20"
          >
            <input
              type="text"
              value={newOrgId}
              onChange={(e) => setNewOrgId(e.target.value)}
              placeholder="New ID (e.g., STAGE01)"
              className="px-3.5 py-2.5 rounded-xl bg-[#2a0812] border border-amber-400/30 text-xs sm:text-sm text-amber-50"
            />
            <input
              type="text"
              value={newOrgName}
              onChange={(e) => setNewOrgName(e.target.value)}
              placeholder="Organizer Name"
              className="px-3.5 py-2.5 rounded-xl bg-[#2a0812] border border-amber-400/30 text-xs sm:text-sm text-amber-50"
            />
            <input
              type="text"
              value={newOrgRole}
              onChange={(e) => setNewOrgRole(e.target.value)}
              placeholder="Role (e.g., Anchor / DJ)"
              className="px-3.5 py-2.5 rounded-xl bg-[#2a0812] border border-amber-400/30 text-xs sm:text-sm text-amber-50"
            />

            <div className="sm:col-span-3 flex flex-wrap gap-2 pt-1">
              {(
                [
                  ['attendance', 'Attendance'],
                  ['stage', 'Stage Acts'],
                  ['favSongs', 'Fav Songs'],
                  ['favTeachers', 'Fav Teachers'],
                  ['phones', 'Phone Numbers'],
                  ['exportCsv', 'CSV Export'],
                ] as const
              ).map(([key, label]) => (
                <button
                  type="button"
                  key={key}
                  onClick={() =>
                    setNewOrgPerms((p) => ({ ...p, [key]: !p[key] }))
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    newOrgPerms[key]
                      ? 'bg-amber-400 text-rose-950 border-amber-300'
                      : 'bg-[#2a0812] text-amber-200/70 border-amber-400/20'
                  }`}
                >
                  {newOrgPerms[key] ? '✓ ' : '+ '}
                  {label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="sm:col-span-3 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-rose-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create Organizer ID</span>
            </button>
          </form>

          {organizers.length > 0 && (
            <div className="space-y-2">
              {organizers.map((org) => (
                <div
                  key={org.id}
                  className="p-3.5 rounded-xl bg-[#190409] border border-amber-400/20 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <span className="font-bold text-amber-300 text-sm mr-2">
                      {org.id}
                    </span>
                    <span className="text-amber-100 text-sm">{org.name}</span>
                    <span className="text-xs text-amber-200/60 ml-2">
                      ({org.role})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleOrganizerStatus(org)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                        org.active
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                          : 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                      }`}
                    >
                      {org.active ? 'Active' : 'Paused'}
                    </button>
                    <button
                      onClick={() => handleDeleteOrganizer(org.id)}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/35"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Permission-Aware Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-[#2a0812]/90 border border-amber-400/25">
          <span className="text-xs text-amber-200/75 block">Total RSVPs</span>
          <span className="font-serif text-2xl sm:text-3xl font-bold text-amber-300">
            {submissions.length}
          </span>
        </div>

        {perms.attendance && (
          <div className="p-4 rounded-2xl bg-[#2a0812]/90 border border-amber-400/25">
            <span className="text-xs text-amber-200/75 block">Joining</span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-emerald-300">
              {joiningCount}
            </span>
          </div>
        )}

        {perms.stage && (
          <>
            <div className="p-4 rounded-2xl bg-[#2a0812]/90 border border-amber-400/25">
              <span className="text-xs text-amber-200/75 block">
                Singing Acts
              </span>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-rose-300">
                {singingCount}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[#2a0812]/90 border border-amber-400/25">
              <span className="text-xs text-amber-200/75 block">Speeches</span>
              <span className="font-serif text-2xl sm:text-3xl font-bold text-orange-300">
                {speechCount}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Filters & Search */}
      <div className="rounded-2xl bg-[#2a0812]/90 border border-amber-400/25 p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-amber-300/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search senior by name or section..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#190409] border border-amber-400/25 text-sm text-amber-50 placeholder-amber-200/35 focus:outline-none focus:border-amber-400"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {(['All', 'Science', 'Commerce', 'Humanities'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStreamFilter(st)}
              className={`px-3 py-1.5 rounded-lg font-semibold border ${
                streamFilter === st
                  ? 'bg-amber-400 text-rose-950 border-amber-300'
                  : 'bg-[#190409] text-amber-200/75 border-amber-400/20'
              }`}
            >
              {st}
            </button>
          ))}

          {perms.attendance &&
            (['Yes, Joining!', 'Not Sure Yet', "Can't Make It"] as const).map(
              (att) => (
                <button
                  key={att}
                  onClick={() =>
                    setAttendanceFilter(attendanceFilter === att ? 'All' : att)
                  }
                  className={`px-3 py-1.5 rounded-lg font-semibold border ${
                    attendanceFilter === att
                      ? 'bg-emerald-400 text-rose-950 border-emerald-300'
                      : 'bg-[#190409] text-amber-200/75 border-amber-400/20'
                  }`}
                >
                  {att}
                </button>
              )
            )}

          {perms.stage &&
            (['Singing', 'Speech'] as const).map((stg) => (
              <button
                key={stg}
                onClick={() =>
                  setStageFilter(stageFilter === stg ? 'All' : stg)
                }
                className={`px-3 py-1.5 rounded-lg font-semibold border ${
                  stageFilter === stg
                    ? 'bg-rose-500 text-white border-rose-300'
                    : 'bg-[#190409] text-amber-200/75 border-amber-400/20'
                }`}
              >
                {stg}
              </button>
            ))}
        </div>
      </div>

      {/* Submissions Roster */}
      {loadingData ? (
        <div className="text-center py-12 text-amber-200/80 flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-amber-400" />
          <span>Loading Class 12 roster...</span>
        </div>
      ) : filteredSubmissions.length === 0 ? (
        <div className="rounded-2xl bg-[#2a0812]/80 border border-amber-400/20 p-10 text-center text-amber-200/70 text-sm">
          No matching RSVPs found yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSubmissions.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="rounded-2xl bg-[#2a0812]/90 border border-amber-400/25 p-4 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-amber-50">
                    {item.name}
                  </h3>
                  <p className="text-xs text-amber-200/75">
                    {item.classSection} &bull; {item.stream}
                  </p>
                </div>
                {perms.attendance && (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {item.attendance}
                  </span>
                )}
              </div>

              {perms.phones && (
                <p className="text-xs text-amber-200/85 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>{item.phone}</span>
                </p>
              )}

              {perms.stage && (
                <div className="flex flex-wrap gap-2 text-xs">
                  {item.singingParticipation === 'Yes' && (
                    <span className="px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-400/35 text-rose-200">
                      🎤 Singing: {item.songName}
                    </span>
                  )}
                  {item.speechParticipation === 'Yes' && (
                    <span className="px-2.5 py-1 rounded-lg bg-orange-500/20 border border-orange-400/35 text-orange-200">
                      🎙️ Speech: {item.speechTopic}
                    </span>
                  )}
                </div>
              )}

              {(perms.favSongs || perms.favTeachers) && (
                <div className="pt-2 border-t border-amber-400/15 text-xs text-amber-200/75 space-y-1">
                  {perms.favSongs && item.favSong !== '-------' && (
                    <p>🎵 Song: {item.favSong}</p>
                  )}
                  {perms.favTeachers && item.favTeacher !== '-------' && (
                    <p>🎓 Mentor: {item.favTeacher}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
