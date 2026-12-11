import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Calendar,
  MapPin,
  ChevronDown,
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
  Heart,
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
  X
} from 'lucide-react';

// ============================================================================
// EDITORIAL CEREMONIAL PALETTE & REFINED GEOMETRIC PATTERN
// ============================================================================
// Deep Obsidian Plum:    #141115
// Elevated Espresso:     #1E191E
// Warm Ivory Paper:      #FAF7F2
// Brushed Antique Gold:  #D4A359
// Terracotta Flame:      #C85A3B
// Deep Sage Emerald:     #2E6F65

const FIXED_INDIAN_PATTERN_SVG = `url("data:image/svg+xml,%3Csvg width='240' height='180' viewBox='0 0 240 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cg opacity='0.065'%3E%3Crect x='0' y='0' width='60' height='60' fill='%232E6F65'/%3E%3Cpath d='M0 0 A60 60 0 0 1 60 60 L0 60 Z' fill='%23C85A3B'/%3E%3Cpath d='M0 22 A38 38 0 0 1 38 60 L0 60 Z' fill='%23D4A359'/%3E%3Crect x='60' y='0' width='60' height='60' fill='%23C85A3B'/%3E%3Cpolygon points='120,0 120,60 60,60' fill='%232E6F65'/%3E%3Cpolygon points='75,15 105,15 90,30' fill='%236B2D4B'/%3E%3Cpolygon points='75,45 105,45 90,30' fill='%23D4A359'/%3E%3Crect x='120' y='0' width='60' height='60' fill='%236B2D4B'/%3E%3Cpath d='M150 6 Q154 26 174 30 Q154 34 150 54 Q146 34 126 30 Q146 26 150 6 Z' fill='%23C85A3B'/%3E%3Crect x='180' y='0' width='60' height='60' fill='%232E6F65'/%3E%3Ccircle cx='210' cy='30' r='22' fill='%23D4A359'/%3E%3Cpath d='M210 30 L194 14 A22 22 0 0 1 226 14 Z' fill='%23C85A3B'/%3E%3Cpath d='M210 30 L194 46 A22 22 0 0 0 226 46 Z' fill='%23C85A3B'/%3E%3Crect x='0' y='60' width='60' height='60' fill='%23D4A359'/%3E%3Cpath d='M0 60 L26 60 A26 26 0 0 1 0 86 Z' fill='%23C85A3B'/%3E%3Cpath d='M60 120 L34 120 A26 26 0 0 1 60 94 Z' fill='%23C85A3B'/%3E%3Crect x='60' y='60' width='60' height='60' fill='%232E6F65'/%3E%3Ccircle cx='75' cy='75' r='14' fill='%236B2D4B'/%3E%3Ccircle cx='105' cy='75' r='14' fill='%236B2D4B'/%3E%3Ccircle cx='75' cy='105' r='14' fill='%236B2D4B'/%3E%3Ccircle cx='105' cy='105' r='14' fill='%236B2D4B'/%3E%3Crect x='120' y='60' width='60' height='60' fill='%23D4A359'/%3E%3Cpolygon points='180,60 180,120 120,120' fill='%232E6F65'/%3E%3Ccircle cx='150' cy='90' r='16' fill='none' stroke='%23C85A3B' stroke-width='6'/%3E%3Crect x='180' y='60' width='60' height='60' fill='%23C85A3B'/%3E%3Crect x='180' y='60' width='20' height='20' fill='%23D4A359'/%3E%3Crect x='220' y='60' width='20' height='20' fill='%23D4A359'/%3E%3Crect x='200' y='80' width='20' height='20' fill='%23D4A359'/%3E%3Crect x='180' y='100' width='20' height='20' fill='%23D4A359'/%3E%3Crect x='220' y='100' width='20' height='20' fill='%23D4A359'/%3E%3Crect x='0' y='120' width='60' height='60' fill='%232E6F65'/%3E%3Cpath d='M0 120 Q45 120 60 180 Q15 180 0 120 Z' fill='%23C85A3B'/%3E%3Crect x='60' y='120' width='60' height='60' fill='%23C85A3B'/%3E%3Cpath d='M120 120 Q75 120 60 180 Q105 180 120 120 Z' fill='%236B2D4B'/%3E%3Crect x='120' y='120' width='60' height='60' fill='%23D4A359'/%3E%3Ccircle cx='140' cy='140' r='10' fill='%23C85A3B'/%3E%3Cpolygon points='180,132 180,180 132,180' fill='%236B2D4B'/%3E%3Crect x='180' y='120' width='60' height='60' fill='%236B2D4B'/%3E%3Cpolygon points='180,120 240,120 210,145' fill='%23C85A3B'/%3E%3Cpolygon points='180,180 240,180 210,155' fill='%23C85A3B'/%3E%3C/g%3E%3C/svg%3E")`;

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

// ============================================================================
// GOOGLE SHEETS APPS SCRIPT API HELPERS
// ============================================================================

