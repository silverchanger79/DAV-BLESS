import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Flame,
  Music,
  Mic,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RefreshCw,
  AlertCircle,
  GraduationCap,
  Clock,
  Phone,
  User,
  BookOpen,
  Search,
  ShieldCheck,
  Lock,
  Ticket,
  KeyRound,
  LogOut,
  Download,
  BookHeart,
  Plus,
  Trash2,
  SlidersHorizontal,
  UserCheck,
  UserX,
  PartyPopper,
  LogIn,
  X,
  MessageCircle,
  Pencil
} from 'lucide-react';

// ============================================================================
// LIVE API & MASTER ADMIN CONFIGURATION
// ============================================================================

const MASTER_ADMIN_ID = '#2611A';

const GOOGLE_SHEET_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycby1xqpfsSmqQs-nlOJWArs8uTGegdreWlNkCPWACBALkdnOnpvxKN6BXppkJDX2LEwF_Q/exec';

const STREAM_OPTIONS = [
  '12 Science (PCM)',
  '12 Science (PCB)',
  '12 Commerce',
  '12 Humanities'
];

const CEREMONY_TIMELINE = [
  {
    date: '11 December',
    title: 'Registration Started',
    description:
      'Confirmation portal is officially live for all Class 12 seniors (Batch of 2026–27).'
  },
  {
    date: 'Mid January',
    title: 'Date Announced',
    description:
      'Official ceremony schedule, dress code, and auditorium reporting timings will be revealed.'
  },
  {
    date: 'Late Jan',
    title: 'The Moment of Fun',
    description:
      'Music, cultural tributes, tilak ceremony, and unforgettable stage moments hosted with love by Class 11.'
  },
  {
    date: 'Forever',
    title: 'A Lifetime of Memories',
    description:
      'Stepping out of DAV Khagaul with blessings, and bonds that last a lifetime.'
  }
];

const ATTENDANCE_OPTIONS = [
  {
    value: "Yes, I'm Coming",
    label: "Yes, I'm Coming",
    sublabel: "Wouldn't miss it for the world!",
    icon: CheckCircle2
  },
  {
    value: "No, Can't Make It",
    label: "No, Can't Make It",
    sublabel: 'Still sending my song & wishes',
    icon: XCircle
  },
  {
    value: "Can't Say Yet",
    label: "Can't Say Yet",
    sublabel: 'Will confirm closer to the date',
    icon: HelpCircle
  }
];

const DEFAULT_CUSTOM_PERMISSIONS = {
  viewAttendance: true,
  viewStage: true,
  viewFavSongs: true,
  viewFavTeachers: false,
  viewPhones: false,
  exportCsv: false
};

const FULL_ADMIN_PERMISSIONS = {
  viewAttendance: true,
  viewStage: true,
  viewFavSongs: true,
  viewFavTeachers: true,
  viewPhones: true,
  exportCsv: true
};

// Subtle, editorial Indian block-print lattice watermark (stationary on scroll)
const EDITORIAL_MOTIF_BG = `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23DAB370' stroke-opacity='0.055' stroke-width='1'%3E%3Cpath d='M60 8 L112 60 L60 112 L8 60 Z'/%3E%3Ccircle cx='60' cy='60' r='26'/%3E%3Ccircle cx='60' cy='60' r='8'/%3E%3Cpath d='M60 0 L60 16 M60 104 L60 120 M0 60 L16 60 M104 60 L120 60'/%3E%3C/g%3E%3C/svg%3E")`;

// ============================================================================
// GOOGLE SHEETS APPS SCRIPT API HELPERS
// ============================================================================

async function fetchLiveSheetBundle() {
  const response = await fetch(
    `${GOOGLE_SHEET_WEB_APP_URL}?action=all&t=${Date.now()}`,
    {
      method: 'GET',
      redirect: 'follow'
    }
  );
  const data = await response.json();
  if (!data.ok || !Array.isArray(data.submissions)) {
    throw new Error('Failed to fetch records from Google Sheet.');
  }
  return {
    submissions: data.submissions,
    organizers: Array.isArray(data.organizers) ? data.organizers : []
  };
}

async function createSubmissionInSheet(record: any) {
  await fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({
      action: 'create',
      ...record
    })
  });
}

async function updateAttendanceInSheet(
  id: string,
  whatsapp: string,
  attendance: string
) {
  await fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({
      action: 'updateAttendance',
      id,
      whatsapp,
      attendance
    })
  });
}

async function updateStudentDetailsInSheet(payload: {
  id: string;
  whatsapp: string;
  attendance: string;
  favSong: string;
  singingParticipation: string;
  songName: string;
  speechParticipation: string;
  speechTopic: string;
}) {
  await fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({
      action: 'updateDetails',
      ...payload
    })
  });
}

async function upsertOrganizerInSheet(payload: any) {
  await fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({
      action: 'upsertOrganizer',
      adminId: MASTER_ADMIN_ID,
      ...payload
    })
  });
}

async function deleteOrganizerInSheet(organizerId: string) {
  await fetch(GOOGLE_SHEET_WEB_APP_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8'
    },
    body: JSON.stringify({
      action: 'deleteOrganizer',
      adminId: MASTER_ADMIN_ID,
      organizerId
    })
  });
}

function normalizePhone10(raw: string): string {
  return String(raw || '')
    .replace(/\D/g, '')
    .slice(-10);
}

function isYes(val: any): boolean {
  return String(val || '').trim().toLowerCase() === 'yes';
}

function formatStageSummary(student: any): string {
  const singing = isYes(student.singingParticipation);
  const speech = isYes(student.speechParticipation);
  if (singing && speech) {
    return `Singing (${student.songName || 'TBD'}) + Speech (${
      student.speechTopic || 'TBD'
    })`;
  }
  if (singing) {
    return `Singing: ${student.songName || 'TBD'}`;
  }
  if (speech) {
    return `Speech: ${student.speechTopic || 'TBD'}`;
  }
  return 'No, Just Enjoying the Show';
}

// ============================================================================
// DOWNLOADABLE SOUVENIR PASS IMAGE GENERATOR (HTML5 Canvas -> PNG)
// ============================================================================
function downloadSouvenirPassImage(student: any) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 680;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm Ceremonial Charcoal-Espresso & Terracotta Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 680);
  bgGrad.addColorStop(0, '#22191A');
  bgGrad.addColorStop(0.55, '#171213');
  bgGrad.addColorStop(1, '#100C0D');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 680);

  // Outer Brushed Antique Gold Border
  ctx.strokeStyle = '#DAB370';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 1024, 624);

  // Inner Hairline Frame
  ctx.strokeStyle = 'rgba(218, 179, 112, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 42, 996, 596);

  // Top Overline
  ctx.fillStyle = '#DAB370';
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText('DAV PUBLIC SCHOOL, KHAGAUL  •  BATCH OF 2026–27', 76, 98);

  // Confirmed Pill Badge on Top Right
  ctx.fillStyle = 'rgba(56, 142, 124, 0.2)';
  ctx.fillRect(820, 68, 184, 42);
  ctx.strokeStyle = 'rgba(110, 203, 184, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(820, 68, 184, 42);
  ctx.fillStyle = '#8CE0CE';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('✓ CONFIRMED', 845, 95);

  // Main Title
  ctx.fillStyle = '#FAF6F0';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('Unlock Your Memories', 76, 162);

  ctx.fillStyle = '#E6CFA6';
  ctx.font = '22px sans-serif';
  ctx.fillText('Class 12 Farewell & Blessing Ceremony Keepsake', 76, 198);

  // Dashed Divider
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(218, 179, 112, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(76, 228);
  ctx.lineTo(1004, 228);
  ctx.stroke();
  ctx.restore();

  // Senior Name
  ctx.fillStyle = '#A89F9A';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('SENIOR NAME', 76, 272);

  ctx.fillStyle = '#DAB370';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(String(student.fullName || '').toUpperCase(), 76, 320);

  // Class & Stream
  ctx.fillStyle = '#A89F9A';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('CLASS & STREAM', 76, 372);

  ctx.fillStyle = '#FAF6F0';
  ctx.font = 'bold 25px sans-serif';
  ctx.fillText(`${student.stream} — Sec ${student.section}`, 76, 404);

  // Attendance
  ctx.fillStyle = '#A89F9A';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('RSVP STATUS', 580, 372);

  ctx.fillStyle = '#8CE0CE';
  ctx.font = 'bold 25px sans-serif';
  ctx.fillText(String(student.attendance || 'Confirmed'), 580, 404);

  // Playlist Track
  ctx.fillStyle = '#A89F9A';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('YOUR PLAYLIST TRACK', 76, 456);

  ctx.fillStyle = '#E6CFA6';
  ctx.font = '21px sans-serif';
  const songText = String(student.favSong || '');
  ctx.fillText(
    songText.length > 56 ? songText.slice(0, 53) + '...' : songText,
    76,
    486
  );

  // Stage Spotlight
  ctx.fillStyle = '#A89F9A';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('STAGE PARTICIPATION', 76, 534);

  ctx.fillStyle = '#FAF6F0';
  ctx.font = '20px sans-serif';
  const stageText = formatStageSummary(student);
  ctx.fillText(
    stageText.length > 62 ? stageText.slice(0, 59) + '...' : stageText,
    76,
    562
  );

  // Bottom Fun Note
  ctx.fillStyle = 'rgba(218, 179, 112, 0.1)';
  ctx.fillRect(76, 586, 928, 44);
  ctx.fillStyle = '#E7DFD5';
  ctx.font = '16px sans-serif';
  ctx.fillText(
    'No stress! Bringing this pass is not required — just a fun keepsake while we wait for you.',
    96,
    614
  );

  const link = document.createElement('a');
  const safeFileName = String(student.fullName || 'Senior')
    .trim()
    .replace(/\s+/g, '_');
  link.download = `DAV_Khagaul_Memory_Pass_${safeFileName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ============================================================================
// CUSTOM HOOK: SCROLL REVEAL (IntersectionObserver)
// ============================================================================
function useScrollReveal(
  options = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(element);
      }
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return [ref, isVisible] as const;
}

// ============================================================================
// REUSABLE SCROLL-REVEAL WRAPPER COMPONENT
// ============================================================================
function RevealBlock({
  children,
  delay = 0,
  className = ''
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// SHARED TOP HEADER & UNIFIED LOGIN MODAL
// ============================================================================
function EditorialNavbar({
  onNavigate,
  onOpenLogin,
  rightSlot
}: {
  onNavigate: (path: string) => void;
  onOpenLogin: () => void;
  rightSlot?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#120F10]/85 backdrop-blur-md border-b border-[#DAB370]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
          title="Home — DAV Khagaul"
        >
          <div className="w-9 h-9 rounded-xl bg-[#DAB370]/12 border border-[#DAB370]/35 flex items-center justify-center group-hover:border-[#DAB370]/70 transition-colors">
            <GraduationCap className="w-4 h-4 text-[#DAB370]" />
          </div>
          <span className="hidden sm:inline font-serif-display text-sm font-semibold tracking-[0.14em] text-[#E6CFA6] group-hover:text-[#FAF6F0] transition-colors">
            BATCH OF 2026–27
          </span>
        </button>

        {rightSlot ? (
          rightSlot
        ) : (
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] active:scale-95 transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/status')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-[#FAF6F0] bg-[#1E191A] hover:bg-[#282122] border border-[#DAB370]/25 hover:border-[#DAB370]/55 transition-colors cursor-pointer"
            >
              <Ticket className="w-3.5 h-3.5 text-[#DAB370]" />
              <span>Check My Status</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

function LoginChoiceModal({
  isOpen,
  onClose,
  onNavigate
}: {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#1A1516] border border-[#DAB370]/35 shadow-[0_24px_70px_rgba(0,0,0,0.8)] p-6 sm:p-7 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login dialog"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 flex items-center justify-center text-[#A89F9A] hover:text-[#FAF6F0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#DAB370] block mb-1">
            DAV Khagaul • Farewell Portal
          </span>
          <h2 className="font-serif-display text-2xl font-bold text-[#FAF6F0]">
            Sign In to Continue
          </h2>
          <p className="text-xs sm:text-sm text-[#B7AEA8] mt-1">
            Select your role to access your keepsake pass or organizer desk.
          </p>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('/status');
            }}
            className="w-full text-left p-4 rounded-xl bg-[#231C1E] hover:bg-[#2B2225] border border-[#DAB370]/30 hover:border-[#DAB370]/70 transition-all flex items-center justify-between gap-3 group cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#EAB34B]/15 border border-[#EAB34B]/40 text-[#EAB34B] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm sm:text-base font-bold text-[#FAF6F0] group-hover:text-[#EAB34B] transition-colors">
                  Login as Participant
                </span>
                <span className="block text-xs text-[#A89F9A] mt-0.5">
                  Class 12 Seniors — Check status, update details &amp; download pass
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#DAB370] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('/dashboard');
            }}
            className="w-full text-left p-4 rounded-xl bg-[#231C1E] hover:bg-[#2B2225] border border-[#C95D3E]/35 hover:border-[#C95D3E]/75 transition-all flex items-center justify-between gap-3 group cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#C95D3E]/15 border border-[#C95D3E]/45 text-[#E88366] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-sm sm:text-base font-bold text-[#FAF6F0] group-hover:text-[#E88366] transition-colors">
                  Login as Team Member / Organizer
                </span>
                <span className="block text-xs text-[#A89F9A] mt-0.5">
                  Class 11 Committee — Guest roster, batches, stage acts &amp; permissions
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#E88366] group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// REUSABLE COMPONENT: CEREMONY JOURNEY TIMELINE
// ============================================================================
function CeremonyTimelineSection({ className = '' }: { className?: string }) {
  return (
    <section className={className}>
      <RevealBlock>
        <div className="rounded-2xl bg-[#1A1516]/90 backdrop-blur-md border border-[#DAB370]/25 p-6 sm:p-9 shadow-[0_18px_50px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2 mb-7 pb-4 border-b border-[#DAB370]/15">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#DAB370]" />
              <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF6F0]">
                Ceremony Journey Timeline
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#DAB370]/85 uppercase tracking-wider">
              Batch 2026–27
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#DAB370] before:via-[#DAB370]/45 before:to-[#DAB370]/15">
            {CEREMONY_TIMELINE.map((milestone, index) => (
              <RevealBlock key={milestone.title} delay={index * 90}>
                <div className="relative group">
                  <span
                    className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center border transition-transform group-hover:scale-105 ${
                      index === 0
                        ? 'bg-[#DAB370] border-[#FAF6F0] text-[#151112]'
                        : 'bg-[#151112] border-[#DAB370]/60 text-[#DAB370]'
                    }`}
                  >
                    <span className="text-[10px] font-bold">{index + 1}</span>
                  </span>

                  <div className="rounded-xl bg-[#130F10]/85 border border-[#DAB370]/18 group-hover:border-[#DAB370]/45 p-4 sm:p-5 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#DAB370]">
                        <Calendar className="w-3.5 h-3.5" />
                        {milestone.date}
                      </span>
                      {index === 0 && (
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#388E7C]/20 text-[#8CE0CE] border border-[#388E7C]/40">
                          Live Now
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#FAF6F0]">
                      {milestone.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#C4BCB6] mt-1 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </RevealBlock>
    </section>
  );
}

// ============================================================================
// COMPONENT: SOUVENIR "UNLOCK YOUR MEMORIES" PASS CARD
// (WITH LIVE RSVP SWITCHER + INLINE STUDENT EDIT DETAILS PANEL)
// ============================================================================
function UnlockMemoriesPassCard({
  student,
  onUpdateAttendance,
  onUpdateDetails
}: {
  student: any;
  onUpdateAttendance?: (id: string, whatsapp: string, newAtt: string) => void;
  onUpdateDetails?: (updated: {
    id: string;
    whatsapp: string;
    attendance: string;
    favSong: string;
    singingParticipation: string;
    songName: string;
    speechParticipation: string;
    speechTopic: string;
  }) => void;
}) {
  const [selectedAttendance, setSelectedAttendance] = useState(
    student.attendance || "Yes, I'm Coming"
  );
  const [isUpdatingRsvp, setIsUpdatingRsvp] = useState(false);
  const [rsvpSavedMsg, setRsvpSavedMsg] = useState('');

  // Inline Edit Details State
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [editFavSong, setEditFavSong] = useState(student.favSong || '');
  const [editSinging, setEditSinging] = useState(
    isYes(student.singingParticipation)
  );
  const [editSongName, setEditSongName] = useState(
    student.songName === '-------' ? '' : student.songName || ''
  );
  const [editSpeech, setEditSpeech] = useState(
    isYes(student.speechParticipation)
  );
  const [editSpeechTopic, setEditSpeechTopic] = useState(
    student.speechTopic === '-------' ? '' : student.speechTopic || ''
  );
  const [isSavingDetails, setIsSavingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState('');
  const [detailsSavedMsg, setDetailsSavedMsg] = useState('');

  useEffect(() => {
    setSelectedAttendance(student.attendance || "Yes, I'm Coming");
    setEditFavSong(student.favSong || '');
    setEditSinging(isYes(student.singingParticipation));
    setEditSongName(
      student.songName === '-------' ? '' : student.songName || ''
    );
    setEditSpeech(isYes(student.speechParticipation));
    setEditSpeechTopic(
      student.speechTopic === '-------' ? '' : student.speechTopic || ''
    );
  }, [student]);

  const handleRsvpChange = async (newAttendance: string) => {
    if (newAttendance === selectedAttendance || isUpdatingRsvp) return;

    const previousAttendance = selectedAttendance;
    setSelectedAttendance(newAttendance);
    setIsUpdatingRsvp(true);
    setRsvpSavedMsg('');

    try {
      await updateAttendanceInSheet(
        student.id,
        normalizePhone10(student.whatsapp),
        newAttendance
      );
      if (onUpdateAttendance) {
        onUpdateAttendance(student.id, student.whatsapp, newAttendance);
      }
      setRsvpSavedMsg('RSVP updated!');
      setTimeout(() => setRsvpSavedMsg(''), 3000);
    } catch {
      setSelectedAttendance(previousAttendance);
    } finally {
      setIsUpdatingRsvp(false);
    }
  };

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    setDetailsError('');
    setDetailsSavedMsg('');

    if (!editFavSong.trim()) {
      setDetailsError('Please enter your favourite song.');
      return;
    }
    if (editSinging && !editSongName.trim()) {
      setDetailsError('Please enter the song you want to sing on stage.');
      return;
    }
    if (editSpeech && !editSpeechTopic.trim()) {
      setDetailsError('Please enter your speech topic or theme.');
      return;
    }

    setIsSavingDetails(true);
    const isNotComing = selectedAttendance === "No, Can't Make It";
    const payload = {
      id: student.id,
      whatsapp: normalizePhone10(student.whatsapp),
      attendance: selectedAttendance,
      favSong: editFavSong.trim(),
      singingParticipation: !isNotComing && editSinging ? 'Yes' : 'No',
      songName:
        !isNotComing && editSinging ? editSongName.trim() : '-------',
      speechParticipation: !isNotComing && editSpeech ? 'Yes' : 'No',
      speechTopic:
        !isNotComing && editSpeech ? editSpeechTopic.trim() : '-------'
    };

    try {
      await updateStudentDetailsInSheet(payload);
      if (onUpdateDetails) {
        onUpdateDetails(payload);
      }
      setIsEditingDetails(false);
      setDetailsSavedMsg('Details updated!');
      setTimeout(() => setDetailsSavedMsg(''), 3500);
    } catch {
      setDetailsError('Could not save changes. Please check your connection.');
    } finally {
      setIsSavingDetails(false);
    }
  };

  const liveStudentForPass = {
    ...student,
    attendance: selectedAttendance
  };

  return (
    <div className="relative rounded-2xl bg-gradient-to-br from-[#231B1C] via-[#1A1415] to-[#130E0F] border border-[#DAB370]/55 p-6 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.65)] overflow-hidden text-left">
      {/* Top Pass Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-dashed border-[#DAB370]/35">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DAB370]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unlock Your Memories</span>
          </div>
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF6F0] mt-1">
            Class 12 Blessing Ceremony
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#388E7C]/20 text-[#8CE0CE] border border-[#388E7C]/45">
          <CheckCircle2 className="w-4 h-4" />
          <span>Confirmed</span>
        </span>
      </div>

      {/* Student Details */}
      <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89F9A] block">
            Senior Name
          </span>
          <span className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF6F0]">
            {student.fullName}
          </span>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89F9A] block">
            Class &amp; Stream
          </span>
          <span className="font-semibold text-[#E6CFA6] text-base">
            {student.stream} — Sec {student.section}
          </span>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89F9A] block">
            Your Playlist Song
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#FAF6F0] mt-0.5">
            <Music className="w-4 h-4 text-[#DAB370] shrink-0" />
            <span>{student.favSong}</span>
          </span>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89F9A] block">
            Stage Participation
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#E6CFA6] mt-0.5">
            <Mic className="w-4 h-4 text-[#C95D3E] shrink-0" />
            <span>{formatStageSummary(student)}</span>
          </span>
        </div>
      </div>

      {/* Edit My Details Toggle / Form */}
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <button
            type="button"
            onClick={() => {
              setIsEditingDetails((prev) => !prev);
              setDetailsError('');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#E6CFA6] bg-[#130F10] hover:bg-[#282122] border border-[#DAB370]/35 transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#DAB370]" />
            <span>
              {isEditingDetails ? 'Close Editor' : 'Edit Song & Stage Details'}
            </span>
          </button>

          {detailsSavedMsg && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8CE0CE]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {detailsSavedMsg}
            </span>
          )}
        </div>

        {isEditingDetails && (
          <form
            onSubmit={handleSaveDetails}
            className="rounded-xl bg-[#130F10]/95 border border-[#DAB370]/35 p-4 space-y-3.5 animate-fade-in"
          >
            <div>
              <label className="block text-xs font-semibold text-[#E6CFA6] mb-1">
                Favourite Song (Ceremony Playlist)
              </label>
              <input
                type="text"
                value={editFavSong}
                onChange={(e) => setEditFavSong(e.target.value)}
                placeholder="Song name & artist"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-xs sm:text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none"
              />
            </div>

            {selectedAttendance === "No, Can't Make It" ? (
              <p className="text-xs text-[#A89F9A] italic">
                Stage performances are paused while your RSVP is set to
                &ldquo;No, Can&apos;t Make It&rdquo;.
              </p>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF6F0] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editSinging}
                      onChange={(e) => setEditSinging(e.target.checked)}
                      className="accent-[#EAB34B] w-4 h-4"
                    />
                    <span>Singing on Stage</span>
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF6F0] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editSpeech}
                      onChange={(e) => setEditSpeech(e.target.checked)}
                      className="accent-[#EAB34B] w-4 h-4"
                    />
                    <span>Speech on Stage</span>
                  </label>
                </div>

                {editSinging && (
                  <div>
                    <label className="block text-xs font-semibold text-[#E6CFA6] mb-1">
                      Song You&apos;ll Sing
                    </label>
                    <input
                      type="text"
                      value={editSongName}
                      onChange={(e) => setEditSongName(e.target.value)}
                      placeholder="e.g., Tera Yaar Hoon Main — Arijit Singh"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-xs sm:text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none"
                    />
                  </div>
                )}

                {editSpeech && (
                  <div>
                    <label className="block text-xs font-semibold text-[#E6CFA6] mb-1">
                      Speech Topic / Theme
                    </label>
                    <input
                      type="text"
                      value={editSpeechTopic}
                      onChange={(e) => setEditSpeechTopic(e.target.value)}
                      placeholder="e.g., 14 Years at DAV Khagaul"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-xs sm:text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none"
                    />
                  </div>
                )}
              </>
            )}

            {detailsError && (
              <p className="text-xs text-rose-400 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{detailsError}</span>
              </p>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsEditingDetails(false)}
                className="px-3.5 py-2 rounded-lg text-xs text-[#C4BCB6] bg-white/5 hover:bg-white/10 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSavingDetails}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] disabled:opacity-60 cursor-pointer"
              >
                {isSavingDetails ? (
                  <>
                    <Clock className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>Save Changes</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Interactive RSVP Status Switcher */}
      <div className="rounded-xl bg-[#130F10]/90 border border-[#DAB370]/25 p-4 mb-5">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-xs font-semibold text-[#E6CFA6]">
            Plans changed? Update your attendance anytime:
          </span>
          {isUpdatingRsvp ? (
            <span className="inline-flex items-center gap-1 text-[11px] text-[#DAB370]">
              <Clock className="w-3 h-3 animate-spin" />
              Saving...
            </span>
          ) : rsvpSavedMsg ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#8CE0CE]">
              <CheckCircle2 className="w-3 h-3" />
              {rsvpSavedMsg}
            </span>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {ATTENDANCE_OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = selectedAttendance === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                disabled={isUpdatingRsvp}
                onClick={() => handleRsvpChange(opt.value)}
                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-xs font-bold border transition-all cursor-pointer disabled:opacity-60 ${
                  active
                    ? 'bg-[#EAB34B] text-[#151112] border-[#EAB34B]'
                    : 'bg-white/[0.03] text-[#E7DFD5] border-[#DAB370]/20 hover:border-[#DAB370]/55'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fun Stress-Free Note */}
      <div className="rounded-xl bg-[#DAB370]/10 border border-[#DAB370]/25 p-4 mb-5 flex items-start gap-3">
        <BookHeart className="w-5 h-5 text-[#DAB370] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#E6CFA6] leading-relaxed">
          <strong className="text-[#FAF6F0]">
            No stress — bringing this pass is not necessary!
          </strong>{' '}
          We are welcoming you regardless, so you don’t need to print or carry
          this to the ceremony. Download it just as a fun digital keepsake!
        </p>
      </div>

      {/* Bottom Download Action */}
      <div className="pt-4 border-t border-dashed border-[#DAB370]/35 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-xs text-[#A89F9A]">
          DAV Public School, Khagaul • Batch 2026–27
        </span>

        <button
          type="button"
          onClick={() => downloadSouvenirPassImage(liveStudentForPass)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] active:scale-95 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Keepsake Pass</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT: MINIMAL STICKY BOTTOM YELLOW LOGIN PILL (NETLIFY-SAFE)
// ============================================================================
function StickyBottomLoginPill({
  isHidden,
  onOpenLogin
}: {
  isHidden: boolean;
  onOpenLogin: () => void;
}) {
  return (
    <div
      style={{
        position: 'fixed',
        bottom: '14px',
        left: '14px',
        zIndex: 45
      }}
      className={`transition-all duration-300 transform ${
        isHidden
          ? 'translate-y-16 opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100 pointer-events-auto'
      }`}
    >
      <button
        type="button"
        onClick={onOpenLogin}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] active:scale-95 transition-all shadow-[0_8px_24px_rgba(0,0,0,0.65)] border border-[#F8D37E] cursor-pointer"
      >
        <LogIn className="w-3.5 h-3.5" />
        <span>Login</span>
      </button>
    </div>
  );
}

// ============================================================================
// SHARED TWO-LINE EDITORIAL FOOTER
// ============================================================================
function EditorialFooter({
  onNavigate,
  onOpenLogin
}: {
  onNavigate: (path: string) => void;
  onOpenLogin: () => void;
}) {
  return (
    <footer className="mt-14 pt-8 border-t border-[#DAB370]/15 text-center text-xs sm:text-sm text-[#A89F9A] space-y-2">
      <p className="text-[#E7DFD5] font-medium">
        With love &amp; best wishes for your Boards — Class 11
      </p>

      <p className="text-[#B7AEA8]">
        DAV Public School, Khagaul • Batch of 2026–27
      </p>

      <p className="text-[#B7AEA8] flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <button
          type="button"
          onClick={() => onNavigate('/form')}
          className="hover:text-[#EAB34B] transition-colors cursor-pointer"
        >
          Confirm Your Spot
        </button>
        <span className="text-[#6E6560]">•</span>
        <button
          type="button"
          onClick={onOpenLogin}
          className="hover:text-[#EAB34B] transition-colors cursor-pointer"
        >
          Login
        </button>
        <span className="text-[#6E6560]">•</span>
        <button
          type="button"
          onClick={() => onNavigate('/status')}
          className="hover:text-[#EAB34B] transition-colors cursor-pointer"
        >
          Check My Status
        </button>
        <span className="text-[#6E6560]">•</span>
        <button
          type="button"
          onClick={() => onNavigate('/dashboard')}
          className="hover:text-[#EAB34B] transition-colors cursor-pointer"
        >
          Organizer Login
        </button>
      </p>
    </footer>
  );
}

// ============================================================================
// PAGE 1: HOME / TRIBUTE LANDING PAGE ('/')
// ============================================================================
function HomePage({
  onNavigate,
  onOpenLogin
}: {
  onNavigate: (path: string) => void;
  onOpenLogin: () => void;
}) {
  const joinSectionRef = useRef<HTMLElement | null>(null);
  const [hideBottomBar, setHideBottomBar] = useState(false);

  useEffect(() => {
    const target = joinSectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideBottomBar(entry.isIntersecting);
      },
      {
        threshold: 0.15
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const scrollToTribute = () => {
    const el = document.getElementById('tribute-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const highlights = [
    {
      icon: Flame,
      title: 'Blessings & Tilak',
      description:
        'A traditional ceremonial welcome with sacred tilak, lamp lighting, and heartfelt blessings from our Principal, faculty, and juniors before your board exams.'
    },
    {
      icon: Music,
      title: 'Your Song & Stage Spotlight',
      description:
        'Add your favorite track to the ceremony playlist or sign up to sing or deliver a farewell speech on stage.'
    }
  ];

  return (
    <div className="min-h-screen text-[#FAF6F0] relative overflow-x-hidden pb-20">
      <EditorialNavbar onNavigate={onNavigate} onOpenLogin={onOpenLogin} />

      <section className="relative z-10 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-16 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="mb-5 sm:mb-6">
            <span className="font-serif-display text-lg sm:text-2xl md:text-3xl font-bold tracking-[0.18em] uppercase text-[#E6CFA6]">
              DAV Khagaul
            </span>
            <div className="mt-2 mx-auto w-16 h-px bg-[#DAB370]/60" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1C1718]/90 border border-[#DAB370]/30 mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-[#DAB370]" />
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase text-[#DAB370]">
              Batch of 2026–27 • Farewell &amp; Blessings
            </span>
          </div>

          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-5 text-[#FAF6F0]">
            Bye Bye, <span className="text-[#EAB34B]">Class 12</span>
          </h1>

          <p className="max-w-xl text-base sm:text-xl text-[#D0C7C0] font-normal leading-relaxed mb-8">
            A Farewell &amp; Blessing Ceremony for the Batch of 2026–27 —{' '}
            <span className="text-[#FAF6F0] font-medium">
              Organized with love by Class 11.
            </span>
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-5 px-5 py-3.5 sm:px-7 sm:py-4 rounded-2xl sm:rounded-full bg-[#1B1617]/95 border border-[#DAB370]/30 shadow-[0_12px_35px_rgba(0,0,0,0.45)] mb-11">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF6F0]">
              <Calendar className="w-4 h-4 text-[#EAB34B] shrink-0" />
              <span>
                <strong className="text-[#DAB370]">Date:</strong> To be
                confirmed by mid Jan
              </span>
            </div>
            <span className="hidden sm:inline text-[#DAB370]/30">|</span>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF6F0]">
              <MapPin className="w-4 h-4 text-[#C95D3E] shrink-0" />
              <span>
                <strong className="text-[#DAB370]">Venue:</strong> DAV Khagaul
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTribute}
            aria-label="Scroll down"
            className="group flex items-center justify-center cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#1B1617] border border-[#DAB370]/40 flex items-center justify-center group-hover:border-[#DAB370] transition-colors">
              <ChevronDown className="w-5 h-5 text-[#DAB370]" />
            </div>
          </button>
        </div>
      </section>

      <section
        id="tribute-section"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
      >
        <RevealBlock className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#DAB370]/50" />
          <Sparkles className="w-4 h-4 text-[#DAB370]" />
          <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#DAB370]/50" />
        </RevealBlock>

        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8 mb-16 sm:mb-20">
          <RevealBlock delay={50}>
            <p className="font-serif-display text-xl sm:text-3xl md:text-4xl text-[#FAF6F0] leading-snug">
              “From morning assemblies and corridor laughter to board exam
              countdowns...”
            </p>
          </RevealBlock>

          <RevealBlock delay={160}>
            <p className="text-base sm:text-xl text-[#C4BCB6] leading-relaxed">
              Every shared notebook, last-minute practical, house cheer, and
              unspoken mentorship has left an unforgettable mark on these
              halls.
            </p>
          </RevealBlock>

          <RevealBlock delay={260}>
            <p className="text-base sm:text-xl text-[#E6CFA6] leading-relaxed font-medium">
              Before you step out of DAV Khagaul into the world, join us for
              one unforgettable day of blessings, music, and memories.
            </p>
          </RevealBlock>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {highlights.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <RevealBlock key={item.title} delay={idx * 140} className="h-full">
                <div className="h-full rounded-2xl bg-[#1A1516]/90 backdrop-blur-md border border-[#DAB370]/22 hover:border-[#DAB370]/55 p-6 sm:p-8 transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-[#C95D3E]/15 border border-[#C95D3E]/35 flex items-center justify-center mb-5">
                    <IconComponent className="w-5 h-5 text-[#E88366]" />
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-[#FAF6F0] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#C4BCB6] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      <CeremonyTimelineSection className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12" />

      <section
        ref={joinSectionRef}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-12 sm:py-16"
      >
        <RevealBlock>
          <div className="relative rounded-2xl bg-[#1B1617]/95 backdrop-blur-md border border-[#DAB370]/35 p-8 sm:p-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#DAB370] mb-3">
              RSVP &amp; STAGE SPOTLIGHT
            </span>

            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF6F0] mb-4">
              Are You Joining? Confirm Your Spot
            </h2>

            <p className="max-w-xl mx-auto text-sm sm:text-base md:text-lg text-[#C4BCB6] leading-relaxed mb-8">
              Feature your favorite song on the ceremony playlist and sign up
              if you’d like to{' '}
              <span className="text-[#E6CFA6] font-medium">
                sing or deliver a speech
              </span>{' '}
              on stage!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/form')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-base font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Confirm Your Spot</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/status')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#FAF6F0] bg-[#241D1F] hover:bg-[#2D2427] border border-[#DAB370]/30 transition-all cursor-pointer"
              >
                <Ticket className="w-4 h-4 text-[#DAB370]" />
                <span>Check My Status</span>
              </button>
            </div>
          </div>
        </RevealBlock>

        <EditorialFooter onNavigate={onNavigate} onOpenLogin={onOpenLogin} />
      </section>

      <StickyBottomLoginPill
        isHidden={hideBottomBar}
        onOpenLogin={onOpenLogin}
      />
    </div>
  );
}

// ============================================================================
// PAGE 2: DEDICATED CONFIRMATION FORM PAGE ('/form')
// ============================================================================
function ConfirmationFormPage({
  onNavigate,
  onOpenLogin,
  submissions,
  onAddSubmission,
  onSyncAll,
  onAutoLoginToStatus,
  onUpdateAttendance,
  onUpdateDetails
}: {
  onNavigate: (path: string) => void;
  onOpenLogin: () => void;
  submissions: any[];
  onAddSubmission: (rec: any) => void;
  onSyncAll: (bundle: { submissions: any[]; organizers: any[] }) => void;
  onAutoLoginToStatus: (student: any) => void;
  onUpdateAttendance: (id: string, whatsapp: string, newAtt: string) => void;
  onUpdateDetails: (updated: any) => void;
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    stream: '',
    section: '',
    whatsapp: '',
    attendance: '',
    favTeacher: '',
    favSong: '',
    singingParticipation: false,
    songName: '',
    speechParticipation: false,
    speechTopic: '',
    justEnjoying: false
  });

  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatusText, setSubmitStatusText] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<any>(null);

  const handleFieldChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleToggleSinging = () => {
    setFormData((prev) => {
      const nextSinging = !prev.singingParticipation;
      return {
        ...prev,
        singingParticipation: nextSinging,
        songName: nextSinging ? prev.songName : '',
        justEnjoying: nextSinging ? false : prev.justEnjoying
      };
    });
    setErrors((prev) => ({ ...prev, stage: null, songName: null }));
  };

  const handleToggleSpeech = () => {
    setFormData((prev) => {
      const nextSpeech = !prev.speechParticipation;
      return {
        ...prev,
        speechParticipation: nextSpeech,
        speechTopic: nextSpeech ? prev.speechTopic : '',
        justEnjoying: nextSpeech ? false : prev.justEnjoying
      };
    });
    setErrors((prev) => ({ ...prev, stage: null, speechTopic: null }));
  };

  const handleSelectJustEnjoying = () => {
    setFormData((prev) => ({
      ...prev,
      singingParticipation: false,
      songName: '',
      speechParticipation: false,
      speechTopic: '',
      justEnjoying: !prev.justEnjoying
    }));
    setErrors((prev) => ({
      ...prev,
      stage: null,
      songName: null,
      speechTopic: null
    }));
  };

  const handleWhatsAppChange = (raw: string) => {
    let digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      digits = digits.slice(2);
    }
    digits = digits.slice(0, 10);
    handleFieldChange('whatsapp', digits);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.stream) {
      newErrors.stream = 'Please select your Class & Stream.';
    }

    if (!formData.section.trim()) {
      newErrors.section = 'Please enter your section (e.g., A, B).';
    }

    if (!/^[6-9]\d{9}$/.test(formData.whatsapp)) {
      newErrors.whatsapp =
        'Enter a valid 10-digit Indian WhatsApp mobile number.';
    }

    if (!formData.attendance) {
      newErrors.attendance = 'Please let us know if you are joining us.';
    }

    if (!formData.favTeacher.trim()) {
      newErrors.favTeacher =
        'Please share your favourite teacher at DAV Khagaul.';
    }

    if (!formData.favSong.trim()) {
      newErrors.favSong =
        'Please enter a song name & artist for the ceremony playlist.';
    }

    if (
      !formData.singingParticipation &&
      !formData.speechParticipation &&
      !formData.justEnjoying
    ) {
      newErrors.stage =
        'Please pick Singing, Speech, or "No, Just Enjoying the Show".';
    }

    if (formData.singingParticipation && !formData.songName.trim()) {
      newErrors.songName = 'Please enter the song you want to sing on stage.';
    }

    if (formData.speechParticipation && !formData.speechTopic.trim()) {
      newErrors.speechTopic = 'Please enter your speech topic or theme.';
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      const firstErrorKey = Object.keys(validationErrors)[0];
      const errorEl = document.getElementById(`field-${firstErrorKey}`);
      if (errorEl) {
        errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      setSubmitStatusText('Checking existing registrations...');
      let latestList = submissions;
      try {
        const bundle = await fetchLiveSheetBundle();
        latestList = bundle.submissions;
        if (onSyncAll) {
          onSyncAll(bundle);
        }
      } catch {
        // Fallback to local cache
      }

      const existingMatch = latestList.find(
        (item) => normalizePhone10(item.whatsapp) === formData.whatsapp
      );

      if (existingMatch) {
        if (onAutoLoginToStatus) {
          onAutoLoginToStatus(existingMatch);
        }
        return;
      }

      setSubmitStatusText('Confirming your spot...');
      const cleanRecord = {
        id: `DAV-${Date.now()}`,
        fullName: formData.fullName.trim(),
        stream: formData.stream,
        section: formData.section.trim().toUpperCase(),
        whatsapp: formData.whatsapp,
        attendance: formData.attendance,
        favTeacher: formData.favTeacher.trim(),
        favSong: formData.favSong.trim(),
        singingParticipation: formData.singingParticipation ? 'Yes' : 'No',
        songName: formData.singingParticipation
          ? formData.songName.trim()
          : '-------',
        speechParticipation: formData.speechParticipation ? 'Yes' : 'No',
        speechTopic: formData.speechParticipation
          ? formData.speechTopic.trim()
          : '-------',
        passNumber: '',
        status: 'Confirmed'
      };

      await createSubmissionInSheet(cleanRecord);

      if (onAddSubmission) {
        onAddSubmission(cleanRecord);
      }

      setSubmittedRecord(cleanRecord);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrors({
        submit:
          'Submission failed. Please check your internet connection and try again.'
      });
    } finally {
      setIsSubmitting(false);
      setSubmitStatusText('');
    }
  };

  return (
    <div className="min-h-screen text-[#FAF6F0] relative overflow-x-hidden pb-16">
      <EditorialNavbar onNavigate={onNavigate} onOpenLogin={onOpenLogin} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 pt-8">
        <div className="mb-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-[#E6CFA6] bg-[#1A1516] hover:bg-[#241D1F] border border-[#DAB370]/25 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#DAB370]" />
            <span>Back to Invite</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/status')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#FAF6F0] bg-[#1A1516] hover:bg-[#241D1F] border border-[#DAB370]/25 transition-colors cursor-pointer"
          >
            <Ticket className="w-4 h-4 text-[#DAB370]" />
            <span>Check My Status</span>
          </button>
        </div>

        <CeremonyTimelineSection className="mb-8" />

        {submittedRecord ? (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-2xl bg-[#1A1516]/95 border border-[#DAB370]/45 p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.6)] text-center">
              <div className="w-14 h-14 rounded-xl bg-[#EAB34B] text-[#151112] flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-7 h-7" />
              </div>

              <span className="inline-block px-3.5 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-[#388E7C]/20 text-[#8CE0CE] border border-[#388E7C]/40 mb-4">
                Confirmed
              </span>

              <h1 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#FAF6F0] leading-snug mb-3">
                You’re Confirmed,{' '}
                <span className="text-[#EAB34B]">
                  {submittedRecord.fullName}
                </span>
                !
              </h1>

              <p className="text-sm sm:text-base text-[#C4BCB6] max-w-lg mx-auto">
                Your spot, playlist pick, and stage preferences are locked in for
                our Farewell &amp; Blessing Ceremony!
              </p>
            </div>

            <UnlockMemoriesPassCard
              student={submittedRecord}
              onUpdateAttendance={(id, whatsapp, newAtt) => {
                setSubmittedRecord((prev: any) =>
                  prev ? { ...prev, attendance: newAtt } : prev
                );
                if (onUpdateAttendance) {
                  onUpdateAttendance(id, whatsapp, newAtt);
                }
              }}
              onUpdateDetails={(updated) => {
                setSubmittedRecord((prev: any) =>
                  prev ? { ...prev, ...updated } : prev
                );
                if (onUpdateDetails) {
                  onUpdateDetails(updated);
                }
              }}
            />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#E6CFA6] bg-[#1A1516] hover:bg-[#241D1F] border border-[#DAB370]/30 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#DAB370]" />
                <span>Back to Invite</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#1A1516]/95 backdrop-blur-md border border-[#DAB370]/30 p-6 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
            <div className="mb-8 border-b border-[#DAB370]/15 pb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#DAB370] mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>DAV Public School, Khagaul</span>
              </div>
              <h1 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#FAF6F0] leading-tight mb-2">
                Confirm Your Spot — Class 12 Blessing Ceremony
              </h1>
              <p className="text-xs sm:text-sm text-[#C4BCB6]">
                Please fill in all fields marked with{' '}
                <span className="text-[#EAB34B] font-bold">*</span> so we can
                feature your song and stage participation.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
              <div id="field-fullName">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                >
                  Full Name <span className="text-[#EAB34B]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8E847E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      handleFieldChange('fullName', e.target.value)
                    }
                    placeholder="Enter your full name"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm border transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-[#DAB370]/25 focus:border-[#DAB370]'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div id="field-stream" className="sm:col-span-2">
                  <label
                    htmlFor="stream"
                    className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                  >
                    Class &amp; Stream <span className="text-[#EAB34B]">*</span>
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-[#8E847E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="stream"
                      value={formData.stream}
                      onChange={(e) =>
                        handleFieldChange('stream', e.target.value)
                      }
                      className={`w-full pl-10 pr-8 py-3 rounded-xl bg-[#120F10] text-sm border transition-colors focus:outline-none appearance-none cursor-pointer ${
                        formData.stream ? 'text-[#FAF6F0]' : 'text-[#6B615B]'
                      } ${
                        errors.stream
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-[#DAB370]/25 focus:border-[#DAB370]'
                      }`}
                    >
                      <option value="" disabled>
                        Select your stream
                      </option>
                      {STREAM_OPTIONS.map((opt) => (
                        <option
                          key={opt}
                          value={opt}
                          className="bg-[#120F10] text-[#FAF6F0]"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#DAB370] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.stream && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.stream}</span>
                    </p>
                  )}
                </div>

                <div id="field-section">
                  <label
                    htmlFor="section"
                    className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                  >
                    Section <span className="text-[#EAB34B]">*</span>
                  </label>
                  <input
                    id="section"
                    type="text"
                    maxLength={5}
                    value={formData.section}
                    onChange={(e) =>
                      handleFieldChange('section', e.target.value)
                    }
                    placeholder="e.g. A, B"
                    className={`w-full px-4 py-3 rounded-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm uppercase border transition-colors focus:outline-none ${
                      errors.section
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-[#DAB370]/25 focus:border-[#DAB370]'
                    }`}
                  />
                  {errors.section && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.section}</span>
                    </p>
                  )}
                </div>
              </div>

              <div id="field-whatsapp">
                <label
                  htmlFor="whatsapp"
                  className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                >
                  Personal WhatsApp Number{' '}
                  <span className="text-[#EAB34B]">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-l-xl bg-[#221B1D] border border-r-0 border-[#DAB370]/25 text-sm font-semibold text-[#DAB370] select-none">
                    <Phone className="w-3.5 h-3.5" />
                    +91
                  </span>
                  <input
                    id="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    value={formData.whatsapp}
                    onChange={(e) => handleWhatsAppChange(e.target.value)}
                    placeholder="10-digit mobile number"
                    className={`w-full px-4 py-3 rounded-r-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm border transition-colors focus:outline-none ${
                      errors.whatsapp
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-[#DAB370]/25 focus:border-[#DAB370]'
                    }`}
                  />
                </div>
                {errors.whatsapp ? (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.whatsapp}</span>
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-[#9E948E]">
                    Your 10-digit phone number acts as your instant login to
                    check status &amp; unlock your keepsake pass.
                  </p>
                )}
              </div>

              <div id="field-attendance">
                <span className="block text-sm font-medium text-[#FAF6F0] mb-2">
                  Are You Joining Us? <span className="text-[#EAB34B]">*</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {ATTENDANCE_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = formData.attendance === option.value;
                    return (
                      <label
                        key={option.value}
                        className={`relative flex flex-col p-3.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-[#DAB370]/15 border-[#DAB370]'
                            : 'bg-[#120F10] border-[#DAB370]/20 hover:border-[#DAB370]/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="attendance"
                          value={option.value}
                          checked={isSelected}
                          onChange={() =>
                            handleFieldChange('attendance', option.value)
                          }
                          className="sr-only"
                        />
                        <div className="flex items-center justify-between mb-1.5">
                          <Icon
                            className={`w-4 h-4 ${
                              isSelected ? 'text-[#EAB34B]' : 'text-[#8E847E]'
                            }`}
                          />
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'border-[#EAB34B]'
                                : 'border-[#6B615B]'
                            }`}
                          >
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-[#EAB34B]" />
                            )}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#FAF6F0]">
                          {option.label}
                        </span>
                        <span className="text-[11px] text-[#9E948E] mt-0.5 leading-snug">
                          {option.sublabel}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.attendance && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.attendance}</span>
                  </p>
                )}
              </div>

              <div id="field-favTeacher">
                <label
                  htmlFor="favTeacher"
                  className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                >
                  Favourite Teacher at DAV Khagaul{' '}
                  <span className="text-[#EAB34B]">*</span>
                </label>
                <input
                  id="favTeacher"
                  type="text"
                  value={formData.favTeacher}
                  onChange={(e) =>
                    handleFieldChange('favTeacher', e.target.value)
                  }
                  placeholder="Enter teacher's name"
                  className={`w-full px-4 py-3 rounded-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm border transition-colors focus:outline-none ${
                    errors.favTeacher
                      ? 'border-rose-500 focus:border-rose-400'
                      : 'border-[#DAB370]/25 focus:border-[#DAB370]'
                  }`}
                />
                {errors.favTeacher && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.favTeacher}</span>
                  </p>
                )}
              </div>

              <div id="field-favSong">
                <label
                  htmlFor="favSong"
                  className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                >
                  Favourite Song <span className="text-[#EAB34B]">*</span>
                </label>
                <div className="relative">
                  <Music className="w-4 h-4 text-[#8E847E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="favSong"
                    type="text"
                    value={formData.favSong}
                    onChange={(e) =>
                      handleFieldChange('favSong', e.target.value)
                    }
                    placeholder="Song name & artist for the ceremony playlist"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm border transition-colors focus:outline-none ${
                      errors.favSong
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-[#DAB370]/25 focus:border-[#DAB370]'
                    }`}
                  />
                </div>
                {errors.favSong && (
                  <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.favSong}</span>
                  </p>
                )}
              </div>

              <div
                id="field-stage"
                className="pt-2 border-t border-[#DAB370]/15 space-y-4"
              >
                <div>
                  <span className="block text-sm font-medium text-[#FAF6F0]">
                    Stage Participation{' '}
                    <span className="text-[#EAB34B]">*</span>
                  </span>
                  <p className="text-xs text-[#9E948E] mt-0.5">
                    Want to perform on stage? You can pick both Singing and
                    Speech, or choose &ldquo;No, Just Enjoying the Show&rdquo;.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={handleToggleSinging}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.singingParticipation
                        ? 'bg-[#DAB370]/15 border-[#DAB370]'
                        : 'bg-[#120F10] border-[#DAB370]/20 hover:border-[#DAB370]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Music
                        className={`w-4 h-4 ${
                          formData.singingParticipation
                            ? 'text-[#EAB34B]'
                            : 'text-[#8E847E]'
                        }`}
                      />
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          formData.singingParticipation
                            ? 'border-[#EAB34B] bg-[#EAB34B] text-[#151112]'
                            : 'border-[#6B615B]'
                        }`}
                      >
                        {formData.singingParticipation && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#FAF6F0]">
                      Singing
                    </span>
                    <span className="text-[11px] text-[#9E948E] mt-0.5 leading-snug">
                      Perform a song on stage
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.speechParticipation
                        ? 'bg-[#DAB370]/15 border-[#DAB370]'
                        : 'bg-[#120F10] border-[#DAB370]/20 hover:border-[#DAB370]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Mic
                        className={`w-4 h-4 ${
                          formData.speechParticipation
                            ? 'text-[#EAB34B]'
                            : 'text-[#8E847E]'
                        }`}
                      />
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          formData.speechParticipation
                            ? 'border-[#EAB34B] bg-[#EAB34B] text-[#151112]'
                            : 'border-[#6B615B]'
                        }`}
                      >
                        {formData.speechParticipation && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#FAF6F0]">
                      Speech
                    </span>
                    <span className="text-[11px] text-[#9E948E] mt-0.5 leading-snug">
                      Share memories on the mic
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSelectJustEnjoying}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.justEnjoying
                        ? 'bg-[#DAB370]/15 border-[#DAB370]'
                        : 'bg-[#120F10] border-[#DAB370]/20 hover:border-[#DAB370]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <PartyPopper
                        className={`w-4 h-4 ${
                          formData.justEnjoying
                            ? 'text-[#EAB34B]'
                            : 'text-[#8E847E]'
                        }`}
                      />
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          formData.justEnjoying
                            ? 'border-[#EAB34B]'
                            : 'border-[#6B615B]'
                        }`}
                      >
                        {formData.justEnjoying && (
                          <span className="w-2 h-2 rounded-full bg-[#EAB34B]" />
                        )}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#FAF6F0]">
                      No, Just Enjoying
                    </span>
                    <span className="text-[11px] text-[#9E948E] mt-0.5 leading-snug">
                      Cheering from the audience
                    </span>
                  </button>
                </div>

                {errors.stage && (
                  <p className="text-xs text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.stage}</span>
                  </p>
                )}

                {formData.singingParticipation && (
                  <div
                    id="field-songName"
                    className="rounded-xl bg-[#120F10] border border-[#DAB370]/30 p-4 animate-fade-in"
                  >
                    <label
                      htmlFor="songName"
                      className="block text-xs sm:text-sm font-semibold text-[#E6CFA6] mb-1.5"
                    >
                      Name of the Song You’ll Sing{' '}
                      <span className="text-[#EAB34B]">*</span>
                    </label>
                    <input
                      id="songName"
                      type="text"
                      value={formData.songName}
                      onChange={(e) =>
                        handleFieldChange('songName', e.target.value)
                      }
                      placeholder="e.g., Tera Yaar Hoon Main — Arijit Singh"
                      className={`w-full px-4 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-sm border transition-colors focus:outline-none ${
                        errors.songName
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-[#DAB370]/30 focus:border-[#DAB370]'
                      }`}
                    />
                    {errors.songName && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.songName}</span>
                      </p>
                    )}
                  </div>
                )}

                {formData.speechParticipation && (
                  <div
                    id="field-speechTopic"
                    className="rounded-xl bg-[#120F10] border border-[#DAB370]/30 p-4 animate-fade-in"
                  >
                    <label
                      htmlFor="speechTopic"
                      className="block text-xs sm:text-sm font-semibold text-[#E6CFA6] mb-1.5"
                    >
                      Your Speech Topic / Theme{' '}
                      <span className="text-[#EAB34B]">*</span>
                    </label>
                    <input
                      id="speechTopic"
                      type="text"
                      value={formData.speechTopic}
                      onChange={(e) =>
                        handleFieldChange('speechTopic', e.target.value)
                      }
                      placeholder="e.g., 14 Years at DAV Khagaul & Gratitude to Teachers"
                      className={`w-full px-4 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-sm border transition-colors focus:outline-none ${
                        errors.speechTopic
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-[#DAB370]/30 focus:border-[#DAB370]'
                      }`}
                    />
                    {errors.speechTopic && (
                      <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.speechTopic}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {errors.submit && (
                <div className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/50 text-xs sm:text-sm text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.submit}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Clock className="w-5 h-5 animate-spin" />
                      <span>
                        {submitStatusText || 'Confirming your spot...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>Submit &amp; Confirm My Spot</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        <EditorialFooter onNavigate={onNavigate} onOpenLogin={onOpenLogin} />
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 3: PHONE-ONLY STATUS & "UNLOCK YOUR MEMORIES" PASS PAGE ('/status')
// ============================================================================
function StudentStatusPage({
  onNavigate,
  onOpenLogin,
  submissions,
  onSyncAll,
  preloadedStudent,
  onClearPreloaded,
  onUpdateAttendance,
  onUpdateDetails
}: {
  onNavigate: (path: string) => void;
  onOpenLogin: () => void;
  submissions: any[];
  onSyncAll: (bundle: { submissions: any[]; organizers: any[] }) => void;
  preloadedStudent: any;
  onClearPreloaded: () => void;
  onUpdateAttendance: (id: string, whatsapp: string, newAtt: string) => void;
  onUpdateDetails: (updated: any) => void;
}) {
  const [whatsappInput, setWhatsappInput] = useState(
    preloadedStudent ? normalizePhone10(preloadedStudent.whatsapp) : ''
  );
  const [formError, setFormError] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [lookupResult, setLookupResult] = useState<any>(
    preloadedStudent
      ? { type: 'confirmed', record: preloadedStudent, autoRedirected: true }
      : null
  );

  useEffect(() => {
    if (preloadedStudent) {
      setWhatsappInput(normalizePhone10(preloadedStudent.whatsapp));
      setLookupResult({
        type: 'confirmed',
        record: preloadedStudent,
        autoRedirected: true
      });
    }
  }, [preloadedStudent]);

  const handleWhatsAppInput = (raw: string) => {
    let digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      digits = digits.slice(2);
    }
    setWhatsappInput(digits.slice(0, 10));
    if (formError) setFormError('');
  };

  const handleStudentStatusLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (onClearPreloaded) onClearPreloaded();

    if (!/^[6-9]\d{9}$/.test(whatsappInput)) {
      setFormError('Please enter a valid 10-digit WhatsApp mobile number.');
      return;
    }

    setIsChecking(true);

    try {
      let latestList = submissions;
      try {
        const bundle = await fetchLiveSheetBundle();
        latestList = bundle.submissions;
        if (onSyncAll) {
          onSyncAll(bundle);
        }
      } catch {
        // Fallback to cached submissions
      }

      const matchedRecord = latestList.find(
        (item) => normalizePhone10(item.whatsapp) === whatsappInput
      );

      if (!matchedRecord) {
        setLookupResult({ type: 'not_found' });
      } else {
        setLookupResult({ type: 'confirmed', record: matchedRecord });
      }
    } catch {
      setFormError('Unable to check status right now. Please try again.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="min-h-screen text-[#FAF6F0] relative overflow-x-hidden pb-16 flex flex-col justify-between">
      <div>
        <EditorialNavbar onNavigate={onNavigate} onOpenLogin={onOpenLogin} />

        <div className="relative z-10 max-w-xl mx-auto w-full px-4 sm:px-6 pt-8">
          <div className="mb-7 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-[#E6CFA6] bg-[#1A1516] hover:bg-[#241D1F] border border-[#DAB370]/25 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#DAB370]" />
              <span>Back to Invite</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/form')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#EAB34B] bg-[#1A1516] hover:bg-[#241D1F] border border-[#DAB370]/25 transition-colors cursor-pointer"
            >
              <span>New RSVP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="rounded-2xl bg-[#1A1516]/95 backdrop-blur-md border border-[#DAB370]/35 p-6 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
            <div className="text-center mb-7">
              <div className="w-12 h-12 rounded-xl bg-[#DAB370]/15 border border-[#DAB370]/35 flex items-center justify-center mx-auto mb-4">
                <Ticket className="w-6 h-6 text-[#DAB370]" />
              </div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DAB370] mb-1.5">
                DAV Khagaul • Batch of 2026–27
              </span>
              <h1 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#FAF6F0]">
                Check Your Confirmation
              </h1>
              <p className="text-xs sm:text-sm text-[#C4BCB6] mt-2">
                Enter your 10-digit WhatsApp number to check your status, update
                your attendance or song/stage details, and download your pass.
              </p>
            </div>

            <form onSubmit={handleStudentStatusLookup} className="space-y-4">
              <div>
                <label
                  htmlFor="status-whatsapp"
                  className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                >
                  10-Digit WhatsApp Number{' '}
                  <span className="text-[#EAB34B]">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-l-xl bg-[#221B1D] border border-r-0 border-[#DAB370]/25 text-sm font-semibold text-[#DAB370] select-none">
                    <Phone className="w-3.5 h-3.5" />
                    +91
                  </span>
                  <input
                    id="status-whatsapp"
                    type="tel"
                    inputMode="numeric"
                    value={whatsappInput}
                    onChange={(e) => handleWhatsAppInput(e.target.value)}
                    placeholder="Enter 10-digit WhatsApp number"
                    className="w-full px-4 py-3 rounded-r-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {formError && (
                <p className="text-xs text-rose-400 flex items-center gap-1.5 pt-0.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{formError}</span>
                </p>
              )}

              <button
                type="submit"
                disabled={isChecking}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] active:scale-[0.99] disabled:opacity-60 transition-all cursor-pointer"
              >
                {isChecking ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" />
                    <span>Checking Record...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Unlock My Memories</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {lookupResult && (
            <div className="mt-7 animate-fade-in space-y-4">
              {lookupResult.autoRedirected && (
                <div className="rounded-xl bg-[#388E7C]/20 border border-[#388E7C]/45 px-4 py-3 text-center text-xs sm:text-sm text-[#8CE0CE]">
                  You’ve already submitted the form with{' '}
                  <strong>+91 {whatsappInput}</strong> — logged you right in!
                </div>
              )}

              {lookupResult.type === 'confirmed' && (
                <UnlockMemoriesPassCard
                  student={lookupResult.record}
                  onUpdateAttendance={(id, whatsapp, newAtt) => {
                    setLookupResult((prev: any) =>
                      prev && prev.record
                        ? {
                            ...prev,
                            record: { ...prev.record, attendance: newAtt }
                          }
                        : prev
                    );
                    if (onUpdateAttendance) {
                      onUpdateAttendance(id, whatsapp, newAtt);
                    }
                  }}
                  onUpdateDetails={(updated) => {
                    setLookupResult((prev: any) =>
                      prev && prev.record
                        ? {
                            ...prev,
                            record: { ...prev.record, ...updated }
                          }
                        : prev
                    );
                    if (onUpdateDetails) {
                      onUpdateDetails(updated);
                    }
                  }}
                />
              )}

              {lookupResult.type === 'not_found' && (
                <div className="rounded-2xl bg-[#1A1516]/95 border border-rose-500/35 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-center">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center mx-auto mb-3.5">
                    <AlertCircle className="w-6 h-6 text-rose-400" />
                  </div>

                  <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF6F0] mb-2">
                    No Submission Found
                  </h2>

                  <p className="text-sm text-[#C4BCB6] max-w-md mx-auto mb-6 leading-relaxed">
                    We couldn’t find an entry registered with WhatsApp{' '}
                    <strong className="text-[#FAF6F0]">
                      +91 {whatsappInput}
                    </strong>
                    . Fill out the quick form now to confirm your spot!
                  </p>

                  <button
                    type="button"
                    onClick={() => onNavigate('/form')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] transition-all cursor-pointer"
                  >
                    <span>Confirm Your Spot Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-xl mx-auto w-full px-4">
        <EditorialFooter onNavigate={onNavigate} onOpenLogin={onOpenLogin} />
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 4: MULTI-LEVEL PERMISSION ORGANIZER DASHBOARD ('/dashboard')
// (WITH BATCH / PAGINATION SPLITTER)
// ============================================================================
function OrganizerDashboardPage({
  onNavigate,
  onOpenLogin,
  submissions,
  organizers,
  onSyncAll
}: {
  onNavigate: (path: string) => void;
  onOpenLogin: () => void;
  submissions: any[];
  organizers: any[];
  onSyncAll: (bundle: { submissions: any[]; organizers: any[] }) => void;
}) {
  const [activeSession, setActiveSession] = useState<{
    role: 'master' | 'custom';
    organizerId: string;
    name: string;
    permissions: typeof FULL_ADMIN_PERMISSIONS;
  } | null>(null);

  const [passcodeInput, setPasscodeInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isLoadingRows, setIsLoadingRows] = useState(false);

  const [activeFilter, setActiveFilter] = useState<{
    group: 'all' | 'stream' | 'attendance' | 'stage';
    value: string;
  }>({ group: 'all', value: 'All' });

  const [searchQuery, setSearchQuery] = useState('');

  // Batch / Pagination State
  const [batchSize, setBatchSize] = useState<number>(0); // 0 = All
  const [currentBatch, setCurrentBatch] = useState<number>(1);

  useEffect(() => {
    setCurrentBatch(1);
  }, [activeFilter, searchQuery, batchSize]);

  // Master Admin Organizer Manager State
  const [showOrgManager, setShowOrgManager] = useState(false);
  const [newOrgId, setNewOrgId] = useState('');
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgPerms, setNewOrgPerms] = useState({
    ...DEFAULT_CUSTOM_PERMISSIONS
  });
  const [orgManagerMsg, setOrgManagerMsg] = useState('');
  const [isSavingOrg, setIsSavingOrg] = useState(false);

  // Master Admin Edit Student Details Modal State
  const [editingStudent, setEditingStudent] = useState<any | null>(null);
  const [isSavingStudentEdit, setIsSavingStudentEdit] = useState(false);

  const loadFromGoogleSheet = async () => {
    setIsLoadingRows(true);
    try {
      const bundle = await fetchLiveSheetBundle();
      if (onSyncAll) {
        onSyncAll(bundle);
      }
      if (activeSession && activeSession.role === 'custom') {
        const updatedSelf = bundle.organizers.find(
          (o: any) => o.organizerId === activeSession.organizerId
        );
        if (!updatedSelf || !updatedSelf.active) {
          setActiveSession(null);
          setAuthError('Your Organizer ID has been deactivated.');
        } else {
          setActiveSession({
            role: 'custom',
            organizerId: updatedSelf.organizerId,
            name: updatedSelf.name,
            permissions: updatedSelf.permissions
          });
        }
      }
      return bundle;
    } catch {
      return { submissions, organizers };
    } finally {
      setIsLoadingRows(false);
    }
  };

  useEffect(() => {
    if (activeSession) {
      loadFromGoogleSheet();
    }
  }, [activeSession?.organizerId]);

  const handleOrganizerLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const entered = passcodeInput.trim();
    if (!entered) {
      setAuthError('Please enter your Organizer ID.');
      return;
    }

    if (entered === MASTER_ADMIN_ID) {
      setActiveSession({
        role: 'master',
        organizerId: MASTER_ADMIN_ID,
        name: 'Master Admin',
        permissions: FULL_ADMIN_PERMISSIONS
      });
      setAuthError('');
      return;
    }

    setIsAuthenticating(true);
    setAuthError('');
    try {
      const bundle = await fetchLiveSheetBundle();
      if (onSyncAll) onSyncAll(bundle);
      const match = bundle.organizers.find(
        (o: any) => o.organizerId === entered
      );
      if (!match) {
        setAuthError('Invalid Organizer ID. Please check with the admin.');
      } else if (!match.active) {
        setAuthError('This Organizer ID is currently deactivated.');
      } else {
        setActiveSession({
          role: 'custom',
          organizerId: match.organizerId,
          name: match.name || 'Organizer',
          permissions: match.permissions
        });
      }
    } catch {
      const cachedMatch = organizers.find((o: any) => o.organizerId === entered);
      if (cachedMatch && cachedMatch.active) {
        setActiveSession({
          role: 'custom',
          organizerId: cachedMatch.organizerId,
          name: cachedMatch.name || 'Organizer',
          permissions: cachedMatch.permissions
        });
      } else {
        setAuthError('Could not verify Organizer ID. Check connection.');
      }
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleSelectSingleFilter = (
    group: 'all' | 'stream' | 'attendance' | 'stage',
    value: string
  ) => {
    if (
      group === 'all' ||
      (activeFilter.group === group && activeFilter.value === value)
    ) {
      setActiveFilter({ group: 'all', value: 'All' });
    } else {
      setActiveFilter({ group, value });
    }
  };

  const handleCreateOrUpdateOrganizer = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = newOrgId.trim();
    if (!cleanId || cleanId === MASTER_ADMIN_ID) {
      setOrgManagerMsg('Enter a valid custom Organizer ID (not #2611A).');
      return;
    }

    setIsSavingOrg(true);
    setOrgManagerMsg('');
    try {
      await upsertOrganizerInSheet({
        organizerId: cleanId,
        name: newOrgName.trim() || 'Committee Member',
        active: true,
        permissions: newOrgPerms
      });

      const updatedOrgs = [
        ...organizers.filter((o) => o.organizerId !== cleanId),
        {
          organizerId: cleanId,
          name: newOrgName.trim() || 'Committee Member',
          active: true,
          permissions: { ...newOrgPerms }
        }
      ];
      onSyncAll({ submissions, organizers: updatedOrgs });
      setNewOrgId('');
      setNewOrgName('');
      setNewOrgPerms({ ...DEFAULT_CUSTOM_PERMISSIONS });
      setOrgManagerMsg(`Saved Organizer ID "${cleanId}"!`);
      setTimeout(() => setOrgManagerMsg(''), 3500);
    } catch {
      setOrgManagerMsg('Failed to save Organizer ID. Please retry.');
    } finally {
      setIsSavingOrg(false);
    }
  };

  const handleToggleOrganizerActive = async (org: any) => {
    const nextActive = !org.active;
    const optimistic = organizers.map((o) =>
      o.organizerId === org.organizerId ? { ...o, active: nextActive } : o
    );
    onSyncAll({ submissions, organizers: optimistic });

    await upsertOrganizerInSheet({
      organizerId: org.organizerId,
      name: org.name,
      active: nextActive,
      permissions: org.permissions
    });
  };

  const handleToggleOrganizerPermission = async (
    org: any,
    permKey: keyof typeof FULL_ADMIN_PERMISSIONS
  ) => {
    const updatedPerms = {
      ...org.permissions,
      [permKey]: !org.permissions[permKey]
    };
    const optimistic = organizers.map((o) =>
      o.organizerId === org.organizerId
        ? { ...o, permissions: updatedPerms }
        : o
    );
    onSyncAll({ submissions, organizers: optimistic });

    await upsertOrganizerInSheet({
      organizerId: org.organizerId,
      name: org.name,
      active: org.active,
      permissions: updatedPerms
    });
  };

  const handleDeleteOrganizer = async (orgId: string) => {
    const optimistic = organizers.filter((o) => o.organizerId !== orgId);
    onSyncAll({ submissions, organizers: optimistic });
    await deleteOrganizerInSheet(orgId);
  };

  const handleExportCsv = () => {
    if (!activeSession?.permissions.exportCsv) return;
    const p = activeSession.permissions;

    const headers = ['Full Name', 'Stream', 'Section'];
    if (p.viewPhones) headers.push('WhatsApp');
    if (p.viewAttendance) headers.push('Attendance');
    if (p.viewFavTeachers) headers.push('Fav Teacher');
    if (p.viewFavSongs) headers.push('Fav Song');
    if (p.viewStage) {
      headers.push(
        'Singing Participation',
        'Song Name',
        'Speech Participation',
        'Speech Topic'
      );
    }

    const escapeCsv = (val: any) =>
      `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = filteredRows.map((s) => {
      const line = [s.fullName, s.stream, s.section];
      if (p.viewPhones) line.push(`+91 ${normalizePhone10(s.whatsapp)}`);
      if (p.viewAttendance) line.push(s.attendance);
      if (p.viewFavTeachers) line.push(s.favTeacher);
      if (p.viewFavSongs) line.push(s.favSong);
      if (p.viewStage) {
        line.push(
          s.singingParticipation || 'No',
          s.songName || '-------',
          s.speechParticipation || 'No',
          s.speechTopic || '-------'
        );
      }
      return line.map(escapeCsv).join(',');
    });

    const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DAV_Khagaul_RSVP_Export_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!activeSession) {
    return (
      <div className="min-h-screen text-[#FAF6F0] relative overflow-x-hidden flex flex-col justify-between pb-16">
        <div>
          <EditorialNavbar onNavigate={onNavigate} onOpenLogin={onOpenLogin} />

          <div className="relative z-10 max-w-md mx-auto w-full px-4 sm:px-6 pt-10">
            <div className="mb-6">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium text-[#E6CFA6] bg-[#1A1516] hover:bg-[#241D1F] border border-[#DAB370]/25 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#DAB370]" />
                <span>Back to Invite</span>
              </button>
            </div>

            <div className="rounded-2xl bg-[#1A1516]/95 backdrop-blur-md border border-[#DAB370]/35 p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <div className="w-12 h-12 rounded-xl bg-[#C95D3E]/15 border border-[#C95D3E]/40 flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-[#E88366]" />
              </div>

              <div className="text-center mb-6">
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#DAB370] mb-1">
                  Class 11 Organizing Committee
                </span>
                <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FAF6F0]">
                  Organizer Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-[#C4BCB6] mt-1.5">
                  Enter your Organizer ID to view Class 12 RSVP submissions and
                  ceremony details.
                </p>
              </div>

              <form onSubmit={handleOrganizerLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="org-passcode"
                    className="block text-sm font-medium text-[#FAF6F0] mb-1.5"
                  >
                    Organizer ID
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#8E847E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="org-passcode"
                      type="password"
                      value={passcodeInput}
                      onChange={(e) => {
                        setPasscodeInput(e.target.value);
                        if (authError) setAuthError('');
                      }}
                      placeholder="Enter Organizer ID"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none transition-colors"
                    />
                  </div>
                  {authError && (
                    <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{authError}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] disabled:opacity-60 transition-all cursor-pointer"
                >
                  {isAuthenticating ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      <span>Verifying ID...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" />
                      <span>Unlock Dashboard</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto w-full px-4">
          <EditorialFooter onNavigate={onNavigate} onOpenLogin={onOpenLogin} />
        </div>
      </div>
    );
  }

  const perms = activeSession.permissions;
  const isMaster = activeSession.role === 'master';

  const totalSubmissions = submissions.length;
  const comingYesCount = submissions.filter(
    (s) => s.attendance === "Yes, I'm Coming"
  ).length;
  const cantSayCount = submissions.filter(
    (s) => s.attendance === "Can't Say Yet"
  ).length;
  const notComingCount = submissions.filter(
    (s) => s.attendance === "No, Can't Make It"
  ).length;
  const singingCount = submissions.filter((s) =>
    isYes(s.singingParticipation)
  ).length;
  const speechCount = submissions.filter((s) =>
    isYes(s.speechParticipation)
  ).length;

  const filteredRows = submissions.filter((student) => {
    if (activeFilter.group === 'stream') {
      if (student.stream !== activeFilter.value) return false;
    } else if (activeFilter.group === 'attendance' && perms.viewAttendance) {
      if (student.attendance !== activeFilter.value) return false;
    } else if (activeFilter.group === 'stage' && perms.viewStage) {
      if (
        activeFilter.value === 'Singing' &&
        !isYes(student.singingParticipation)
      ) {
        return false;
      }
      if (
        activeFilter.value === 'Speech' &&
        !isYes(student.speechParticipation)
      ) {
        return false;
      }
      if (
        activeFilter.value === 'Just Enjoying' &&
        (isYes(student.singingParticipation) ||
          isYes(student.speechParticipation))
      ) {
        return false;
      }
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;

    const searchableParts = [student.fullName, student.stream, student.section];
    if (perms.viewPhones) searchableParts.push(String(student.whatsapp));
    if (perms.viewFavSongs) searchableParts.push(String(student.favSong));
    if (perms.viewFavTeachers) searchableParts.push(String(student.favTeacher));
    if (perms.viewStage) {
      searchableParts.push(
        String(student.songName),
        String(student.speechTopic)
      );
    }

    return searchableParts.some((val) =>
      String(val || '')
        .toLowerCase()
        .includes(q)
    );
  });

  // Batch / Pagination Slice
  const totalBatches =
    batchSize > 0 ? Math.max(1, Math.ceil(filteredRows.length / batchSize)) : 1;
  const safeBatch = Math.min(currentBatch, totalBatches);
  const startIndex = batchSize > 0 ? (safeBatch - 1) * batchSize : 0;
  const endIndex =
    batchSize > 0
      ? Math.min(startIndex + batchSize, filteredRows.length)
      : filteredRows.length;
  const displayedRows =
    batchSize > 0 ? filteredRows.slice(startIndex, endIndex) : filteredRows;

  return (
    <div className="min-h-screen text-[#FAF6F0] relative overflow-x-hidden pb-16">
      <header className="sticky top-0 z-40 bg-[#120F10]/90 backdrop-blur-md border-b border-[#DAB370]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#DAB370]/15 border border-[#DAB370]/35 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#DAB370]" />
            </div>
            <div className="truncate">
              <span className="font-serif-display text-sm sm:text-base font-bold text-[#FAF6F0] block truncate">
                Class 11 RSVP Dashboard
              </span>
              <span className="text-[11px] text-[#DAB370] block truncate">
                Signed in as {activeSession.name} (
                {isMaster ? 'Master Admin' : activeSession.organizerId})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {isMaster && (
              <button
                type="button"
                onClick={() => setShowOrgManager((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  showOrgManager
                    ? 'bg-[#EAB34B] text-[#151112] border-[#EAB34B]'
                    : 'text-[#E6CFA6] bg-[#1E191A] hover:bg-[#282122] border-[#DAB370]/30'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Manage Organizers</span>
                <span className="sm:hidden">IDs</span>
              </button>
            )}

            {perms.exportCsv && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#8CE0CE] bg-[#388E7C]/15 hover:bg-[#388E7C]/25 border border-[#388E7C]/35 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
            )}

            <button
              type="button"
              onClick={loadFromGoogleSheet}
              disabled={isLoadingRows}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#E6CFA6] bg-[#1E191A] hover:bg-[#282122] border border-[#DAB370]/25 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#DAB370] ${
                  isLoadingRows ? 'animate-spin' : ''
                }`}
              />
              <span className="hidden sm:inline">
                {isLoadingRows ? 'Syncing...' : 'Refresh'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#E6CFA6] bg-[#1E191A] hover:bg-[#282122] border border-[#DAB370]/25 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#DAB370]" />
              <span className="hidden md:inline">Public Invite</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSession(null);
                setPasscodeInput('');
                setShowOrgManager(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* MASTER ADMIN ORGANIZER ACCESS MANAGER PANEL */}
        {isMaster && showOrgManager && (
          <section className="rounded-2xl bg-[#1A1516]/95 backdrop-blur-md border border-[#DAB370]/45 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#DAB370]/20">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#DAB370]">
                  Master Admin (#2611A) Control
                </span>
                <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF6F0]">
                  Organizer IDs &amp; Section Permissions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowOrgManager(false)}
                className="text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#FAF6F0] cursor-pointer"
              >
                Close Panel
              </button>
            </div>

            <form
              onSubmit={handleCreateOrUpdateOrganizer}
              className="rounded-xl bg-[#120F10] border border-[#DAB370]/25 p-5 mb-6 space-y-4"
            >
              <h3 className="text-sm font-bold text-[#E6CFA6]">
                Create New Organizer Access ID
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#C4BCB6] mb-1">
                    Custom Organizer ID *
                  </label>
                  <input
                    type="text"
                    value={newOrgId}
                    onChange={(e) => setNewOrgId(e.target.value)}
                    placeholder="e.g., STAGE26 or MUSIC11"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#C4BCB6] mb-1">
                    Committee Member / Team Label
                  </label>
                  <input
                    type="text"
                    value={newOrgName}
                    onChange={(e) => setNewOrgName(e.target.value)}
                    placeholder="e.g., Stage Team / DJ Desk"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A1516] text-[#FAF6F0] placeholder-[#6B615B] text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs text-[#C4BCB6] mb-2">
                  Allowed Dashboard Sections:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                  {(
                    [
                      ['viewAttendance', 'Attendance'],
                      ['viewStage', 'Stage Acts'],
                      ['viewFavSongs', 'Fav Songs'],
                      ['viewFavTeachers', 'Fav Teachers'],
                      ['viewPhones', 'Phone Nos.'],
                      ['exportCsv', 'Export CSV']
                    ] as const
                  ).map(([key, label]) => {
                    const checked = newOrgPerms[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          setNewOrgPerms((prev) => ({
                            ...prev,
                            [key]: !prev[key]
                          }))
                        }
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          checked
                            ? 'bg-[#DAB370]/20 text-[#E6CFA6] border-[#DAB370]'
                            : 'bg-[#1A1516] text-[#8E847E] border-white/10'
                        }`}
                      >
                        {checked ? '✓ ' : '+ '}
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {orgManagerMsg ? (
                  <span className="text-xs font-semibold text-[#8CE0CE]">
                    {orgManagerMsg}
                  </span>
                ) : (
                  <span className="text-xs text-[#9E948E]">
                    Changes sync directly to the Organizers tab in Google
                    Sheets.
                  </span>
                )}

                <button
                  type="submit"
                  disabled={isSavingOrg}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] disabled:opacity-60 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isSavingOrg ? 'Saving...' : 'Save Organizer ID'}</span>
                </button>
              </div>
            </form>

            {organizers.length === 0 ? (
              <p className="text-xs text-[#9E948E] text-center py-4">
                No custom Organizer IDs created yet. Only Master Admin (#2611A)
                currently has access.
              </p>
            ) : (
              <div className="space-y-3">
                {organizers.map((org: any) => (
                  <div
                    key={org.organizerId}
                    className="rounded-xl bg-[#120F10] border border-[#DAB370]/20 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#DAB370]">
                          {org.organizerId}
                        </span>
                        <span className="text-sm font-semibold text-[#FAF6F0]">
                          — {org.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                            org.active
                              ? 'bg-[#388E7C]/20 text-[#8CE0CE] border border-[#388E7C]/40'
                              : 'bg-rose-500/15 text-rose-300 border border-rose-500/35'
                          }`}
                        >
                          {org.active ? 'Active' : 'Disabled'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          ['viewAttendance', 'Attendance'],
                          ['viewStage', 'Stage'],
                          ['viewFavSongs', 'Songs'],
                          ['viewFavTeachers', 'Teachers'],
                          ['viewPhones', 'Phones'],
                          ['exportCsv', 'CSV']
                        ] as const
                      ).map(([key, label]) => {
                        const enabled = org.permissions?.[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() =>
                              handleToggleOrganizerPermission(org, key)
                            }
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                              enabled
                                ? 'bg-[#DAB370]/20 text-[#E6CFA6] border-[#DAB370]/55'
                                : 'bg-white/[0.02] text-[#8E847E] border-white/10'
                            }`}
                          >
                            {enabled ? '✓ ' : ''}
                            {label}
                          </button>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => handleToggleOrganizerActive(org)}
                        title={org.active ? 'Deactivate ID' : 'Activate ID'}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/[0.06] hover:bg-white/15 text-[#FAF6F0] border border-white/15 cursor-pointer ml-1"
                      >
                        {org.active ? (
                          <>
                            <UserX className="w-3 h-3 text-[#EAB34B]" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-3 h-3 text-[#8CE0CE]" />
                            <span>Enable</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteOrganizer(org.organizerId)}
                        title="Delete Organizer ID"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-rose-500/10 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TOP SUMMARY STATS CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
          <div className="rounded-xl bg-[#1A1516]/95 border border-[#DAB370]/25 p-4">
            <span className="text-xs text-[#A89F9A] font-medium">
              Total Confirmed
            </span>
            <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FAF6F0] mt-1">
              {totalSubmissions}
            </p>
          </div>

          {perms.viewAttendance && (
            <>
              <div className="rounded-xl bg-[#1A1516]/95 border border-[#388E7C]/35 p-4">
                <span className="text-xs text-[#8CE0CE] font-medium">
                  Coming (Yes)
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#8CE0CE] mt-1">
                  {comingYesCount}
                </p>
              </div>

              <div className="rounded-xl bg-[#1A1516]/95 border border-[#EAB34B]/35 p-4">
                <span className="text-xs text-[#EAB34B] font-medium">
                  Can&apos;t Say Yet
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#EAB34B] mt-1">
                  {cantSayCount}
                </p>
              </div>

              <div className="rounded-xl bg-[#1A1516]/95 border border-rose-400/35 p-4">
                <span className="text-xs text-rose-300 font-medium">
                  Not Coming
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-rose-300 mt-1">
                  {notComingCount}
                </p>
              </div>
            </>
          )}

          {perms.viewStage && (
            <>
              <div className="rounded-xl bg-[#1A1516]/95 border border-[#DAB370]/35 p-4">
                <span className="text-xs text-[#E6CFA6] font-medium">
                  Stage Singing
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#DAB370] mt-1">
                  {singingCount}
                </p>
              </div>

              <div className="rounded-xl bg-[#1A1516]/95 border border-[#C95D3E]/40 p-4">
                <span className="text-xs text-[#E88366] font-medium">
                  Stage Speech
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#E88366] mt-1">
                  {speechCount}
                </p>
              </div>
            </>
          )}
        </div>

        {/* FILTER PILLS, BATCH SPLITTER & SEARCH BAR */}
        <div className="rounded-2xl bg-[#1A1516]/95 border border-[#DAB370]/25 p-5 sm:p-7 shadow-[0_20px_55px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#A89F9A]">
                <span>
                  Showing{' '}
                  <strong className="text-[#FAF6F0]">
                    {filteredRows.length === 0
                      ? '0'
                      : batchSize > 0
                      ? `${startIndex + 1}–${endIndex}`
                      : filteredRows.length}
                  </strong>{' '}
                  of{' '}
                  <strong className="text-[#FAF6F0]">
                    {filteredRows.length}
                  </strong>{' '}
                  {activeFilter.group !== 'all' ? 'filtered ' : ''}seniors
                </span>

                {activeFilter.group !== 'all' && (
                  <span className="px-2.5 py-0.5 rounded-md bg-[#DAB370]/15 text-[#DAB370] border border-[#DAB370]/35 font-semibold">
                    Filter: {activeFilter.value}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {/* Batch Size Selector */}
                <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#120F10] border border-[#DAB370]/25 text-xs">
                  <span className="text-[#A89F9A] whitespace-nowrap">
                    Batch:
                  </span>
                  <select
                    value={batchSize}
                    onChange={(e) => setBatchSize(Number(e.target.value))}
                    className="bg-transparent text-[#E6CFA6] font-semibold focus:outline-none cursor-pointer"
                  >
                    <option value={0} className="bg-[#120F10] text-[#FAF6F0]">
                      All
                    </option>
                    <option value={10} className="bg-[#120F10] text-[#FAF6F0]">
                      10 / batch
                    </option>
                    <option value={20} className="bg-[#120F10] text-[#FAF6F0]">
                      20 / batch
                    </option>
                    <option value={30} className="bg-[#120F10] text-[#FAF6F0]">
                      30 / batch
                    </option>
                    <option value={50} className="bg-[#120F10] text-[#FAF6F0]">
                      50 / batch
                    </option>
                  </select>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#8E847E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search visible details..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#120F10] text-[#FAF6F0] placeholder-[#6B615B] text-xs sm:text-sm border border-[#DAB370]/25 focus:border-[#DAB370] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Single-Active Filter Strip */}
            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-[#120F10] border border-[#DAB370]/20">
              <button
                type="button"
                onClick={() => handleSelectSingleFilter('all', 'All')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter.group === 'all'
                    ? 'bg-[#EAB34B] text-[#151112]'
                    : 'text-[#C4BCB6] hover:text-[#FAF6F0]'
                }`}
              >
                All
              </button>

              <span className="text-white/15 px-1">|</span>

              {STREAM_OPTIONS.map((streamOpt) => {
                const isActive =
                  activeFilter.group === 'stream' &&
                  activeFilter.value === streamOpt;
                return (
                  <button
                    key={streamOpt}
                    type="button"
                    onClick={() =>
                      handleSelectSingleFilter('stream', streamOpt)
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#EAB34B] text-[#151112]'
                        : 'text-[#C4BCB6] hover:text-[#FAF6F0]'
                    }`}
                  >
                    {streamOpt}
                  </button>
                );
              })}

              {perms.viewAttendance && (
                <>
                  <span className="text-white/15 px-1">|</span>
                  {[
                    { value: "Yes, I'm Coming", label: 'Coming' },
                    { value: "Can't Say Yet", label: "Can't Say" },
                    { value: "No, Can't Make It", label: 'Not Coming' }
                  ].map((attOpt) => {
                    const isActive =
                      activeFilter.group === 'attendance' &&
                      activeFilter.value === attOpt.value;
                    return (
                      <button
                        key={attOpt.value}
                        type="button"
                        onClick={() =>
                          handleSelectSingleFilter('attendance', attOpt.value)
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#388E7C] text-[#FAF6F0]'
                            : 'text-[#8CE0CE]/80 hover:text-[#8CE0CE]'
                        }`}
                      >
                        {attOpt.label}
                      </button>
                    );
                  })}
                </>
              )}

              {perms.viewStage && (
                <>
                  <span className="text-white/15 px-1">|</span>
                  {['Singing', 'Speech', 'Just Enjoying'].map((stageOpt) => {
                    const isActive =
                      activeFilter.group === 'stage' &&
                      activeFilter.value === stageOpt;
                    return (
                      <button
                        key={stageOpt}
                        type="button"
                        onClick={() =>
                          handleSelectSingleFilter('stage', stageOpt)
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#C95D3E] text-[#FAF6F0]'
                            : 'text-[#E88366]/85 hover:text-[#E88366]'
                        }`}
                      >
                        {stageOpt}
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          </div>

          {isLoadingRows && submissions.length === 0 ? (
            <div className="text-center py-12 text-[#C4BCB6] text-sm flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 animate-spin text-[#DAB370]" />
              <span>Loading submissions from Google Sheet...</span>
            </div>
          ) : displayedRows.length === 0 ? (
            <div className="text-center py-12 text-[#9E948E] text-sm">
              {submissions.length === 0
                ? 'No student submissions recorded yet.'
                : 'No student submissions match the selected filter or search query.'}
            </div>
          ) : (
            <div className="space-y-3.5">
              {displayedRows.map((student, idx) => {
                const singing = isYes(student.singingParticipation);
                const speech = isYes(student.speechParticipation);

                return (
                  <div
                    key={student.id}
                    className="rounded-xl border bg-[#120F10]/90 border-[#DAB370]/22 hover:border-[#DAB370]/50 p-4 sm:p-5 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start lg:items-center">
                      <div className="lg:col-span-5 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono text-[#A89F9A] bg-white/[0.04] border border-white/10 px-1.5 py-0.5 rounded">
                            #{startIndex + idx + 1}
                          </span>
                          <h3 className="font-serif-display text-lg font-bold text-[#FAF6F0]">
                            {student.fullName}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#388E7C]/20 text-[#8CE0CE] border border-[#388E7C]/40">
                            Confirmed
                          </span>
                          {isMaster && (
                            <button
                              type="button"
                              onClick={() =>
                                setEditingStudent({
                                  ...student,
                                  singingParticipation: isYes(
                                    student.singingParticipation
                                  ),
                                  songName:
                                    student.songName === '-------'
                                      ? ''
                                      : student.songName || '',
                                  speechParticipation: isYes(
                                    student.speechParticipation
                                  ),
                                  speechTopic:
                                    student.speechTopic === '-------'
                                      ? ''
                                      : student.speechTopic || ''
                                })
                              }
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#DAB370]/15 hover:bg-[#DAB370]/30 text-[#E6CFA6] border border-[#DAB370]/35 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[#E6CFA6] font-medium">
                          {student.stream} • Sec {student.section}
                        </p>
                        {(perms.viewPhones || perms.viewAttendance) && (
                          <p className="text-xs text-[#A89F9A] flex flex-wrap items-center gap-1.5">
                            {perms.viewPhones && (
                              <a
                                href={`https://wa.me/91${normalizePhone10(
                                  student.whatsapp
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#8CE0CE] hover:text-[#FAF6F0] bg-[#388E7C]/15 hover:bg-[#388E7C]/30 border border-[#388E7C]/35 px-2 py-0.5 rounded-md transition-colors"
                                title="Open WhatsApp chat"
                              >
                                <MessageCircle className="w-3 h-3" />
                                <span>
                                  +91 {normalizePhone10(student.whatsapp)}
                                </span>
                              </a>
                            )}
                            {perms.viewPhones && perms.viewAttendance && (
                              <span className="text-white/20">•</span>
                            )}
                            {perms.viewAttendance && (
                              <span className="text-[#E7DFD5]">
                                {student.attendance}
                              </span>
                            )}
                          </p>
                        )}
                      </div>

                      <div className="lg:col-span-4 space-y-1.5">
                        {perms.viewFavSongs && (
                          <p className="text-xs text-[#E7DFD5] flex items-center gap-1.5">
                            <Music className="w-3.5 h-3.5 text-[#DAB370] shrink-0" />
                            <span className="truncate">{student.favSong}</span>
                          </p>
                        )}
                        {perms.viewFavTeachers && (
                          <p className="text-xs text-[#A89F9A] flex items-center gap-1.5">
                            <GraduationCap className="w-3.5 h-3.5 text-[#DAB370] shrink-0" />
                            <span className="truncate">
                              Fav Teacher: {student.favTeacher}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-1.5">
                        {perms.viewStage ? (
                          singing || speech ? (
                            <>
                              {singing && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#DAB370]/15 text-[#E6CFA6] border border-[#DAB370]/35 max-w-full">
                                  <Music className="w-3.5 h-3.5 text-[#DAB370] shrink-0" />
                                  <span className="truncate">
                                    Singing: {student.songName}
                                  </span>
                                </span>
                              )}
                              {speech && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#C95D3E]/15 text-[#E88366] border border-[#C95D3E]/40 max-w-full">
                                  <Mic className="w-3.5 h-3.5 text-[#E88366] shrink-0" />
                                  <span className="truncate">
                                    Speech: {student.speechTopic}
                                  </span>
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.03] text-[#9E948E] border border-white/10">
                              <PartyPopper className="w-3.5 h-3.5 text-[#9E948E]" />
                              <span>Just Enjoying</span>
                            </span>
                          )
                        ) : (
                          <span className="text-[11px] text-[#8E847E] italic">
                            Stage details restricted
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Batch Pagination Footer */}
          {batchSize > 0 && filteredRows.length > batchSize && (
            <div className="mt-6 pt-5 border-t border-[#DAB370]/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#A89F9A]">
                Batch{' '}
                <strong className="text-[#FAF6F0]">{safeBatch}</strong> of{' '}
                <strong className="text-[#FAF6F0]">{totalBatches}</strong>
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safeBatch <= 1}
                  onClick={() => setCurrentBatch((b) => Math.max(1, b - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#120F10] border border-[#DAB370]/25 text-[#E6CFA6] hover:border-[#DAB370]/60 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  disabled={safeBatch >= totalBatches}
                  onClick={() =>
                    setCurrentBatch((b) => Math.min(totalBatches, b + 1))
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#120F10] border border-[#DAB370]/25 text-[#E6CFA6] hover:border-[#DAB370]/60 disabled:opacity-40 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Master Admin Edit Student Details Modal */}
      {editingStudent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setEditingStudent(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#1A1516] border border-[#DAB370]/40 p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif-display text-lg font-bold text-[#FAF6F0]">
                Edit Details — {editingStudent.fullName}
              </h3>
              <button
                type="button"
                onClick={() => setEditingStudent(null)}
                className="text-[#A89F9A] hover:text-[#FAF6F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-[#C4BCB6] mb-1">Attendance</label>
                <select
                  value={editingStudent.attendance}
                  onChange={(e) =>
                    setEditingStudent((prev: any) => ({
                      ...prev,
                      attendance: e.target.value
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#120F10] text-[#FAF6F0] border border-[#DAB370]/25"
                >
                  {ATTENDANCE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#C4BCB6] mb-1">
                  Favourite Song
                </label>
                <input
                  type="text"
                  value={editingStudent.favSong}
                  onChange={(e) =>
                    setEditingStudent((prev: any) => ({
                      ...prev,
                      favSong: e.target.value
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#120F10] text-[#FAF6F0] border border-[#DAB370]/25"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="inline-flex items-center gap-1.5 text-[#FAF6F0] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingStudent.singingParticipation)}
                    onChange={(e) =>
                      setEditingStudent((prev: any) => ({
                        ...prev,
                        singingParticipation: e.target.checked
                      }))
                    }
                  />
                  <span>Singing</span>
                </label>
                <label className="inline-flex items-center gap-1.5 text-[#FAF6F0] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingStudent.speechParticipation)}
                    onChange={(e) =>
                      setEditingStudent((prev: any) => ({
                        ...prev,
                        speechParticipation: e.target.checked
                      }))
                    }
                  />
                  <span>Speech</span>
                </label>
              </div>

              {editingStudent.singingParticipation && (
                <div>
                  <label className="block text-[#C4BCB6] mb-1">Song Name</label>
                  <input
                    type="text"
                    value={editingStudent.songName}
                    onChange={(e) =>
                      setEditingStudent((prev: any) => ({
                        ...prev,
                        songName: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#120F10] text-[#FAF6F0] border border-[#DAB370]/25"
                  />
                </div>
              )}

              {editingStudent.speechParticipation && (
                <div>
                  <label className="block text-[#C4BCB6] mb-1">
                    Speech Topic
                  </label>
                  <input
                    type="text"
                    value={editingStudent.speechTopic}
                    onChange={(e) =>
                      setEditingStudent((prev: any) => ({
                        ...prev,
                        speechTopic: e.target.value
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#120F10] text-[#FAF6F0] border border-[#DAB370]/25"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingStudent(null)}
                className="px-4 py-2 rounded-lg text-xs text-[#C4BCB6] bg-white/5 hover:bg-white/10 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSavingStudentEdit}
                onClick={async () => {
                  setIsSavingStudentEdit(true);
                  const isNotComing =
                    editingStudent.attendance === "No, Can't Make It";
                  const payload = {
                    id: editingStudent.id,
                    whatsapp: normalizePhone10(editingStudent.whatsapp),
                    attendance: editingStudent.attendance,
                    favSong: editingStudent.favSong,
                    singingParticipation:
                      !isNotComing && editingStudent.singingParticipation
                        ? 'Yes'
                        : 'No',
                    songName:
                      !isNotComing && editingStudent.singingParticipation
                        ? editingStudent.songName || '-------'
                        : '-------',
                    speechParticipation:
                      !isNotComing && editingStudent.speechParticipation
                        ? 'Yes'
                        : 'No',
                    speechTopic:
                      !isNotComing && editingStudent.speechParticipation
                        ? editingStudent.speechTopic || '-------'
                        : '-------'
                  };
                  await updateStudentDetailsInSheet(payload);
                  onSyncAll({
                    submissions: submissions.map((s) =>
                      s.id === payload.id ? { ...s, ...payload } : s
                    ),
                    organizers
                  });
                  setIsSavingStudentEdit(false);
                  setEditingStudent(null);
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold text-[#151112] bg-[#EAB34B] hover:bg-[#F2C162] cursor-pointer disabled:opacity-60"
              >
                {isSavingStudentEdit ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MAIN APP COMPONENT (Client-Side Routing: '/', '/form', '/status', '/dashboard')
// ============================================================================
export default function App() {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [organizers, setOrganizers] = useState<any[]>([]);
  const [preloadedStatusStudent, setPreloadedStatusStudent] =
    useState<any>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const resolveRoute = (pathname: string) => {
    if (pathname === '/form') return '/form';
    if (pathname === '/status') return '/status';
    if (pathname === '/dashboard') return '/dashboard';
    return '/';
  };

  const [route, setRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      return resolveRoute(window.location.pathname);
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (targetPath: string) => {
    const normalized = resolveRoute(targetPath);
    if (normalized !== '/status') {
      setPreloadedStatusStudent(null);
    }
    if (normalized === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    try {
      window.history.pushState({}, '', normalized);
    } catch {
      // Safe fallback in sandboxed iframe environments
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSyncAll = (bundle: {
    submissions: any[];
    organizers: any[];
  }) => {
    setSubmissions(bundle.submissions);
    setOrganizers(bundle.organizers);
  };

  const handleAddSubmission = (newRecord: any) => {
    setSubmissions((prev) => [newRecord, ...prev]);
  };

  const handleUpdateAttendanceLocally = (
    id: string,
    whatsapp: string,
    newAttendance: string
  ) => {
    const phone10 = normalizePhone10(whatsapp);
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === id || normalizePhone10(item.whatsapp) === phone10
          ? { ...item, attendance: newAttendance }
          : item
      )
    );
  };

  const handleUpdateDetailsLocally = (updated: {
    id: string;
    whatsapp: string;
    attendance: string;
    favSong: string;
    singingParticipation: string;
    songName: string;
    speechParticipation: string;
    speechTopic: string;
  }) => {
    const phone10 = normalizePhone10(updated.whatsapp);
    setSubmissions((prev) =>
      prev.map((item) =>
        item.id === updated.id || normalizePhone10(item.whatsapp) === phone10
          ? { ...item, ...updated }
          : item
      )
    );
  };

  const handleAutoLoginToStatus = (existingStudent: any) => {
    setPreloadedStatusStudent(existingStudent);
    try {
      window.history.pushState({}, '', '/status');
    } catch {
      // Safe fallback
    }
    setRoute('/status');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

        body {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #120F10;
          background-image:
            radial-gradient(circle at 18% 12%, rgba(201, 93, 62, 0.12), transparent 44%),
            radial-gradient(circle at 82% 85%, rgba(218, 179, 112, 0.08), transparent 46%),
            ${EDITORIAL_MOTIF_BG};
          background-attachment: fixed;
          background-size: auto, auto, 120px 120px;
          color: #FAF6F0;
          margin: 0;
          padding: 0;
          -webkit-font-smoothing: antialiased;
        }

        .font-serif-display {
          font-family: 'Playfair Display', Georgia, serif;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.55s ease-out forwards;
        }
      `}</style>

      {route === '/form' ? (
        <ConfirmationFormPage
          onNavigate={navigateTo}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          submissions={submissions}
          onAddSubmission={handleAddSubmission}
          onSyncAll={handleSyncAll}
          onAutoLoginToStatus={handleAutoLoginToStatus}
          onUpdateAttendance={handleUpdateAttendanceLocally}
          onUpdateDetails={handleUpdateDetailsLocally}
        />
      ) : route === '/status' ? (
        <StudentStatusPage
          onNavigate={navigateTo}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          submissions={submissions}
          onSyncAll={handleSyncAll}
          preloadedStudent={preloadedStatusStudent}
          onClearPreloaded={() => setPreloadedStatusStudent(null)}
          onUpdateAttendance={handleUpdateAttendanceLocally}
          onUpdateDetails={handleUpdateDetailsLocally}
        />
      ) : route === '/dashboard' ? (
        <OrganizerDashboardPage
          onNavigate={navigateTo}
          onOpenLogin={() => setIsLoginModalOpen(true)}
          submissions={submissions}
          organizers={organizers}
          onSyncAll={handleSyncAll}
        />
      ) : (
        <HomePage
          onNavigate={navigateTo}
          onOpenLogin={() => setIsLoginModalOpen(true)}
        />
      )}

      <LoginChoiceModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onNavigate={navigateTo}
      />
    </>
  );
}