async function fetchLiveSheetBundle() {
  const response = await fetch(
    `${GOOGLE_SHEET_WEB_APP_URL}?action=all&t=${Date.now()}`,
    {
      method: 'GET'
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

  // Editorial Warm Charcoal & Deep Burgundy Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 680);
  bgGrad.addColorStop(0, '#1A161B');
  bgGrad.addColorStop(0.55, '#271D26');
  bgGrad.addColorStop(1, '#361D2A');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 680);

  // Outer Brushed Gold (#D4A359) Border
  ctx.strokeStyle = '#D4A359';
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, 1024, 624);

  // Inner Subtle Hairline Frame
  ctx.strokeStyle = 'rgba(212, 163, 89, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 42, 996, 596);

  // Top Overline
  ctx.fillStyle = '#D4A359';
  ctx.font = '600 18px sans-serif';
  ctx.fillText('DAV PUBLIC SCHOOL, KHAGAUL  •  BATCH OF 2026–27', 76, 98);

  // Confirmed Pill Badge on Top Right (Sage Emerald #2E6F65)
  ctx.fillStyle = 'rgba(46, 111, 101, 0.25)';
  ctx.fillRect(820, 68, 184, 42);
  ctx.strokeStyle = '#4B9B8E';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(820, 68, 184, 42);
  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('✓ CONFIRMED', 845, 95);

  // Main Title
  ctx.fillStyle = '#FAF7F2';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('Unlock Your Memories', 76, 162);

  ctx.fillStyle = '#D6CBBF';
  ctx.font = '21px sans-serif';
  ctx.fillText('Class 12 Farewell & Blessing Ceremony Keepsake', 76, 198);

  // Dashed Divider
  ctx.save();
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(212, 163, 89, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(76, 228);
  ctx.lineTo(1004, 228);
  ctx.stroke();
  ctx.restore();

  // Senior Name
  ctx.fillStyle = '#A89E93';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('SENIOR NAME', 76, 272);

  ctx.fillStyle = '#E6BE7A';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(String(student.fullName || '').toUpperCase(), 76, 320);

  // Class & Stream
  ctx.fillStyle = '#A89E93';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('CLASS & STREAM', 76, 372);

  ctx.fillStyle = '#FAF7F2';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(`${student.stream} — Sec ${student.section}`, 76, 404);

  // Attendance
  ctx.fillStyle = '#A89E93';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('RSVP STATUS', 580, 372);

  ctx.fillStyle = '#86EFAC';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(String(student.attendance || 'Confirmed'), 580, 404);

  // Playlist Track
  ctx.fillStyle = '#A89E93';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('YOUR PLAYLIST TRACK', 76, 456);

  ctx.fillStyle = '#F3DFC1';
  ctx.font = '20px sans-serif';
  const songText = String(student.favSong || '');
  ctx.fillText(
    songText.length > 56 ? songText.slice(0, 53) + '...' : songText,
    76,
    486
  );

  // Stage Spotlight
  ctx.fillStyle = '#A89E93';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('STAGE PARTICIPATION', 76, 534);

  ctx.fillStyle = '#FAF7F2';
  ctx.font = '20px sans-serif';
  const stageText = formatStageSummary(student);
  ctx.fillText(
    stageText.length > 62 ? stageText.slice(0, 59) + '...' : stageText,
    76,
    562
  );

  // Bottom Fun Note
  ctx.fillStyle = 'rgba(212, 163, 89, 0.12)';
  ctx.fillRect(76, 586, 928, 44);
  ctx.fillStyle = '#EDE4D8';
  ctx.font = '16px sans-serif';
  ctx.fillText(
    'No stress! Bringing this pass is not required — just a fun keepsake while we wait for you.',
    96,
    614
  );

  // Trigger Download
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
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// UNIFIED LOGIN MODAL (Login as Participant vs Login as Organizer / Team Member)
// ============================================================================
function UnifiedLoginModal({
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#1D181E] border border-[#D4A359]/35 shadow-[0_28px_80px_rgba(0,0,0,0.85)] p-6 sm:p-8 relative text-[#FAF7F2]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-[#D6CBBF] hover:text-[#FAF7F2] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4A359]/10 border border-[#D4A359]/25 text-[#D4A359] text-[11px] font-semibold uppercase tracking-widest mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DAV Khagaul • Batch 2026–27</span>
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
            Welcome Back
          </h2>
          <p className="text-xs sm:text-sm text-[#A89E93] mt-1">
            Select how you want to log in to the Farewell Portal
          </p>
        </div>

        <div className="space-y-3.5">
          {/* Login as Participant (Class 12 Senior) */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('/status');
            }}
            className="w-full text-left p-4 rounded-2xl bg-[#262027] hover:bg-[#2E2730] border border-white/10 hover:border-[#D4A359]/50 transition-all group flex items-center justify-between gap-3 shadow-md cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#D4A359] text-[#171316] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-base text-[#FAF7F2] group-hover:text-[#E6BE7A] transition-colors">
                  Login as Participant
                </span>
                <span className="block text-xs text-[#A89E93] mt-0.5">
                  Class 12 Seniors — Check status, update RSVP &amp; download pass
                </span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#D4A359] group-hover:translate-x-1 transition-transform shrink-0" />
          </button>

          {/* Login as Organizer / Team Member (Class 11) */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('/dashboard');
            }}
            className="w-full text-left p-4 rounded-2xl bg-[#262027] hover:bg-[#2E2730] border border-white/10 hover:border-[#4B9B8E]/60 transition-all group flex items-center justify-between gap-3 shadow-md cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#2E6F65] text-[#FAF7F2] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-bold text-base text-[#FAF7F2] group-hover:text-[#86EFAC] transition-colors">
                  Login as Organizer / Team Member
                </span>
                <span className="block text-xs text-[#A89E93] mt-0.5">
                  Class 11 Committee — Guest roster, stage acts &amp; permissions
                </span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#4B9B8E] group-hover:translate-x-1 transition-transform shrink-0" />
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
        <div className="rounded-3xl bg-[#1D181E]/90 backdrop-blur-xl border border-white/10 p-6 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2 mb-7 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#D4A359]" />
              <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF7F2]">
                Ceremony Journey Timeline
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#D4A359] uppercase tracking-wider">
              Batch 2026–27
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#D4A359] before:via-[#C85A3B]/70 before:to-white/15">
            {CEREMONY_TIMELINE.map((milestone, index) => (
              <RevealBlock key={milestone.title} delay={index * 100}>
                <div className="relative group">
                  <span
                    className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 rounded-full flex items-center justify-center border transition-transform group-hover:scale-110 ${
                      index === 0
                        ? 'bg-[#D4A359] border-[#FAF7F2] text-[#171316] shadow-[0_0_14px_rgba(212,163,89,0.5)]'
                        : 'bg-[#1D181E] border-[#D4A359]/60 text-[#D4A359]'
                    }`}
                  >
                    <span className="text-[10px] font-bold">{index + 1}</span>
                  </span>

                  <div className="rounded-2xl bg-[#262027]/75 border border-white/[0.08] group-hover:border-[#D4A359]/40 p-4 sm:p-5 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#D4A359]">
                        <Calendar className="w-3.5 h-3.5 text-[#C85A3B]" />
                        {milestone.date}
                      </span>
                      {index === 0 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#2E6F65]/30 text-emerald-200 border border-[#4B9B8E]/50">
                          Live Now
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#FAF7F2]">
                      {milestone.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B8AEA2] mt-1 leading-relaxed">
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
// COMPONENT: SOUVENIR "UNLOCK YOUR MEMORIES" PASS CARD (WITH LIVE RSVP SWITCHER)
// ============================================================================
function UnlockMemoriesPassCard({
  student,
  onUpdateAttendance
}: {
  student: any;
  onUpdateAttendance?: (id: string, whatsapp: string, newAtt: string) => void;
}) {
  const [selectedAttendance, setSelectedAttendance] = useState(
    student.attendance || "Yes, I'm Coming"
  );
  const [isUpdatingRsvp, setIsUpdatingRsvp] = useState(false);
  const [rsvpSavedMsg, setRsvpSavedMsg] = useState('');

  useEffect(() => {
    setSelectedAttendance(student.attendance || "Yes, I'm Coming");
  }, [student.attendance]);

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

  const liveStudentForPass = {
    ...student,
    attendance: selectedAttendance
  };

  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-[#1F1A20] via-[#281E27] to-[#331E2A] border border-[#D4A359]/50 p-6 sm:p-8 shadow-[0_24px_65px_rgba(0,0,0,0.65)] overflow-hidden text-left">
      {/* Top Pass Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-dashed border-[#D4A359]/35">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A359]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Unlock Your Memories</span>
          </div>
          <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF7F2] mt-1">
            Class 12 Blessing Ceremony
          </h2>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#2E6F65]/30 text-emerald-200 border border-[#4B9B8E]/50">
          <CheckCircle2 className="w-4 h-4" />
          <span>Confirmed</span>
        </span>
      </div>

      {/* Student Details */}
      <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89E93] block">
            Senior Name
          </span>
          <span className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF7F2]">
            {student.fullName}
          </span>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89E93] block">
            Class &amp; Stream
          </span>
          <span className="font-semibold text-[#E6BE7A] text-base">
            {student.stream} — Sec {student.section}
          </span>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89E93] block">
            Your Playlist Song
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#FAF7F2] mt-0.5">
            <Music className="w-4 h-4 text-[#D4A359] shrink-0" />
            <span>{student.favSong}</span>
          </span>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-wider text-[#A89E93] block">
            Stage Participation
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#E6BE7A] mt-0.5">
            <Mic className="w-4 h-4 text-[#C85A3B] shrink-0" />
            <span>{formatStageSummary(student)}</span>
          </span>
        </div>
      </div>

      {/* Interactive RSVP Status Switcher (Coming / Not Sure / Not Coming) */}
      <div className="rounded-2xl bg-[#161217]/85 border border-white/10 p-4 mb-5">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-xs font-medium text-[#D6CBBF]">
            Plans changed? Update your attendance anytime:
          </span>
          {isUpdatingRsvp ? (
            <span className="inline-flex items-center gap-1 text-[11px] text-[#D4A359]">
              <Clock className="w-3 h-3 animate-spin" />
              Saving...
            </span>
          ) : rsvpSavedMsg ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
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
                className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer disabled:opacity-60 ${
                  active
                    ? 'bg-[#D4A359] text-[#171316] border-[#D4A359] shadow-sm'
                    : 'bg-white/[0.04] text-[#D6CBBF] border-white/10 hover:border-[#D4A359]/45'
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
      <div className="rounded-2xl bg-[#D4A359]/10 border border-[#D4A359]/25 p-4 mb-5 flex items-start gap-3">
        <BookHeart className="w-5 h-5 text-[#D4A359] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#EDE4D8] leading-relaxed">
          <strong className="text-[#E6BE7A]">
            No stress — bringing this pass is not necessary!
          </strong>{' '}
          We are welcoming you regardless, so you don’t need to print or carry
          this to the ceremony. Download it just as a fun digital keepsake!
        </p>
      </div>

      {/* Bottom Download Action */}
      <div className="pt-4 border-t border-dashed border-[#D4A359]/35 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span className="text-xs text-[#A89E93]">
          DAV Public School, Khagaul • Batch 2026–27
        </span>

        <button
          type="button"
          onClick={() => downloadSouvenirPassImage(liveStudentForPass)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] active:scale-95 transition-all shadow-md cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Keepsake Pass</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT: STICKY BOTTOM ANTIQUE GOLD "LOGIN" BAR (NETLIFY-SAFE, MOBILE & DESKTOP)
// ============================================================================
function FixedBottomLoginBar({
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
        bottom: 14,
        left: 14,
        zIndex: 45
      }}
      className={`transition-all duration-500 ease-in-out transform ${
        isHidden
          ? 'translate-y-24 opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100 pointer-events-auto'
      }`}
    >
      <button
        type="button"
        onClick={onOpenLogin}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold tracking-wide text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] active:scale-95 transition-all shadow-[0_10px_28px_rgba(0,0,0,0.6)] border border-[#FAF7F2]/40 cursor-pointer"
      >
        <LogIn className="w-4 h-4" />
        <span>Login</span>
      </button>
    </div>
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
    <div className="min-h-screen text-[#FAF7F2] relative overflow-x-hidden pb-24">
      {/* Subtle Warm Ambient Glows (No loud AI neon blurs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[380px] rounded-full bg-[#D4A359]/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[520px] h-[380px] rounded-full bg-[#C85A3B]/[0.06] blur-[150px]" />
      </div>

      {/* 1. TOP HEADER */}
      <header className="sticky top-0 z-40 bg-[#161217]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer group"
            title="DAV Khagaul — Batch of 2026–27"
          >
            <div className="w-9 h-9 rounded-xl bg-[#D4A359]/12 border border-[#D4A359]/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-4 h-4 text-[#D4A359]" />
            </div>
            <span className="hidden sm:inline-block font-serif-display text-xs md:text-sm font-semibold tracking-[0.14em] text-[#E6BE7A]">
              BATCH OF 2026–27
            </span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] active:scale-95 transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Login</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/status')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-medium text-[#FAF7F2] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 transition-colors cursor-pointer"
            >
              <Ticket className="w-3.5 h-3.5 text-[#D4A359]" />
              <span>Check My Status</span>
            </button>

            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/[0.04] text-[#D6CBBF] border border-white/10">
              <Heart className="w-3 h-3 fill-[#C85A3B] text-[#C85A3B]" />
              Hosted by Class 11
            </span>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative z-10 min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-14 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          {/* DAV Khagaul Title in Upper Hero Space */}
          <div className="mb-4 sm:mb-5 animate-fade-in">
            <span className="font-serif-display text-xl sm:text-3xl md:text-4xl font-bold tracking-[0.18em] uppercase text-[#E6BE7A]">
              DAV Khagaul
            </span>
            <div className="mt-2 mx-auto w-20 sm:w-28 h-px bg-gradient-to-r from-transparent via-[#D4A359] to-transparent" />
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/12 backdrop-blur-md mb-6 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A359]" />
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[#D6CBBF]">
              Batch of 2026–27 • Farewell &amp; Blessings
            </span>
          </div>

          <h1 className="font-serif-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.08] mb-6 text-[#FAF7F2]">
            Bye Bye, Class 12
          </h1>

          <p className="max-w-2xl text-base sm:text-xl md:text-2xl text-[#B8AEA2] font-light leading-relaxed mb-9">
            A Farewell &amp; Blessing Ceremony for the Batch of 2026–27 —{' '}
            <span className="text-[#FAF7F2] font-normal">
              Organized with love by Class 11.
            </span>
          </p>

          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-5 px-5 py-3.5 sm:px-7 sm:py-4 rounded-2xl sm:rounded-full bg-[#1D181E]/90 backdrop-blur-xl border border-white/12 shadow-[0_12px_36px_rgba(0,0,0,0.45)] mb-12">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF7F2]">
              <Calendar className="w-4 h-4 text-[#D4A359] shrink-0" />
              <span>
                <strong className="text-[#E6BE7A]">Date:</strong> To be
                confirmed by mid Jan
              </span>
            </div>
            <span className="hidden sm:inline text-white/20">|</span>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF7F2]">
              <MapPin className="w-4 h-4 text-[#C85A3B] shrink-0" />
              <span>
                <strong className="text-[#E6BE7A]">Venue:</strong> DAV Khagaul
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTribute}
            aria-label="Scroll down"
            className="group flex items-center justify-center cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-[#1D181E]/85 border border-white/15 flex items-center justify-center group-hover:border-[#D4A359] group-hover:bg-[#D4A359]/10 transition-all animate-bounce">
              <ChevronDown className="w-5 h-5 text-[#D4A359]" />
            </div>
          </button>
        </div>
      </section>

      {/* 3. SCROLL-REVEAL TRIBUTE SECTION */}
      <section
        id="tribute-section"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24"
      >
        <RevealBlock className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D4A359]/50" />
          <Sparkles className="w-4 h-4 text-[#D4A359]" />
          <div className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D4A359]/50" />
        </RevealBlock>

        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8 mb-16 sm:mb-20">
          <RevealBlock delay={50}>
            <p className="font-serif-display text-xl sm:text-3xl md:text-4xl text-[#FAF7F2] leading-snug">
              “From morning assemblies and corridor laughter to board exam
              countdowns...”
            </p>
          </RevealBlock>

          <RevealBlock delay={180}>
            <p className="text-base sm:text-xl text-[#B8AEA2] leading-relaxed font-light">
              Every shared notebook, last-minute practical, house cheer, and
              unspoken mentorship has left an unforgettable mark on these
              halls.
            </p>
          </RevealBlock>

          <RevealBlock delay={300}>
            <p className="text-base sm:text-xl text-[#E6BE7A] leading-relaxed font-normal">
              Before you step out of DAV Khagaul into the world, join us for
              one unforgettable day of blessings, music, and memories.
            </p>
          </RevealBlock>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {highlights.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <RevealBlock key={item.title} delay={idx * 150} className="h-full">
                <div className="h-full rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-white/10 hover:border-[#D4A359]/45 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_36px_rgba(0,0,0,0.4)] flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#D4A359]/12 border border-[#D4A359]/30 flex items-center justify-center mb-5">
                    <IconComponent className="w-6 h-6 text-[#D4A359]" />
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-[#FAF7F2] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#B8AEA2] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </section>

      {/* CEREMONY JOURNEY TIMELINE */}
      <CeremonyTimelineSection className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pb-8 sm:pb-12" />

      {/* 4. "ARE YOU JOINING?" TRANSITION SECTION */}
      <section
        ref={joinSectionRef}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-16 sm:py-20"
      >
        <RevealBlock>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#1F1A20] via-[#271D26] to-[#321E29] backdrop-blur-xl border border-[#D4A359]/35 p-8 sm:p-12 md:p-14 text-center shadow-[0_24px_64px_rgba(0,0,0,0.55)] overflow-hidden">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A359] mb-3">
              RSVP &amp; STAGE SPOTLIGHT
            </span>

            <h2 className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7F2] mb-4">
              Are You Joining? Confirm Your Spot
            </h2>

            <p className="max-w-xl mx-auto text-sm sm:text-base md:text-lg text-[#B8AEA2] leading-relaxed mb-8">
              Feature your favorite song on the ceremony playlist and sign up
              if you’d like to{' '}
              <span className="text-[#E6BE7A] font-medium">
                sing or deliver a speech
              </span>{' '}
              on stage!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/form')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base sm:text-lg font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] active:scale-[0.98] transition-all shadow-[0_10px_28px_rgba(0,0,0,0.45)] cursor-pointer"
              >
                <span>Confirm Your Spot</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/status')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-medium text-[#FAF7F2] bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 transition-all cursor-pointer"
              >
                <Ticket className="w-4 h-4 text-[#D4A359]" />
                <span>Check My Status</span>
              </button>
            </div>
          </div>
        </RevealBlock>

        {/* Footer with Exact Requested Two Lines */}
        <footer className="mt-12 text-center text-xs sm:text-sm text-[#A89E93] space-y-2">
          <p className="text-[#FAF7F2] font-medium">
            With love &amp; best wishes for your Boards — Class 11
          </p>

          <p>DAV Public School, Khagaul • Batch of 2026–27</p>

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <button
              type="button"
              onClick={() => onNavigate('/form')}
              className="text-[#B8AEA2] hover:text-[#D4A359] underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
            >
              Confirm Your Spot
            </button>
            <span className="text-white/25">•</span>
            <button
              type="button"
              onClick={onOpenLogin}
              className="text-[#B8AEA2] hover:text-[#D4A359] underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
            >
              Login
            </button>
            <span className="text-white/25">•</span>
            <button
              type="button"
              onClick={() => onNavigate('/status')}
              className="text-[#B8AEA2] hover:text-[#D4A359] underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
            >
              Check My Status
            </button>
            <span className="text-white/25">•</span>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard')}
              className="text-[#B8AEA2] hover:text-[#D4A359] underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
            >
              Organizer Login
            </button>
          </div>
        </footer>
      </section>

      {/* 5. STICKY ANTIQUE GOLD LOGIN BUTTON */}
      <FixedBottomLoginBar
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
  submissions,
  onAddSubmission,
  onSyncAll,
  onAutoLoginToStatus,
  onUpdateAttendance
}: {
  onNavigate: (path: string) => void;
  submissions: any[];
  onAddSubmission: (rec: any) => void;
  onSyncAll: (bundle: { submissions: any[]; organizers: any[] }) => void;
  onAutoLoginToStatus: (student: any) => void;
  onUpdateAttendance: (id: string, whatsapp: string, newAtt: string) => void;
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
        // Fallback to local cache if network check momentarily fails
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
    <div className="min-h-screen text-[#FAF7F2] relative overflow-x-hidden py-8 sm:py-12 px-4 sm:px-6">
      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Top Back Navigation */}
        <div className="mb-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-[#D6CBBF] bg-[#1D181E]/90 hover:bg-[#262027] border border-white/12 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4A359]" />
            <span>Back to Invite</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/status')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[#FAF7F2] bg-[#1D181E]/90 hover:bg-[#262027] border border-white/12 transition-colors cursor-pointer"
          >
            <Ticket className="w-4 h-4 text-[#D4A359]" />
            <span>Check My Status</span>
          </button>
        </div>

        {/* CEREMONY JOURNEY TIMELINE ON TOP OF CONFIRM PAGE */}
        <CeremonyTimelineSection className="mb-8" />

        {/* CELEBRATORY CONFIRMATION VIEW */}
        {submittedRecord ? (
          <div className="space-y-6 animate-fade-in">
            <div className="rounded-3xl bg-[#1D181E]/95 backdrop-blur-xl border border-[#D4A359]/40 p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.6)] text-center">
              <div className="w-16 h-16 rounded-2xl bg-[#D4A359] text-[#171316] flex items-center justify-center mx-auto mb-5 shadow-md">
                <Sparkles className="w-8 h-8" />
              </div>

              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#2E6F65]/30 text-emerald-200 border border-[#4B9B8E]/50 mb-4">
                Confirmed
              </span>

              <h1 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#FAF7F2] leading-snug mb-3">
                You’re Confirmed,{' '}
                <span className="text-[#E6BE7A]">
                  {submittedRecord.fullName}
                </span>
                !
              </h1>

              <p className="text-sm sm:text-base text-[#B8AEA2] max-w-lg mx-auto">
                Your spot, playlist pick, and stage preferences are locked in for
                our Farewell &amp; Blessing Ceremony!
              </p>
            </div>

            {/* Downloadable "Unlock Your Memories" Souvenir Pass */}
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
            />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm sm:text-base font-medium text-[#D6CBBF] bg-[#1D181E]/90 hover:bg-[#262027] border border-white/12 transition-all cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#D4A359]" />
                <span>Back to Invite</span>
              </button>
            </div>
          </div>
        ) : (
          /* FORM CARD */
          <div className="rounded-3xl bg-[#1D181E]/95 backdrop-blur-xl border border-white/12 p-6 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
            <div className="mb-8 border-b border-white/10 pb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#D4A359] mb-2">
                <GraduationCap className="w-4 h-4" />
                <span>DAV Public School, Khagaul</span>
              </div>
              <h1 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#FAF7F2] leading-tight mb-2">
                Confirm Your Spot — Class 12 Blessing Ceremony
              </h1>
              <p className="text-xs sm:text-sm text-[#A89E93]">
                Please fill in all fields marked with{' '}
                <span className="text-[#D4A359] font-bold">*</span> so we can
                feature your song and stage participation.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
              {/* 1. Full Name */}
              <div id="field-fullName">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                >
                  Full Name <span className="text-[#D4A359]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#A89E93] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) =>
                      handleFieldChange('fullName', e.target.value)
                    }
                    placeholder="Enter your full name"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm border transition-colors focus:outline-none ${
                      errors.fullName
                        ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                        : 'border-white/12 focus:border-[#D4A359]'
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* 2. Class & Stream + Section */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div id="field-stream" className="sm:col-span-2">
                  <label
                    htmlFor="stream"
                    className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                  >
                    Class &amp; Stream <span className="text-[#D4A359]">*</span>
                  </label>
                  <div className="relative">
                    <BookOpen className="w-4 h-4 text-[#A89E93] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="stream"
                      value={formData.stream}
                      onChange={(e) =>
                        handleFieldChange('stream', e.target.value)
                      }
                      className={`w-full pl-10 pr-8 py-3 rounded-xl bg-[#141115] text-sm border transition-colors focus:outline-none appearance-none cursor-pointer ${
                        formData.stream ? 'text-[#FAF7F2]' : 'text-[#6E655F]'
                      } ${
                        errors.stream
                          ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                          : 'border-white/12 focus:border-[#D4A359]'
                      }`}
                    >
                      <option value="" disabled>
                        Select your stream
                      </option>
                      {STREAM_OPTIONS.map((opt) => (
                        <option
                          key={opt}
                          value={opt}
                          className="bg-[#141115] text-[#FAF7F2]"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#D4A359] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.stream && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.stream}</span>
                    </p>
                  )}
                </div>

                <div id="field-section">
                  <label
                    htmlFor="section"
                    className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                  >
                    Section <span className="text-[#D4A359]">*</span>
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
                    className={`w-full px-4 py-3 rounded-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm uppercase border transition-colors focus:outline-none ${
                      errors.section
                        ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                        : 'border-white/12 focus:border-[#D4A359]'
                    }`}
                  />
                  {errors.section && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.section}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* 3. Personal WhatsApp Number */}
              <div id="field-whatsapp">
                <label
                  htmlFor="whatsapp"
                  className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                >
                  Personal WhatsApp Number{' '}
                  <span className="text-[#D4A359]">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-l-xl bg-[#262027] border border-r-0 border-white/12 text-sm font-semibold text-[#D4A359] select-none">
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
                    className={`w-full px-4 py-3 rounded-r-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm border transition-colors focus:outline-none ${
                      errors.whatsapp
                        ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                        : 'border-white/12 focus:border-[#D4A359]'
                    }`}
                  />
                </div>
                {errors.whatsapp ? (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.whatsapp}</span>
                  </p>
                ) : (
                  <p className="mt-1 text-[11px] text-[#A89E93]">
                    Your 10-digit phone number acts as your instant login to
                    check status &amp; unlock your keepsake pass.
                  </p>
                )}
              </div>

              {/* 4. Are You Joining Us? */}
              <div id="field-attendance">
                <span className="block text-sm font-medium text-[#FAF7F2] mb-2">
                  Are You Joining Us? <span className="text-[#D4A359]">*</span>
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
                            ? 'bg-[#D4A359]/15 border-[#D4A359]'
                            : 'bg-[#141115] border-white/12 hover:border-[#D4A359]/45'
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
                              isSelected ? 'text-[#D4A359]' : 'text-[#A89E93]'
                            }`}
                          />
                          <span
                            className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'border-[#D4A359]'
                                : 'border-white/30'
                            }`}
                          >
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-[#D4A359]" />
                            )}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#FAF7F2]">
                          {option.label}
                        </span>
                        <span className="text-[11px] text-[#A89E93] mt-0.5 leading-snug">
                          {option.sublabel}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errors.attendance && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.attendance}</span>
                  </p>
                )}
              </div>

              {/* 5. Favourite Teacher */}
              <div id="field-favTeacher">
                <label
                  htmlFor="favTeacher"
                  className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                >
                  Favourite Teacher at DAV Khagaul{' '}
                  <span className="text-[#D4A359]">*</span>
                </label>
                <input
                  id="favTeacher"
                  type="text"
                  value={formData.favTeacher}
                  onChange={(e) =>
                    handleFieldChange('favTeacher', e.target.value)
                  }
                  placeholder="Enter teacher's name"
                  className={`w-full px-4 py-3 rounded-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm border transition-colors focus:outline-none ${
                    errors.favTeacher
                      ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                      : 'border-white/12 focus:border-[#D4A359]'
                  }`}
                />
                {errors.favTeacher && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.favTeacher}</span>
                  </p>
                )}
              </div>

              {/* 6. Favourite Song */}
              <div id="field-favSong">
                <label
                  htmlFor="favSong"
                  className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                >
                  Favourite Song <span className="text-[#D4A359]">*</span>
                </label>
                <div className="relative">
                  <Music className="w-4 h-4 text-[#A89E93] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="favSong"
                    type="text"
                    value={formData.favSong}
                    onChange={(e) =>
                      handleFieldChange('favSong', e.target.value)
                    }
                    placeholder="Song name & artist for the ceremony playlist"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm border transition-colors focus:outline-none ${
                      errors.favSong
                        ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                        : 'border-white/12 focus:border-[#D4A359]'
                    }`}
                  />
                </div>
                {errors.favSong && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.favSong}</span>
                  </p>
                )}
              </div>

              {/* 7. Stage Participation */}
              <div
                id="field-stage"
                className="pt-2 border-t border-white/10 space-y-4"
              >
                <div>
                  <span className="block text-sm font-medium text-[#FAF7F2]">
                    Stage Participation{' '}
                    <span className="text-[#D4A359]">*</span>
                  </span>
                  <p className="text-xs text-[#A89E93] mt-0.5">
                    Want to perform on stage? You can pick both Singing and
                    Speech, or choose &ldquo;No, Just Enjoying the Show&rdquo;.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Option A: Singing */}
                  <button
                    type="button"
                    onClick={handleToggleSinging}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.singingParticipation
                        ? 'bg-[#C85A3B]/20 border-[#D4A359]'
                        : 'bg-[#141115] border-white/12 hover:border-[#D4A359]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Music
                        className={`w-4 h-4 ${
                          formData.singingParticipation
                            ? 'text-[#D4A359]'
                            : 'text-[#A89E93]'
                        }`}
                      />
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          formData.singingParticipation
                            ? 'border-[#D4A359] bg-[#D4A359] text-[#171316]'
                            : 'border-white/30'
                        }`}
                      >
                        {formData.singingParticipation && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#FAF7F2]">
                      Singing
                    </span>
                    <span className="text-[11px] text-[#A89E93] mt-0.5 leading-snug">
                      Perform a song on stage
                    </span>
                  </button>

                  {/* Option B: Speech */}
                  <button
                    type="button"
                    onClick={handleToggleSpeech}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.speechParticipation
                        ? 'bg-[#2E6F65]/25 border-[#D4A359]'
                        : 'bg-[#141115] border-white/12 hover:border-[#D4A359]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Mic
                        className={`w-4 h-4 ${
                          formData.speechParticipation
                            ? 'text-[#D4A359]'
                            : 'text-[#A89E93]'
                        }`}
                      />
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          formData.speechParticipation
                            ? 'border-[#D4A359] bg-[#D4A359] text-[#171316]'
                            : 'border-white/30'
                        }`}
                      >
                        {formData.speechParticipation && (
                          <CheckCircle2 className="w-3 h-3" />
                        )}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#FAF7F2]">
                      Speech
                    </span>
                    <span className="text-[11px] text-[#A89E93] mt-0.5 leading-snug">
                      Share memories on the mic
                    </span>
                  </button>

                  {/* Option C: No, Just Enjoying the Show */}
                  <button
                    type="button"
                    onClick={handleSelectJustEnjoying}
                    className={`flex flex-col p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      formData.justEnjoying
                        ? 'bg-[#D4A359]/15 border-[#D4A359]'
                        : 'bg-[#141115] border-white/12 hover:border-[#D4A359]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <PartyPopper
                        className={`w-4 h-4 ${
                          formData.justEnjoying
                            ? 'text-[#D4A359]'
                            : 'text-[#A89E93]'
                        }`}
                      />
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          formData.justEnjoying
                            ? 'border-[#D4A359]'
                            : 'border-white/30'
                        }`}
                      >
                        {formData.justEnjoying && (
                          <span className="w-2 h-2 rounded-full bg-[#D4A359]" />
                        )}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-[#FAF7F2]">
                      No, Just Enjoying
                    </span>
                    <span className="text-[11px] text-[#A89E93] mt-0.5 leading-snug">
                      Cheering from the audience
                    </span>
                  </button>
                </div>

                {errors.stage && (
                  <p className="text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.stage}</span>
                  </p>
                )}

                {/* Conditional Input: Song Name */}
                {formData.singingParticipation && (
                  <div
                    id="field-songName"
                    className="rounded-2xl bg-[#141115] border border-[#D4A359]/35 p-4 animate-fade-in"
                  >
                    <label
                      htmlFor="songName"
                      className="block text-xs sm:text-sm font-semibold text-[#E6BE7A] mb-1.5"
                    >
                      Name of the Song You’ll Sing{' '}
                      <span className="text-[#D4A359]">*</span>
                    </label>
                    <input
                      id="songName"
                      type="text"
                      value={formData.songName}
                      onChange={(e) =>
                        handleFieldChange('songName', e.target.value)
                      }
                      placeholder="e.g., Tera Yaar Hoon Main — Arijit Singh"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#1D181E] text-[#FAF7F2] placeholder-[#6E655F] text-sm border transition-colors focus:outline-none ${
                        errors.songName
                          ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                          : 'border-white/15 focus:border-[#D4A359]'
                      }`}
                    />
                    {errors.songName && (
                      <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.songName}</span>
                      </p>
                    )}
                  </div>
                )}

                {/* Conditional Input: Speech Topic */}
                {formData.speechParticipation && (
                  <div
                    id="field-speechTopic"
                    className="rounded-2xl bg-[#141115] border border-[#D4A359]/35 p-4 animate-fade-in"
                  >
                    <label
                      htmlFor="speechTopic"
                      className="block text-xs sm:text-sm font-semibold text-[#E6BE7A] mb-1.5"
                    >
                      Your Speech Topic / Theme{' '}
                      <span className="text-[#D4A359]">*</span>
                    </label>
                    <input
                      id="speechTopic"
                      type="text"
                      value={formData.speechTopic}
                      onChange={(e) =>
                        handleFieldChange('speechTopic', e.target.value)
                      }
                      placeholder="e.g., 14 Years at DAV Khagaul & Gratitude to Teachers"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#1D181E] text-[#FAF7F2] placeholder-[#6E655F] text-sm border transition-colors focus:outline-none ${
                        errors.speechTopic
                          ? 'border-[#C85A3B] focus:border-[#C85A3B]'
                          : 'border-white/15 focus:border-[#D4A359]'
                      }`}
                    />
                    {errors.speechTopic && (
                      <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.speechTopic}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>

              {errors.submit && (
                <div className="p-3.5 rounded-xl bg-[#C85A3B]/20 border border-[#C85A3B] text-xs sm:text-sm text-rose-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.submit}</span>
                </div>
              )}

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg cursor-pointer"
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
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 3: PHONE-ONLY STATUS & "UNLOCK YOUR MEMORIES" PASS PAGE ('/status')
// ============================================================================
function StudentStatusPage({
  onNavigate,
  submissions,
  onSyncAll,
  preloadedStudent,
  onClearPreloaded,
  onUpdateAttendance
}: {
  onNavigate: (path: string) => void;
  submissions: any[];
  onSyncAll: (bundle: { submissions: any[]; organizers: any[] }) => void;
  preloadedStudent: any;
  onClearPreloaded: () => void;
  onUpdateAttendance: (id: string, whatsapp: string, newAtt: string) => void;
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
        // Fallback to locally cached submissions if offline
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
    <div className="min-h-screen text-[#FAF7F2] relative overflow-x-hidden py-8 sm:py-12 px-4 sm:px-6 flex flex-col justify-between">
      <div className="relative z-10 max-w-xl mx-auto w-full">
        {/* Top Back Link */}
        <div className="mb-8 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-[#D6CBBF] bg-[#1D181E]/90 hover:bg-[#262027] border border-white/12 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4A359]" />
            <span>Back to Invite</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/form')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#D4A359] bg-[#1D181E]/90 hover:bg-[#262027] border border-white/12 transition-colors cursor-pointer"
          >
            <span>New RSVP</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Centered Phone-Only Login Card */}
        <div className="rounded-3xl bg-[#1D181E]/95 backdrop-blur-xl border border-white/12 p-6 sm:p-10 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
          <div className="text-center mb-7">
            <div className="w-14 h-14 rounded-2xl bg-[#D4A359]/12 border border-[#D4A359]/30 flex items-center justify-center mx-auto mb-4">
              <Ticket className="w-7 h-7 text-[#D4A359]" />
            </div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A359] mb-1.5">
              DAV Khagaul • Batch of 2026–27
            </span>
            <h1 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#FAF7F2]">
              Check Your Confirmation
            </h1>
            <p className="text-xs sm:text-sm text-[#A89E93] mt-2">
              Enter your 10-digit WhatsApp number to check your status, update
              your attendance, and unlock your downloadable keepsake pass.
            </p>
          </div>

          <form onSubmit={handleStudentStatusLookup} className="space-y-4">
            <div>
              <label
                htmlFor="status-whatsapp"
                className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
              >
                10-Digit WhatsApp Number{' '}
                <span className="text-[#D4A359]">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-l-xl bg-[#262027] border border-r-0 border-white/12 text-sm font-semibold text-[#D4A359] select-none">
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
                  className="w-full px-4 py-3 rounded-r-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm border border-white/12 focus:border-[#D4A359] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {formError && (
              <p className="text-xs text-rose-300 flex items-center gap-1.5 pt-0.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={isChecking}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] active:scale-[0.99] disabled:opacity-60 transition-all shadow-md cursor-pointer"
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

        {/* LOOKUP RESULT STATES */}
        {lookupResult && (
          <div className="mt-7 animate-fade-in space-y-4">
            {lookupResult.autoRedirected && (
              <div className="rounded-2xl bg-[#2E6F65]/25 border border-[#4B9B8E]/50 px-4 py-3 text-center text-xs sm:text-sm text-emerald-100">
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
              />
            )}

            {lookupResult.type === 'not_found' && (
              <div className="rounded-3xl bg-[#1D181E]/95 backdrop-blur-xl border border-[#C85A3B]/50 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.55)] text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#C85A3B]/15 border border-[#C85A3B]/40 flex items-center justify-center mx-auto mb-3.5">
                  <AlertCircle className="w-6 h-6 text-[#C85A3B]" />
                </div>

                <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF7F2] mb-2">
                  No Submission Found
                </h2>

                <p className="text-sm text-[#B8AEA2] max-w-md mx-auto mb-6 leading-relaxed">
                  We couldn’t find an entry registered with WhatsApp{' '}
                  <strong className="text-[#FAF7F2]">+91 {whatsappInput}</strong>
                  . Fill out the quick form now to confirm your spot!
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('/form')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] transition-all cursor-pointer"
                >
                  <span>Confirm Your Spot Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <footer className="relative z-10 mt-14 text-center text-xs sm:text-sm text-[#A89E93]">
        <p>DAV Public School, Khagaul • Batch of 2026–27</p>
      </footer>
    </div>
  );
}

// ============================================================================
// PAGE 4: MULTI-LEVEL PERMISSION ORGANIZER DASHBOARD ('/dashboard')
// ============================================================================
function OrganizerDashboardPage({
  onNavigate,
  submissions,
  organizers,
  onSyncAll
}: {
  onNavigate: (path: string) => void;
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

  // Single-active filter state: { group: 'all' | 'stream' | 'attendance' | 'stage', value: string }
  const [activeFilter, setActiveFilter] = useState<{
    group: 'all' | 'stream' | 'attendance' | 'stage';
    value: string;
  }>({ group: 'all', value: 'All' });

  const [searchQuery, setSearchQuery] = useState('');

  // Master Admin Organizer Manager State
  const [showOrgManager, setShowOrgManager] = useState(false);
  const [newOrgId, setNewOrgId] = useState('');
  const [newOrgName, setNewOrgName] = useState('');
  const [newOrgPerms, setNewOrgPerms] = useState({
    ...DEFAULT_CUSTOM_PERMISSIONS
  });
  const [orgManagerMsg, setOrgManagerMsg] = useState('');
  const [isSavingOrg, setIsSavingOrg] = useState(false);

  const loadFromGoogleSheet = async () => {
    setIsLoadingRows(true);
    try {
      const bundle = await fetchLiveSheetBundle();
      if (onSyncAll) {
        onSyncAll(bundle);
      }
      // Refresh custom organizer permissions if logged in as custom organizer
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

  // ==========================================================================
  // LOGIN GATE
  // ==========================================================================
  if (!activeSession) {
    return (
      <div className="min-h-screen text-[#FAF7F2] relative overflow-x-hidden py-8 px-4 sm:px-6 flex flex-col justify-between">
        <div className="relative z-10 max-w-md mx-auto w-full my-auto">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-[#D6CBBF] bg-[#1D181E]/90 hover:bg-[#262027] border border-white/12 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#D4A359]" />
              <span>Back to Invite</span>
            </button>
          </div>

          <div className="rounded-3xl bg-[#1D181E]/95 backdrop-blur-xl border border-white/12 p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
            <div className="w-14 h-14 rounded-2xl bg-[#D4A359]/12 border border-[#D4A359]/30 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-7 h-7 text-[#D4A359]" />
            </div>

            <div className="text-center mb-6">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A359] mb-1">
                Class 11 Organizing Committee
              </span>
              <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FAF7F2]">
                Organizer Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-[#A89E93] mt-1.5">
                Enter your Organizer ID to view Class 12 RSVP submissions and
                ceremony details.
              </p>
            </div>

            <form onSubmit={handleOrganizerLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="org-passcode"
                  className="block text-sm font-medium text-[#FAF7F2] mb-1.5"
                >
                  Organizer ID
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#A89E93] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="org-passcode"
                    type="password"
                    value={passcodeInput}
                    onChange={(e) => {
                      setPasscodeInput(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder="Enter Organizer ID"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-sm border border-white/12 focus:border-[#D4A359] focus:outline-none transition-colors"
                  />
                </div>
                {authError && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{authError}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isAuthenticating}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] disabled:opacity-60 transition-all shadow-md cursor-pointer"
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
    );
  }

  // ==========================================================================
  // AUTHENTICATED DASHBOARD COMPUTATIONS
  // ==========================================================================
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
    // 1. Single-active filter check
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

    // 2. Permission-safe text search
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

  return (
    <div className="min-h-screen text-[#FAF7F2] relative overflow-x-hidden pb-16">
      <header className="sticky top-0 z-40 bg-[#161217]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#D4A359]/15 border border-[#D4A359]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-[#D4A359]" />
            </div>
            <div className="truncate">
              <span className="font-serif-display text-sm sm:text-base font-bold text-[#FAF7F2] block truncate">
                Class 11 RSVP Dashboard
              </span>
              <span className="text-[11px] text-[#D4A359] block truncate">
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
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  showOrgManager
                    ? 'bg-[#D4A359] text-[#171316] border-[#D4A359]'
                    : 'text-[#E6BE7A] bg-white/[0.05] hover:bg-white/[0.1] border-white/15'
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-emerald-200 bg-[#2E6F65]/30 hover:bg-[#2E6F65]/45 border border-[#4B9B8E]/50 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
            )}

            <button
              type="button"
              onClick={loadFromGoogleSheet}
              disabled={isLoadingRows}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#D6CBBF] bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#D4A359] ${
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#D6CBBF] bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#D4A359]" />
              <span className="hidden md:inline">Public Invite</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSession(null);
                setPasscodeInput('');
                setShowOrgManager(false);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-rose-200 bg-[#C85A3B]/20 hover:bg-[#C85A3B]/35 border border-[#C85A3B]/45 transition-colors cursor-pointer"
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
          <section className="rounded-3xl bg-[#1D181E]/95 backdrop-blur-xl border border-[#D4A359]/40 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#D4A359]">
                  Master Admin (#2611A) Control
                </span>
                <h2 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FAF7F2]">
                  Organizer IDs &amp; Section Permissions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowOrgManager(false)}
                className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-[#D6CBBF] cursor-pointer"
              >
                Close Panel
              </button>
            </div>

            {/* Create New Organizer Form */}
            <form
              onSubmit={handleCreateOrUpdateOrganizer}
              className="rounded-2xl bg-[#141115] border border-white/10 p-5 mb-6 space-y-4"
            >
              <h3 className="text-sm font-bold text-[#E6BE7A]">
                Create New Organizer Access ID
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#A89E93] mb-1">
                    Custom Organizer ID *
                  </label>
                  <input
                    type="text"
                    value={newOrgId}
                    onChange={(e) => setNewOrgId(e.target.value)}
                    placeholder="e.g., STAGE26 or MUSIC11"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1D181E] text-[#FAF7F2] placeholder-[#6E655F] text-sm border border-white/12 focus:border-[#D4A359] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A89E93] mb-1">
                    Committee Member / Team Label
                  </label>
                  <input
                    type="text"
                    value={newOrgName}
                    onChange={(e) => setNewOrgName(e.target.value)}
                    placeholder="e.g., Stage Team / DJ Desk"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#1D181E] text-[#FAF7F2] placeholder-[#6E655F] text-sm border border-white/12 focus:border-[#D4A359] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs text-[#A89E93] mb-2">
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
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          checked
                            ? 'bg-[#D4A359]/20 text-[#E6BE7A] border-[#D4A359]/60'
                            : 'bg-[#1D181E] text-[#A89E93] border-white/10'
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
                  <span className="text-xs font-semibold text-emerald-300">
                    {orgManagerMsg}
                  </span>
                ) : (
                  <span className="text-xs text-[#A89E93]">
                    Changes sync directly to the Organizers tab in Google
                    Sheets.
                  </span>
                )}

                <button
                  type="submit"
                  disabled={isSavingOrg}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-[#171316] bg-[#D4A359] hover:bg-[#E2B46C] disabled:opacity-60 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{isSavingOrg ? 'Saving...' : 'Save Organizer ID'}</span>
                </button>
              </div>
            </form>

            {/* Existing Organizers List */}
            {organizers.length === 0 ? (
              <p className="text-xs text-[#A89E93] text-center py-4">
                No custom Organizer IDs created yet. Only Master Admin (#2611A)
                currently has access.
              </p>
            ) : (
              <div className="space-y-3">
                {organizers.map((org: any) => (
                  <div
                    key={org.organizerId}
                    className="rounded-2xl bg-[#141115] border border-white/10 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#D4A359]">
                          {org.organizerId}
                        </span>
                        <span className="text-sm font-semibold text-[#FAF7F2]">
                          — {org.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            org.active
                              ? 'bg-[#2E6F65]/30 text-emerald-200 border border-[#4B9B8E]/50'
                              : 'bg-[#C85A3B]/20 text-rose-200 border border-[#C85A3B]/50'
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
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                              enabled
                                ? 'bg-[#D4A359]/20 text-[#E6BE7A] border-[#D4A359]/50'
                                : 'bg-white/[0.03] text-[#857B73] border-white/10'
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
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/[0.06] hover:bg-white/[0.12] text-[#D6CBBF] border border-white/15 cursor-pointer ml-1"
                      >
                        {org.active ? (
                          <>
                            <UserX className="w-3 h-3 text-[#D4A359]" />
                            <span>Pause</span>
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-3 h-3 text-emerald-300" />
                            <span>Enable</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteOrganizer(org.organizerId)}
                        title="Delete Organizer ID"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#C85A3B]/20 hover:bg-[#C85A3B]/35 text-rose-200 border border-[#C85A3B]/45 cursor-pointer"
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

        {/* TOP SUMMARY STATS CARDS (Permission-Gated) */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
          <div className="rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-white/12 p-4">
            <span className="text-xs text-[#A89E93] font-medium">
              Total Confirmed
            </span>
            <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FAF7F2] mt-1">
              {totalSubmissions}
            </p>
          </div>

          {perms.viewAttendance && (
            <>
              <div className="rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-[#4B9B8E]/40 p-4">
                <span className="text-xs text-emerald-200/80 font-medium">
                  Coming (Yes)
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-emerald-300 mt-1">
                  {comingYesCount}
                </p>
              </div>

              <div className="rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-[#D4A359]/35 p-4">
                <span className="text-xs text-[#E6BE7A] font-medium">
                  Can&apos;t Say Yet
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#D4A359] mt-1">
                  {cantSayCount}
                </p>
              </div>

              <div className="rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-[#C85A3B]/40 p-4">
                <span className="text-xs text-rose-200/85 font-medium">
                  Not Coming
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#C85A3B] mt-1">
                  {notComingCount}
                </p>
              </div>
            </>
          )}

          {perms.viewStage && (
            <>
              <div className="rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-white/12 p-4">
                <span className="text-xs text-[#E6BE7A] font-medium">
                  Stage Singing
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#D4A359] mt-1">
                  {singingCount}
                </p>
              </div>

              <div className="rounded-2xl bg-[#1D181E]/90 backdrop-blur-xl border border-white/12 p-4">
                <span className="text-xs text-[#D6CBBF] font-medium">
                  Stage Speech
                </span>
                <p className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FAF7F2] mt-1">
                  {speechCount}
                </p>
              </div>
            </>
          )}
        </div>

        {/* SINGLE-ACTIVE FILTER PILLS & SEARCH BAR */}
        <div className="rounded-3xl bg-[#1D181E]/90 backdrop-blur-xl border border-white/12 p-5 sm:p-7 shadow-[0_20px_55px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col gap-4 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#A89E93]">
                <span>
                  Showing{' '}
                  <strong className="text-[#FAF7F2]">
                    {filteredRows.length}
                  </strong>{' '}
                  of {totalSubmissions} seniors
                </span>
                {activeFilter.group !== 'all' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#D4A359]/15 text-[#D4A359] border border-[#D4A359]/35 font-semibold">
                    Filter: {activeFilter.value}
                  </span>
                )}
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[#A89E93] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search visible details..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141115] text-[#FAF7F2] placeholder-[#6E655F] text-xs sm:text-sm border border-white/12 focus:border-[#D4A359] focus:outline-none"
                />
              </div>
            </div>

            {/* Single-Active Filter Strip */}
            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-2xl bg-[#141115] border border-white/10">
              <button
                type="button"
                onClick={() => handleSelectSingleFilter('all', 'All')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter.group === 'all'
                    ? 'bg-[#D4A359] text-[#171316]'
                    : 'text-[#A89E93] hover:text-[#FAF7F2]'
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
                        ? 'bg-[#D4A359] text-[#171316]'
                        : 'text-[#A89E93] hover:text-[#FAF7F2]'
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
                            ? 'bg-[#2E6F65] text-white'
                            : 'text-emerald-200/75 hover:text-emerald-200'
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
                            ? 'bg-[#C85A3B] text-white'
                            : 'text-orange-200/75 hover:text-orange-200'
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
            <div className="text-center py-12 text-[#A89E93] text-sm flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 animate-spin text-[#D4A359]" />
              <span>Loading submissions from Google Sheet...</span>
            </div>
          ) : filteredRows.length === 0 ? (
            <div className="text-center py-12 text-[#A89E93] text-sm">
              {submissions.length === 0
                ? 'No student submissions recorded yet.'
                : 'No student submissions match the selected filter or search query.'}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRows.map((student) => {
                const singing = isYes(student.singingParticipation);
                const speech = isYes(student.speechParticipation);

                return (
                  <div
                    key={student.id}
                    className="rounded-2xl border bg-[#141115]/90 border-white/10 hover:border-[#D4A359]/45 p-4 sm:p-5 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start lg:items-center">
                      {/* Identity & Phone/Attendance */}
                      <div className="lg:col-span-5 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif-display text-lg font-bold text-[#FAF7F2]">
                            {student.fullName}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#2E6F65]/30 text-emerald-200 border border-[#4B9B8E]/50">
                            Confirmed
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#E6BE7A] font-medium">
                          {student.stream} • Sec {student.section}
                        </p>
                        {(perms.viewPhones || perms.viewAttendance) && (
                          <p className="text-xs text-[#A89E93] flex flex-wrap items-center gap-1.5">
                            {perms.viewPhones && (
                              <>
                                <Phone className="w-3.5 h-3.5 text-[#D4A359]" />
                                <span>
                                  +91 {normalizePhone10(student.whatsapp)}
                                </span>
                              </>
                            )}
                            {perms.viewPhones && perms.viewAttendance && (
                              <span className="text-white/20">•</span>
                            )}
                            {perms.viewAttendance && (
                              <span className="text-[#D6CBBF]">
                                {student.attendance}
                              </span>
                            )}
                          </p>
                        )}
                      </div>

                      {/* Playlist Song & Favourite Teacher */}
                      <div className="lg:col-span-4 space-y-1.5">
                        {perms.viewFavSongs && (
                          <p className="text-xs text-[#D6CBBF] flex items-center gap-1.5">
                            <Music className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
                            <span className="truncate">{student.favSong}</span>
                          </p>
                        )}
                        {perms.viewFavTeachers && (
                          <p className="text-xs text-[#A89E93] flex items-center gap-1.5">
                            <GraduationCap className="w-3.5 h-3.5 text-[#C85A3B] shrink-0" />
                            <span className="truncate">
                              Fav Teacher: {student.favTeacher}
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Stage Participation Badges */}
                      <div className="lg:col-span-3 flex flex-col items-start lg:items-end gap-1.5">
                        {perms.viewStage ? (
                          singing || speech ? (
                            <>
                              {singing && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#D4A359]/15 text-[#E6BE7A] border border-[#D4A359]/40 max-w-full">
                                  <Music className="w-3.5 h-3.5 text-[#D4A359] shrink-0" />
                                  <span className="truncate">
                                    Singing: {student.songName}
                                  </span>
                                </span>
                              )}
                              {speech && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#C85A3B]/20 text-orange-200 border border-[#C85A3B]/45 max-w-full">
                                  <Mic className="w-3.5 h-3.5 text-[#C85A3B] shrink-0" />
                                  <span className="truncate">
                                    Speech: {student.speechTopic}
                                  </span>
                                </span>
                              )}
                            </>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.04] text-[#A89E93] border border-white/10">
                              <PartyPopper className="w-3.5 h-3.5 text-[#A89E93]" />
                              <span>Just Enjoying</span>
                            </span>
                          )
                        ) : (
                          <span className="text-[11px] text-[#857B73] italic">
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
        </div>
      </main>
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
          background-color: #141115;
          background-image:
            radial-gradient(circle at 50% 0%, rgba(42, 31, 38, 0.85) 0%, rgba(20, 17, 21, 0.96) 72%),
            ${FIXED_INDIAN_PATTERN_SVG};
          background-attachment: fixed;
          background-size: cover, 240px 180px;
          color: #FAF7F2;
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
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.65s ease-out forwards;
        }
      `}</style>

      {route === '/form' ? (
        <ConfirmationFormPage
          onNavigate={navigateTo}
          submissions={submissions}
          onAddSubmission={handleAddSubmission}
          onSyncAll={handleSyncAll}
          onAutoLoginToStatus={handleAutoLoginToStatus}
          onUpdateAttendance={handleUpdateAttendanceLocally}
        />
      ) : route === '/status' ? (
        <StudentStatusPage
          onNavigate={navigateTo}
          submissions={submissions}
          onSyncAll={handleSyncAll}
          preloadedStudent={preloadedStatusStudent}
          onClearPreloaded={() => setPreloadedStatusStudent(null)}
          onUpdateAttendance={handleUpdateAttendanceLocally}
        />
      ) : route === '/dashboard' ? (
        <OrganizerDashboardPage
          onNavigate={navigateTo}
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

      {/* Unified Login Selector Modal */}
      <UnifiedLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onNavigate={navigateTo}
      />
    </>
  );
}
