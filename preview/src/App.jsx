import React, { useState, useEffect, useMemo } from 'react';
import {
  Menu, X, ChevronDown, ChevronRight, ArrowRight, CheckCircle2,
  BookOpen, Users, Award, Clock, MapPin, Phone, Mail, Calendar,
  Play, Video, Laptop, Building2, Star, ShieldCheck, FileText,
  GraduationCap, TrendingUp, Bell, Search, Filter, Download,
  LogOut, LayoutDashboard, Layers, CreditCard, ClipboardCheck,
  Briefcase, MessageSquare, HelpCircle, ExternalLink, Sparkles,
  Check, AlertCircle, UserCheck, Settings, BarChart3, Plus,
  Eye, ArrowLeft, Globe, Lock
} from 'lucide-react';

// ============================================================================
// BRAND DATA & CLEARLY LABELED PREVIEW PLACEHOLDERS
// ============================================================================

const INITIAL_ANNOUNCEMENTS = [
  "Admissions Open for 2027–28",
  "New JEE & NEET Batches Starting Soon",
  "Scholarship Test Registration Open",
  "Offline, Online Live & Hybrid Modes Available at Dighi, Pune"
];

const COURSES_DATA = [
  {
    id: "school-8-10",
    category: "School 8–10",
    board: ["Maharashtra State Board", "CBSE", "ICSE"],
    classLevel: "Classes 8, 9 & 10",
    title: "Foundation School Coaching (8th–10th)",
    shortDesc: "Strong conceptual clarity in Maths, Science, and English designed for board exam excellence and early competitive readiness.",
    modes: ["Offline Classroom", "Online Live", "Hybrid"],
    duration: "[1 Academic Year — Configurable]",
    fee: "[Fee Structure Available on Enquiry]",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    subjects: ["Mathematics", "Science & Technology", "English", "Social Studies (Board Specific)"],
    outcomes: [
      "Complete syllabus coverage with structured revision cycles",
      "Chapter-wise unit tests and board-pattern prelim exams",
      "Early analytical foundation for JEE, NEET & MHT-CET"
    ],
    whoShouldJoin: "Students in Classes 8, 9, and 10 across State Board, CBSE, and ICSE seeking disciplined study habits and high board scores."
  },
  {
    id: "sci-11-12",
    category: "Class 11–12 Science",
    board: ["Maharashtra State Board", "CBSE"],
    classLevel: "Classes 11 & 12",
    title: "Class 11–12 Science Board Mastery",
    shortDesc: "Focused Physics, Chemistry, Mathematics, and Biology coaching tailored to score top marks in Higher Secondary Board Exams.",
    modes: ["Offline Classroom", "Recorded Lectures", "Hybrid"],
    duration: "[1 or 2 Academic Years]",
    fee: "[Fee Structure Available on Enquiry]",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
    outcomes: [
      "In-depth textbook & numerical problem-solving sessions",
      "Practical exam guidance and board answer-writing workshops",
      "Regular parent-teacher performance reviews"
    ],
    whoShouldJoin: "Class 11 and 12 Science students aiming for strong board percentages and seamless university admissions."
  },
  {
    id: "jee-prep",
    category: "JEE",
    board: ["CBSE", "Maharashtra State Board", "ICSE"],
    classLevel: "Classes 11, 12 & Repeaters",
    title: "IIT-JEE (Main & Advanced) Programme",
    shortDesc: "Rigorous engineering entrance preparation combining concept building, speed drills, and full-length CBT mock tests.",
    modes: ["Offline Classroom", "Online Live", "Hybrid"],
    duration: "[1 Year / 2 Year Integrated]",
    fee: "[Fee Structure Available on Enquiry]",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
    subjects: ["Physics (Mechanics to Modern)", "Chemistry (Physical, Organic, Inorganic)", "Advanced Mathematics"],
    outcomes: [
      "Weekly JEE-pattern mock tests with detailed error analysis",
      "Dedicated doubt-clearing counters and mentorship",
      "Comprehensive printed & digital DPPs (Daily Practice Problems)"
    ],
    whoShouldJoin: "Aspiring engineers targeting IITs, NITs, IIITs, and top engineering institutes across India."
  },
  {
    id: "neet-prep",
    category: "NEET",
    board: ["CBSE", "Maharashtra State Board"],
    classLevel: "Classes 11, 12 & Repeaters",
    title: "NEET-UG Medical Entrance Coaching",
    shortDesc: "NCERT-centric intensive preparation for Physics, Chemistry, and Biology with continuous test series and accuracy tracking.",
    modes: ["Offline Classroom", "Online Live", "Hybrid"],
    duration: "[1 Year / 2 Year Integrated]",
    fee: "[Fee Structure Available on Enquiry]",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    subjects: ["Biology (Botany & Zoology)", "Physics", "Chemistry"],
    outcomes: [
      "Line-by-line NCERT mastery with high-yield revision notes",
      "OMR-based Grand Tests simulating real NEET environment",
      "Individual time-management and negative-marking control strategy"
    ],
    whoShouldJoin: "Medical aspirants preparing for MBBS, BDS, and allied health science entrance examinations."
  },
  {
    id: "mht-cet",
    category: "MHT-CET",
    board: ["Maharashtra State Board"],
    classLevel: "Class 12 & Droppers",
    title: "MHT-CET Engineering & Pharmacy",
    shortDesc: "Targeted speed and accuracy coaching specifically aligned with the Maharashtra State Board textbook and CET exam pattern.",
    modes: ["Offline Classroom", "Online Live", "Recorded Lectures"],
    duration: "[6 Months / 1 Year]",
    fee: "[Fee Structure Available on Enquiry]",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    subjects: ["Physics", "Chemistry", "Mathematics / Biology"],
    outcomes: [
      "High-frequency MCQ drills with shortcut techniques",
      "Full-length online CBT mock tests with instant rank predictor",
      "Focused revision of Class 11 & 12 weightage chapters"
    ],
    whoShouldJoin: "Students aiming for top engineering and pharmacy colleges in Maharashtra including COEP, VJTI, and PICT."
  },
  {
    id: "integrated-prog",
    category: "Integrated",
    board: ["Maharashtra State Board", "CBSE"],
    classLevel: "Classes 11 & 12",
    title: "Integrated Board + JEE / NEET / CET",
    shortDesc: "A synchronized dual-track programme that harmonizes school board preparation with competitive exam mastery under one roof.",
    modes: ["Offline Classroom", "Hybrid"],
    duration: "[2 Academic Years]",
    fee: "[Fee Structure Available on Enquiry]",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    subjects: ["Board PCMB", "Competitive Entrance Modules", "Aptitude & Test Strategy"],
    outcomes: [
      "Zero syllabus duplication between board and entrance prep",
      "Single unified academic calendar and stress-free schedule",
      "End-to-end mentorship from foundation to counselling"
    ],
    whoShouldJoin: "Focused students who want seamless daily coordination between board studies and entrance exam coaching."
  }
];

const UPCOMING_BATCHES = [
  { id: 1, course: "Foundation (8th–10th)", class: "Class 10", batchName: "Morning Scholars A1", startDate: "[DD Month 2027 — TBC]", mode: "Offline Classroom", seats: "[Limited Seats]" },
  { id: 2, course: "IIT-JEE (Main & Adv)", class: "Class 11", batchName: "Apex JEE 2027–29", startDate: "[DD Month 2027 — TBC]", mode: "Hybrid", seats: "[Limited Seats]" },
  { id: 3, course: "NEET-UG", class: "Class 12", batchName: "Target NEET Morning", startDate: "[DD Month 2027 — TBC]", mode: "Offline Classroom", seats: "[Limited Seats]" },
  { id: 4, course: "MHT-CET", class: "Class 12", batchName: "CET Rank Booster", startDate: "[DD Month 2027 — TBC]", mode: "Online Live + Recorded", seats: "[Open]" },
];

const FACULTY_DATA = [
  { id: 1, name: "[Faculty Name Placeholder]", subject: "Physics", qualification: "M.Sc. Physics / B.Tech (Placeholder)", exp: "[XX]+ Years Experience", bio: "Specializes in simplifying complex mechanics and electromagnetism concepts through visual problem-solving.", initials: "FP" },
  { id: 2, name: "[Faculty Name Placeholder]", subject: "Mathematics", qualification: "M.Sc. Mathematics (Placeholder)", exp: "[XX]+ Years Experience", bio: "Dedicated to building speed, logical clarity, and strong analytical techniques for board and JEE aspirants.", initials: "FM" },
  { id: 3, name: "[Faculty Name Placeholder]", subject: "Chemistry", qualification: "M.Sc. Organic Chemistry (Placeholder)", exp: "[XX]+ Years Experience", bio: "Focuses on reaction mechanisms, NCERT mastery, and structured memory techniques for NEET & CET.", initials: "FC" },
  { id: 4, name: "[Faculty Name Placeholder]", subject: "Biology", qualification: "M.Sc. Botany / Zoology (Placeholder)", exp: "[XX]+ Years Experience", bio: "Guides medical aspirants with diagram-based learning, conceptual clarity, and rigorous revision tests.", initials: "FB" },
];

const RESULTS_PLACEHOLDERS = [
  { id: 1, name: "[Student Name Placeholder]", exam: "Class 12 HSC Board", achievement: "[XX.X]% Aggregate", badge: "Preview Placeholder" },
  { id: 2, name: "[Student Name Placeholder]", exam: "JEE Main", achievement: "[XX.XX] Percentile", badge: "Preview Placeholder" },
  { id: 3, name: "[Student Name Placeholder]", exam: "NEET-UG", achievement: "[XXX / 720] Score", badge: "Preview Placeholder" },
  { id: 4, name: "[Student Name Placeholder]", exam: "MHT-CET", achievement: "[XX.XX] Percentile", badge: "Preview Placeholder" },
];

const GALLERY_ITEMS = [
  { id: 1, category: "Classrooms", title: "Modern Digital Classroom — Dighi Campus", url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80" },
  { id: 2, category: "Teaching", title: "Interactive Problem-Solving Session", url: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80" },
  { id: 3, category: "Activities", title: "Collaborative Peer Study & Doubt Clearing", url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80" },
  { id: 4, category: "Events", title: "Annual Academic Orientation & Seminar", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80" },
  { id: 5, category: "Teaching", title: "Guided Lab & Practical Preparation", url: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=900&q=80" },
  { id: 6, category: "Classrooms", title: "Focused Quiet Reading & Study Zone", url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80" },
];

const FAQ_DATA = [
  { q: "Which boards and classes are covered at Creative Classes?", a: "We offer coaching for Maharashtra State Board, CBSE, and ICSE students from Classes 8 to 12, along with dedicated preparation for JEE, NEET, and MHT-CET." },
  { q: "What learning modes are available?", a: "Students can choose between Offline Classroom sessions at our Dighi, Pune campus, Live Online classes, Recorded Lectures for flexible revision, or a Hybrid programme combining both." },
  { q: "Are scholarships available for new admissions?", a: "Yes. Merit-based scholarships are offered through our Scholarship Entrance Test. You can register directly via the Scholarship Enquiry form." },
  { q: "How can parents track student attendance and test performance?", a: "Through our Student & Parent Portal, you can view real-time attendance, upcoming timetables, exam marks, and downloadable performance reports." },
  { q: "Is printed study material provided?", a: "Yes, every enrolled student receives structured chapter-wise study notes, Daily Practice Problems (DPPs), and access to our digital resource library." },
  { q: "How do I enrol or pay fees online?", a: "Click 'Enquire Now' or 'Online Admission' on any course page. Once submitted, you can select your preferred batch and complete registration seamlessly." },
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Portal State
  const [activePortal, setActivePortal] = useState('public'); // 'public' | 'student' | 'teacher' | 'admin'
  const [activeView, setActiveView] = useState('home'); // public pages
  const [selectedCourseId, setSelectedCourseId] = useState(COURSES_DATA[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false);
  const [portalModalOpen, setPortalModalOpen] = useState(false);

  // Dynamic CMS state shared between Admin Dashboard & Public Site
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [tickerIndex, setTickerIndex] = useState(0);

  // Interactive Filters & Modals
  const [courseFilter, setCourseFilter] = useState('All');
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [careerModalJob, setCareerModalJob] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, activePortal]);

  // Inject Google Fonts (Plus Jakarta Sans & Inter)
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Rotate announcement ticker
  useEffect(() => {
    if (announcements.length === 0) return;
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [announcements.length]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const navigateTo = (view, courseId = null) => {
    setActivePortal('public');
    setActiveView(view);
    if (courseId) setSelectedCourseId(courseId);
    setMobileMenuOpen(false);
    setCoursesDropdownOpen(false);
  };

  const openCourseDetail = (courseId) => {
    setSelectedCourseId(courseId);
    setActivePortal('public');
    setActiveView('course-detail');
  };

  const selectedCourse = useMemo(
    () => COURSES_DATA.find((c) => c.id === selectedCourseId) || COURSES_DATA[0],
    [selectedCourseId]
  );

  // Brand Styling Helper
  const fontHeading = { fontFamily: "'Plus Jakarta Sans', sans-serif" };
  const fontBody = { fontFamily: "'Inter', sans-serif" };

  // ============================================================================
  // SHARED UI COMPONENTS
  // ============================================================================

  const BrandLogo = ({ light = false }) => (
    <button
      onClick={() => navigateTo('home')}
      className="flex items-center gap-2.5 text-left group focus:outline-none"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-lg shadow-sm transition-transform group-hover:scale-105 ${light ? 'bg-[#F47B35] text-white' : 'bg-[#142B4A] text-white'}`}>
        CC
      </div>
      <div>
        <div className={`font-extrabold text-lg leading-none tracking-tight ${light ? 'text-white' : 'text-[#142B4A]'}`} style={fontHeading}>
          Creative <span className="text-[#F47B35]">Classes</span>
        </div>
        <div className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${light ? 'text-slate-300' : 'text-[#687386]'}`}>
          Dighi, Pune
        </div>
      </div>
    </button>
  );

  const PlaceholderBadge = ({ label = "Preview Placeholder" }) => (
    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/80">
      <Sparkles className="w-2.5 h-2.5" /> {label}
    </span>
  );

  // ============================================================================
  // PORTAL SWITCHER MODAL
  // ============================================================================

  const PortalSwitcherModal = () => {
    if (!portalModalOpen) return null;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B4A]/60 backdrop-blur-sm p-4">
        <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="bg-[#142B4A] px-6 py-5 flex items-center justify-between text-white">
            <div>
              <h3 className="text-xl font-bold" style={fontHeading}>Creative Classes Portal Preview</h3>
              <p className="text-slate-300 text-xs mt-1">Select a role to preview the authenticated dashboard experience.</p>
            </div>
            <button onClick={() => setPortalModalOpen(false)} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 grid sm:grid-cols-3 gap-4">
            {[
              { id: 'student', title: 'Student Portal', desc: 'Courses, timetable, attendance, live classes, fees & results.', icon: GraduationCap, color: 'bg-blue-50 text-[#142B4A] border-blue-100' },
              { id: 'teacher', title: 'Teacher Portal', desc: 'My batches, attendance marker, homework, lectures & marks.', icon: Users, color: 'bg-orange-50 text-[#F47B35] border-orange-100' },
              { id: 'admin', title: 'Admin Portal', desc: 'Analytics, admissions, CMS ticker editor, fees & staff.', icon: ShieldCheck, color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePortal(p.id);
                    setPortalModalOpen(false);
                    showToast(`Switched to ${p.title} preview`);
                  }}
                  className="text-left p-5 rounded-xl border border-slate-200 hover:border-[#F47B35] hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center border mb-4 ${p.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-[#142B4A] group-hover:text-[#F47B35] transition-colors" style={fontHeading}>{p.title}</h4>
                    <p className="text-xs text-[#687386] mt-1.5 leading-relaxed">{p.desc}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#142B4A] group-hover:text-[#F47B35]">
                    Enter Dashboard <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
          <div className="px-6 py-3 bg-[#F3F6FA] border-t border-slate-200/70 flex items-center justify-between text-xs text-[#687386]">
            <span>No password required for this interactive UI preview.</span>
            <button onClick={() => setPortalModalOpen(false)} className="font-semibold text-[#142B4A] hover:underline">Cancel</button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // DASHBOARD PORTALS (STUDENT, TEACHER, ADMIN)
  // ============================================================================

  const StudentDashboard = () => {
    const [tab, setTab] = useState('Overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navItems = [
      { id: 'Overview', icon: LayoutDashboard },
      { id: 'My Courses', icon: BookOpen },
      { id: 'My Batches', icon: Layers },
      { id: 'Timetable', icon: Calendar },
      { id: 'Attendance', icon: UserCheck },
      { id: 'Study Materials', icon: FileText },
      { id: 'Homework', icon: ClipboardCheck },
      { id: 'Recorded Lectures', icon: Video },
      { id: 'Live Classes', icon: Laptop },
      { id: 'Exams', icon: Clock },
      { id: 'Results', icon: Award },
      { id: 'Performance', icon: TrendingUp },
      { id: 'Fees & Receipts', icon: CreditCard },
      { id: 'Notifications', icon: Bell },
    ];

    return (
      <div className="min-h-screen bg-[#F3F6FA] flex" style={fontBody}>
        {/* Sidebar */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#142B4A] text-white transform transition-transform duration-200 lg:translate-x-0 lg:static flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <BrandLogo light />
            <button className="lg:hidden p-1 text-slate-300" onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          <div className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Student Portal</div>
          <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => { setTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === item.id ? 'bg-[#F47B35] text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.id}</span>
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-white/10">
            <button onClick={() => setActivePortal('public')} className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
              <LogOut className="w-4 h-4" /> Back to Website
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-2 rounded-lg text-[#142B4A] hover:bg-slate-100" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold text-[#142B4A]" style={fontHeading}>{tab}</h1>
              <PlaceholderBadge label="Student Preview" />
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setPortalModalOpen(true)} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-[#142B4A] hover:bg-slate-50">
                Switch Portal
              </button>
              <div className="w-9 h-9 rounded-full bg-[#142B4A] text-white flex items-center justify-center font-bold text-xs">ST</div>
            </div>
          </header>

          <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            {/* Summary KPIs */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Attendance Rate', value: '92%', sub: 'This Month (Placeholder)', icon: UserCheck, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Active Courses', value: '2', sub: 'Class 12 + MHT-CET', icon: BookOpen, color: 'text-[#142B4A] bg-blue-50' },
                { label: 'Upcoming Exams', value: '3', sub: 'Next: Physics Unit Test', icon: Clock, color: 'text-[#F47B35] bg-orange-50' },
                { label: 'Fee Status', value: 'Paid', sub: 'Term 1 Receipt Ready', icon: CreditCard, color: 'text-indigo-600 bg-indigo-50' },
              ].map((kpi, i) => {
                const Icon = kpi.icon;
                return (
                  <div key={i} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#687386]">{kpi.label}</p>
                      <p className="text-2xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>{kpi.value}</p>
                      <p className="text-[11px] text-[#687386] mt-1">{kpi.sub}</p>
                    </div>
                    <div className={`p-2.5 rounded-xl ${kpi.color}`}><Icon className="w-5 h-5" /></div>
                  </div>
                );
              })}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Upcoming Live Class Card */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
                <div className="bg-[#142B4A] p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider bg-[#F47B35] px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Live Class Next
                    </span>
                    <h3 className="text-lg font-bold mt-2" style={fontHeading}>Physics: Electrostatics & Gauss's Law</h3>
                    <p className="text-slate-300 text-xs mt-1">Batch: Apex 12th Science • Today, 5:30 PM – 7:00 PM</p>
                  </div>
                  <button onClick={() => showToast('Opening live classroom stream preview...')} className="px-4 py-2.5 rounded-lg bg-[#F47B35] hover:bg-[#e06a25] text-white text-sm font-semibold inline-flex items-center gap-2 shrink-0">
                    <Video className="w-4 h-4" /> Join Live Class
                  </button>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-[#142B4A] text-sm mb-3" style={fontHeading}>Weekly Timetable Preview</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-[#F3F6FA] text-[#687386] text-xs uppercase">
                        <tr>
                          <th className="py-2.5 px-3 rounded-l-lg">Day</th>
                          <th className="py-2.5 px-3">Subject</th>
                          <th className="py-2.5 px-3">Time</th>
                          <th className="py-2.5 px-3 rounded-r-lg">Mode</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[#202B3C]">
                        <tr><td className="py-2.5 px-3 font-medium">Mon, Wed</td><td className="py-2.5 px-3">Physics</td><td className="py-2.5 px-3">5:30 PM</td><td className="py-2.5 px-3"><span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-[#142B4A]">Hybrid</span></td></tr>
                        <tr><td className="py-2.5 px-3 font-medium">Tue, Thu</td><td className="py-2.5 px-3">Mathematics</td><td className="py-2.5 px-3">5:30 PM</td><td className="py-2.5 px-3"><span className="text-xs px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">Offline</span></td></tr>
                        <tr><td className="py-2.5 px-3 font-medium">Fri, Sat</td><td className="py-2.5 px-3">Chemistry</td><td className="py-2.5 px-3">6:00 PM</td><td className="py-2.5 px-3"><span className="text-xs px-2 py-0.5 rounded bg-orange-50 text-[#F47B35]">Online Live</span></td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Attendance & Fee Receipt */}
              <div className="space-y-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <h4 className="font-bold text-[#142B4A] text-sm mb-3" style={fontHeading}>Subject-wise Attendance</h4>
                  <div className="space-y-3">
                    {[
                      { s: 'Physics', pct: 95 },
                      { s: 'Mathematics', pct: 90 },
                      { s: 'Chemistry', pct: 88 },
                    ].map((a) => (
                      <div key={a.s}>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span className="text-[#202B3C]">{a.s}</span>
                          <span className="text-[#142B4A] font-bold">{a.pct}%</span>
                        </div>
                        <div className="h-2 bg-[#F3F6FA] rounded-full overflow-hidden">
                          <div className="h-full bg-[#142B4A] rounded-full" style={{ width: `${a.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <h4 className="font-bold text-[#142B4A] text-sm mb-2" style={fontHeading}>Fee Receipt Preview</h4>
                  <p className="text-xs text-[#687386] mb-4">Academic Year 2027–28 • Term 1 Installment Paid</p>
                  <button onClick={() => showToast('Downloading sample PDF receipt...')} className="w-full py-2.5 px-4 rounded-lg border border-[#142B4A] text-[#142B4A] hover:bg-[#142B4A] hover:text-white transition-colors text-xs font-semibold flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" /> Download Sample Receipt
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  };

  const TeacherDashboard = () => {
    const [tab, setTab] = useState('My Batches');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [attendance, setAttendance] = useState([
      { id: 1, name: '[Student 01 — Placeholder]', roll: 'CC-101', present: true },
      { id: 2, name: '[Student 02 — Placeholder]', roll: 'CC-102', present: true },
      { id: 3, name: '[Student 03 — Placeholder]', roll: 'CC-103', present: false },
      { id: 4, name: '[Student 04 — Placeholder]', roll: 'CC-104', present: true },
    ]);

    const toggleAttendance = (id) => {
      setAttendance((prev) => prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s)));
    };

    const navItems = [
      { id: 'My Batches', icon: Layers },
      { id: 'My Students', icon: Users },
      { id: 'Timetable', icon: Calendar },
      { id: 'Attendance', icon: UserCheck },
      { id: 'Study Materials', icon: FileText },
      { id: 'Homework', icon: ClipboardCheck },
      { id: 'Recorded Lectures', icon: Video },
      { id: 'Live Classes', icon: Laptop },
      { id: 'Exams', icon: Clock },
      { id: 'Marks', icon: Award },
      { id: 'Performance Reports', icon: BarChart3 },
    ];

    return (
      <div className="min-h-screen bg-[#F3F6FA] flex" style={fontBody}>
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#142B4A] text-white transform transition-transform duration-200 lg:translate-x-0 lg:static flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <BrandLogo light />
            <button className="lg:hidden p-1 text-slate-300" onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          <div className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Teacher Portal</div>
          <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => { setTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === item.id ? 'bg-[#F47B35] text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.id}</span>
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-white/10">
            <button onClick={() => setActivePortal('public')} className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
              <LogOut className="w-4 h-4" /> Back to Website
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-2 rounded-lg text-[#142B4A] hover:bg-slate-100" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold text-[#142B4A]" style={fontHeading}>{tab}</h1>
              <PlaceholderBadge label="Teacher Preview" />
            </div>
            <button onClick={() => setPortalModalOpen(true)} className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-[#142B4A] hover:bg-slate-50">
              Switch Portal
            </button>
          </header>

          <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'Assigned Batches', value: '4', sub: 'Classes 10, 11, 12 & CET' },
                { label: 'Total Students', value: '[XX]', sub: 'Active enrollments' },
                { label: 'Pending Submissions', value: '12', sub: 'Homework & DPPs' },
              ].map((k, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <p className="text-xs font-medium text-[#687386]">{k.label}</p>
                  <p className="text-2xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>{k.value}</p>
                  <p className="text-xs text-[#687386] mt-1">{k.sub}</p>
                </div>
              ))}
            </div>

            {/* Interactive Attendance Marker */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-[#142B4A]" style={fontHeading}>Quick Attendance Marker (Interactive)</h3>
                  <p className="text-xs text-[#687386]">Batch: Apex JEE 2027–29 • Click Present / Absent to toggle status</p>
                </div>
                <button onClick={() => showToast('Attendance saved successfully (preview)!')} className="px-4 py-2 rounded-lg bg-[#F47B35] text-white text-xs font-semibold hover:bg-[#e06a25]">
                  Save Attendance
                </button>
              </div>
              <div className="divide-y divide-slate-100">
                {attendance.map((s) => (
                  <div key={s.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-sm text-[#142B4A]">{s.name}</div>
                      <div className="text-xs text-[#687386]">Roll No: {s.roll}</div>
                    </div>
                    <button
                      onClick={() => toggleAttendance(s.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${s.present ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}
                    >
                      {s.present ? '✓ Present' : '✕ Absent'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  };

  const AdminDashboard = () => {
    const [tab, setTab] = useState('Overview');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [newTicker, setNewTicker] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const navItems = [
      { id: 'Overview', icon: LayoutDashboard },
      { id: 'Students', icon: GraduationCap },
      { id: 'Teachers', icon: Users },
      { id: 'Courses', icon: BookOpen },
      { id: 'Integrated Programmes', icon: Layers },
      { id: 'Batches', icon: Calendar },
      { id: 'Admissions', icon: UserCheck },
      { id: 'Fees', icon: CreditCard },
      { id: 'Payments', icon: CreditCard },
      { id: 'Attendance', icon: ClipboardCheck },
      { id: 'Study Materials', icon: FileText },
      { id: 'Exams', icon: Clock },
      { id: 'Results', icon: Award },
      { id: 'Notifications', icon: Bell },
      { id: 'Careers', icon: Briefcase },
      { id: 'Reports', icon: BarChart3 },
      { id: 'Website CMS', icon: Globe },
      { id: 'Settings', icon: Settings },
    ];

    const addAnnouncement = (e) => {
      e.preventDefault();
      if (!newTicker.trim()) return;
      setAnnouncements((prev) => [newTicker.trim(), ...prev]);
      setNewTicker('');
      showToast('Announcement added to live public website ticker!');
    };

    const admissionsSample = [
      { id: 'ADM-201', student: '[Applicant Name 1]', course: 'IIT-JEE Programme', mode: 'Offline', status: 'Confirmed' },
      { id: 'ADM-202', student: '[Applicant Name 2]', course: 'Foundation Class 10', mode: 'Hybrid', status: 'Pending Fee' },
      { id: 'ADM-203', student: '[Applicant Name 3]', course: 'NEET-UG Coaching', mode: 'Online Live', status: 'Confirmed' },
    ].filter((row) => row.student.toLowerCase().includes(searchQuery.toLowerCase()) || row.course.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
      <div className="min-h-screen bg-[#F3F6FA] flex" style={fontBody}>
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#142B4A] text-white transform transition-transform duration-200 lg:translate-x-0 lg:static flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <BrandLogo light />
            <button className="lg:hidden p-1 text-slate-300" onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          <div className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Admin Portal</div>
          <nav className="flex-1 overflow-y-auto px-3 space-y-1 pb-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => { setTab(item.id); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${tab === item.id ? 'bg-[#F47B35] text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.id}</span>
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-white/10">
            <button onClick={() => setActivePortal('public')} className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
              <LogOut className="w-4 h-4" /> Back to Website
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-3">
              <button className="lg:hidden p-2 rounded-lg text-[#142B4A] hover:bg-slate-100" onClick={() => setSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold text-[#142B4A]" style={fontHeading}>{tab}</h1>
              <PlaceholderBadge label="Admin Preview" />
            </div>
            <button onClick={() => setPortalModalOpen(true)} className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-[#142B4A] hover:bg-slate-50">
              Switch Portal
            </button>
          </header>

          <main className="p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Students', value: '[XXX]+', sub: 'Across all batches' },
                { label: 'New Admissions', value: '[XX]', sub: 'This month' },
                { label: 'Fee Collection', value: '₹[X.XL]', sub: 'Preview placeholder' },
                { label: 'Active Faculty', value: '[XX]', sub: 'Full-time & visiting' },
              ].map((k, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                  <p className="text-xs font-medium text-[#687386]">{k.label}</p>
                  <p className="text-2xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>{k.value}</p>
                  <p className="text-xs text-[#687386] mt-1">{k.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* SVG Trend Chart */}
              <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-[#142B4A]" style={fontHeading}>Enrollment Growth Trend (Illustrative)</h3>
                    <p className="text-xs text-[#687386]">Monthly admissions trajectory preview</p>
                  </div>
                  <PlaceholderBadge label="Mock Chart" />
                </div>
                <div className="h-52 w-full">
                  <svg viewBox="0 0 600 180" className="w-full h-full">
                    <defs>
                      <linearGradient id="navyGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#142B4A" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#142B4A" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line x1="20" y1="150" x2="580" y2="150" stroke="#e2e8f0" strokeWidth="1" />
                    <line x1="20" y1="100" x2="580" y2="100" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <line x1="20" y1="50" x2="580" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                    <path d="M 30 130 L 120 110 L 210 118 L 300 75 L 390 82 L 480 45 L 570 30 L 570 150 L 30 150 Z" fill="url(#navyGrad)" />
                    <polyline fill="none" stroke="#142B4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" points="30,130 120,110 210,118 300,75 390,82 480,45 570,30" />
                    {[[30,130],[120,110],[210,118],[300,75],[390,82],[480,45],[570,30]].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="5" fill="#F47B35" stroke="#fff" strokeWidth="2" />
                    ))}
                  </svg>
                </div>
              </div>

              {/* Live Website CMS Ticker Editor */}
              <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm">
                <h3 className="font-bold text-[#142B4A]" style={fontHeading}>Website Announcement Ticker CMS</h3>
                <p className="text-xs text-[#687386] mt-1 mb-4">Updates reflect immediately on the public website top bar.</p>
                <form onSubmit={addAnnouncement} className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={newTicker}
                    onChange={(e) => setNewTicker(e.target.value)}
                    placeholder="Add new announcement..."
                    className="flex-1 text-xs px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#F47B35]"
                  />
                  <button type="submit" className="px-3 py-2 rounded-lg bg-[#F47B35] text-white text-xs font-semibold hover:bg-[#e06a25]">
                    <Plus className="w-4 h-4" />
                  </button>
                </form>
                <ul className="space-y-2 max-h-40 overflow-y-auto">
                  {announcements.map((a, idx) => (
                    <li key={idx} className="text-xs p-2.5 rounded-lg bg-[#F3F6FA] flex items-center justify-between gap-2">
                      <span className="text-[#202B3C] truncate">{a}</span>
                      <button
                        onClick={() => setAnnouncements((prev) => prev.filter((_, i) => i !== idx))}
                        className="text-rose-500 hover:text-rose-700 shrink-0"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Admissions Table */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-bold text-[#142B4A]" style={fontHeading}>Recent Admissions</h3>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#687386] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search applicant or course..."
                    className="pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-[#F47B35]"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F3F6FA] text-[#687386] text-xs uppercase">
                    <tr>
                      <th className="py-3 px-5">ID</th>
                      <th className="py-3 px-5">Applicant</th>
                      <th className="py-3 px-5">Course</th>
                      <th className="py-3 px-5">Mode</th>
                      <th className="py-3 px-5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {admissionsSample.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70">
                        <td className="py-3 px-5 font-semibold text-[#142B4A]">{row.id}</td>
                        <td className="py-3 px-5 text-[#202B3C]">{row.student}</td>
                        <td className="py-3 px-5 text-[#687386]">{row.course}</td>
                        <td className="py-3 px-5 text-[#687386]">{row.mode}</td>
                        <td className="py-3 px-5">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${row.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  };

  // ============================================================================
  // PUBLIC WEBSITE — SHARED HEADER & FOOTER
  // ============================================================================

  const PublicHeader = () => (
    <>
      {/* Announcement Ticker */}
      <div className="bg-[#142B4A] text-white text-xs py-2 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="bg-[#F47B35] text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded shrink-0">Notice</span>
            <div className="overflow-hidden flex-1 min-w-0">
              <div className="animate-marquee font-medium whitespace-nowrap">
                {[...announcements, ...announcements].map((item, idx) => (
                  <span key={idx} className="inline-flex items-center mr-10">
                    {item}
                    <span className="ml-10 text-[#F47B35]">•</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <button
            onClick={() => navigateTo('admission')}
            className="hidden sm:inline-flex items-center gap-1 text-[#F47B35] font-semibold hover:underline shrink-0"
          >
            Register Now <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-3 flex items-center justify-between gap-4">
          <BrandLogo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#202B3C]">
            <button onClick={() => navigateTo('home')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'home' ? 'text-[#F47B35] font-semibold' : ''}`}>Home</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'about' ? 'text-[#F47B35] font-semibold' : ''}`}>About Us</button>
            
            {/* Courses Dropdown */}
            <div className="relative" onMouseEnter={() => setCoursesDropdownOpen(true)} onMouseLeave={() => setCoursesDropdownOpen(false)}>
              <button
                onClick={() => navigateTo('courses')}
                className={`flex items-center gap-1 hover:text-[#F47B35] transition-colors py-2 ${['courses', 'course-detail'].includes(activeView) ? 'text-[#F47B35] font-semibold' : ''}`}
              >
                Courses <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {coursesDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50">
                  {COURSES_DATA.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => openCourseDetail(c.id)}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-[#F3F6FA] hover:text-[#F47B35] transition-colors flex items-center justify-between"
                    >
                      <span className="font-medium text-[#202B3C]">{c.category}</span>
                      <ChevronRight className="w-3 h-3 text-slate-400" />
                    </button>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1 px-4">
                    <button onClick={() => navigateTo('courses')} className="text-xs font-semibold text-[#142B4A] hover:text-[#F47B35] py-1">
                      View All Courses →
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => navigateTo('results')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'results' ? 'text-[#F47B35] font-semibold' : ''}`}>Results</button>
            <button onClick={() => navigateTo('faculty')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'faculty' ? 'text-[#F47B35] font-semibold' : ''}`}>Faculty</button>
            <button onClick={() => navigateTo('gallery')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'gallery' ? 'text-[#F47B35] font-semibold' : ''}`}>Gallery</button>
            <button onClick={() => navigateTo('careers')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'careers' ? 'text-[#F47B35] font-semibold' : ''}`}>Careers</button>
            <button onClick={() => navigateTo('contact')} className={`hover:text-[#F47B35] transition-colors ${activeView === 'contact' ? 'text-[#F47B35] font-semibold' : ''}`}>Contact</button>
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setPortalModalOpen(true)}
              className="px-4 py-2 rounded-lg text-xs font-semibold border border-[#142B4A]/20 text-[#142B4A] hover:border-[#142B4A] hover:bg-[#F3F6FA] transition-colors flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" /> Student Login
            </button>
            <button
              onClick={() => navigateTo('admission')}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#F47B35] text-white hover:bg-[#e06a25] shadow-sm transition-colors"
            >
              Enquire Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-[#142B4A] hover:bg-[#F3F6FA]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2 shadow-lg">
            {['home', 'about', 'courses', 'results', 'faculty', 'gallery', 'careers', 'contact', 'scholarship', 'faq'].map((v) => (
              <button
                key={v}
                onClick={() => navigateTo(v)}
                className="block w-full text-left py-2 px-3 rounded-lg text-sm font-medium capitalize text-[#202B3C] hover:bg-[#F3F6FA] hover:text-[#F47B35]"
              >
                {v === 'about' ? 'About Us' : v === 'faq' ? 'FAQ' : v}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button onClick={() => { setMobileMenuOpen(false); setPortalModalOpen(true); }} className="w-full py-2.5 rounded-lg border border-[#142B4A] text-[#142B4A] text-sm font-semibold">
                Student / Staff Portal Preview
              </button>
              <button onClick={() => navigateTo('admission')} className="w-full py-2.5 rounded-lg bg-[#F47B35] text-white text-sm font-semibold">
                Enquire Now
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );

  const PublicFooter = () => (
    <footer className="bg-[#142B4A] text-slate-300 pt-14 pb-8" style={fontBody}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
        <div>
          <BrandLogo light />
          <p className="text-sm text-slate-300/90 mt-4 leading-relaxed">
            Quality coaching, expert guidance, and result-oriented learning for school students (Classes 8–12) and competitive exam aspirants (JEE, NEET, MHT-CET) in Dighi, Pune.
          </p>
          <div className="mt-4">
            <button onClick={() => setPortalModalOpen(true)} className="text-xs font-semibold text-[#F47B35] hover:underline flex items-center gap-1">
              Launch Portal Preview (Admin / Teacher / Student) →
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4" style={fontHeading}>Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ['About Us', 'about'], ['Courses', 'courses'], ['Results & Toppers', 'results'],
              ['Faculty', 'faculty'], ['Gallery', 'gallery'], ['Careers', 'careers'],
              ['Scholarships', 'scholarship'], ['FAQ', 'faq']
            ].map(([label, view]) => (
              <li key={view}>
                <button onClick={() => navigateTo(view)} className="hover:text-[#F47B35] transition-colors">{label}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4" style={fontHeading}>Our Programmes</h4>
          <ul className="space-y-2.5 text-sm">
            {COURSES_DATA.map((c) => (
              <li key={c.id}>
                <button onClick={() => openCourseDetail(c.id)} className="hover:text-[#F47B35] transition-colors text-left">{c.category}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm mb-4" style={fontHeading}>Contact & Campus</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F47B35] shrink-0 mt-0.5" />
              <span>Dighi, Pune, Maharashtra, India<br /><span className="text-xs text-slate-400">(Exact street address placeholder)</span></span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#F47B35] shrink-0" />
              <span>+91 [XXXXXXXXXX]</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#F47B35] shrink-0" />
              <span>info@creativeclasses.in</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Creative Classes, Dighi, Pune. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <button onClick={() => navigateTo('privacy')} className="hover:text-white">Privacy Policy</button>
          <button onClick={() => navigateTo('terms')} className="hover:text-white">Terms & Conditions</button>
        </div>
      </div>
    </footer>
  );

  // ============================================================================
  // REUSABLE SECTIONS FOR HOME & SUBPAGES
  // ============================================================================

  const AdmissionFormComponent = ({ compact = false, defaultCourse = "" }) => {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
      name: '', phone: '', email: '', classLevel: 'Class 10', board: 'Maharashtra State Board',
      course: defaultCourse || 'Foundation School Coaching (8th–10th)', mode: 'Offline Classroom', message: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!formData.name || !formData.phone) {
        showToast('Please enter student name and phone number.');
        return;
      }
      setSubmitted(true);
      showToast('Enquiry submitted successfully! (Preview mode)');
    };

    if (submitted) {
      return (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-bold text-[#142B4A]" style={fontHeading}>Thank You, {formData.name}!</h4>
          <p className="text-sm text-[#687386] mt-2">
            Your enquiry for <strong>{formData.course}</strong> has been received in preview mode. Our academic counsellor at Dighi, Pune will reach out shortly.
          </p>
          <button onClick={() => setSubmitted(false)} className="mt-5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#142B4A] text-white hover:bg-[#1e3c66]">
            Submit Another Enquiry
          </button>
        </div>
      );
    }

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Student Name *</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Full name" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#F47B35]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Phone Number *</label>
            <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98XXXXXXXX" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#F47B35]" />
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Email Address</label>
            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="student@example.com" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#F47B35]" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Current Class</label>
            <select value={formData.classLevel} onChange={(e) => setFormData({ ...formData, classLevel: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#F47B35]">
              {['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Repeater / Dropper'].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Board</label>
            <select value={formData.board} onChange={(e) => setFormData({ ...formData, board: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#F47B35]">
              {['Maharashtra State Board', 'CBSE', 'ICSE'].map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Preferred Learning Mode</label>
            <select value={formData.mode} onChange={(e) => setFormData({ ...formData, mode: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#F47B35]">
              {['Offline Classroom', 'Online Live Classes', 'Recorded Lectures', 'Hybrid Learning'].map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#142B4A] mb-1">Interested Course</label>
          <select value={formData.course} onChange={(e) => setFormData({ ...formData, course: e.target.value })} className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#F47B35]">
            {COURSES_DATA.map((c) => <option key={c.id}>{c.title}</option>)}
          </select>
        </div>
        {!compact && (
          <div>
            <label className="block text-xs font-semibold text-[#142B4A] mb-1">Additional Message / Query</label>
            <textarea rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Ask about batch timings, scholarships, or fees..." className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-[#F47B35]" />
          </div>
        )}
        <button type="submit" className="w-full py-3 rounded-xl bg-[#F47B35] hover:bg-[#e06a25] text-white font-semibold text-sm shadow-sm transition-colors">
          Submit Enquiry / Register Now
        </button>
      </form>
    );
  };

  // ============================================================================
  // PUBLIC PAGES
  // ============================================================================

  const HomePage = () => {
    const categories = ['All', 'School 8–10', 'Class 11–12 Science', 'JEE', 'NEET', 'MHT-CET', 'Integrated'];
    const filteredCourses = courseFilter === 'All' ? COURSES_DATA : COURSES_DATA.filter((c) => c.category === courseFilter);
    const filteredGallery = galleryFilter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === galleryFilter);

    return (
      <>
        {/* 1. HERO SECTION */}
        <section className="relative bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3F6FA] border border-slate-200 text-xs font-semibold text-[#142B4A]">
                <span className="w-2 h-2 rounded-full bg-[#F47B35]" /> Dighi, Pune • Admissions Open 2027–28
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#142B4A] leading-[1.12] tracking-tight" style={fontHeading}>
                Building Strong Foundations. <span className="text-[#F47B35]">Creating Bright Futures.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#687386] max-w-2xl leading-relaxed">
                Quality coaching, expert guidance and result-oriented learning for school students and competitive exam aspirants.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <button onClick={() => navigateTo('courses')} className="px-6 py-3.5 rounded-xl bg-[#F47B35] hover:bg-[#e06a25] text-white font-semibold text-sm shadow-sm transition-all flex items-center gap-2">
                  Explore Courses <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => navigateTo('admission')} className="px-6 py-3.5 rounded-xl border border-[#142B4A]/20 hover:border-[#142B4A] text-[#142B4A] font-semibold text-sm transition-all">
                  Enquire Now
                </button>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#687386]">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> State Board • CBSE • ICSE</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> Classes 8–12</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> JEE • NEET • MHT-CET</span>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 aspect-[4/3] bg-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80"
                  alt="Students learning in a modern classroom"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B4A]/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-xl p-3.5 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F47B35]/10 text-[#F47B35] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#142B4A]">Offline, Online Live & Hybrid</div>
                    <div className="text-[11px] text-[#687386]">Personal attention & regular mock assessments</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TRUST & ACHIEVEMENT STATISTICS */}
        <section className="bg-[#142B4A] text-white py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: '[XX]+', label: 'Students Guided' },
              { value: '[XX]%', label: 'Board Results' },
              { value: '[XX]+', label: 'Experienced Faculty' },
              { value: '[XX]+', label: 'Active Courses' },
            ].map((stat, idx) => (
              <div key={idx} className="p-3">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#F47B35]" style={fontHeading}>{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium mt-1">{stat.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">(Editable placeholder)</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. EXPLORE OUR COURSES */}
        <section className="py-16 lg:py-20 bg-[#F3F6FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Academic Programmes</span>
                <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Explore Our Courses</h2>
              </div>
              <button onClick={() => navigateTo('courses')} className="text-sm font-semibold text-[#142B4A] hover:text-[#F47B35] flex items-center gap-1">
                View Full Catalog <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCourseFilter(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${courseFilter === cat ? 'bg-[#142B4A] text-white shadow-sm' : 'bg-white text-[#202B3C] border border-slate-200 hover:border-[#F47B35]'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Course Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col group">
                  <div className="h-44 overflow-hidden relative bg-slate-100">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-3 left-3 bg-[#142B4A]/90 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">
                      {course.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-xs font-semibold text-[#F47B35] mb-1">{course.classLevel}</div>
                    <h3 className="text-lg font-bold text-[#142B4A] leading-snug" style={fontHeading}>{course.title}</h3>
                    <p className="text-xs text-[#687386] mt-2 leading-relaxed flex-1">{course.shortDesc}</p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {course.modes.map((m) => (
                        <span key={m} className="text-[10px] font-medium px-2 py-0.5 rounded bg-[#F3F6FA] text-[#202B3C]">{m}</span>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button onClick={() => openCourseDetail(course.id)} className="text-xs font-bold text-[#142B4A] hover:text-[#F47B35] flex items-center gap-1">
                        Explore Course <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => navigateTo('admission')} className="px-3.5 py-1.5 rounded-lg bg-[#F47B35] hover:bg-[#e06a25] text-white text-xs font-semibold">
                        Enquire
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHY CHOOSE CREATIVE CLASSES */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">The Creative Advantage</span>
              <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Why Choose Creative Classes</h2>
              <p className="text-sm text-[#687386] mt-2">Structured pedagogy designed to build confidence, clarity, and exam readiness.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { title: 'Experienced Faculty', desc: 'Dedicated subject experts guiding students step-by-step.', icon: Users },
                { title: 'Personal Attention', desc: 'Small batch sizes ensuring every doubt is addressed.', icon: UserCheck },
                { title: 'Concept-Based Teaching', desc: 'Deep clarity of fundamentals over rote memorization.', icon: BookOpen },
                { title: 'Regular Assessments', desc: 'Weekly unit tests and board/entrance mock exams.', icon: ClipboardCheck },
                { title: 'Study Materials', desc: 'Curated notes, DPPs, and structured question banks.', icon: FileText },
                { title: 'Performance Tracking', desc: 'Digital reports keeping students and parents informed.', icon: TrendingUp },
                { title: 'Academic Support', desc: 'Dedicated doubt-clearing and mentorship sessions.', icon: MessageSquare },
                { title: 'Competitive Exam Prep', desc: 'Integrated readiness for JEE, NEET, and MHT-CET.', icon: Award },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-5 rounded-2xl bg-[#F3F6FA] border border-slate-200/60 hover:border-[#F47B35]/50 hover:bg-white hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#F47B35] shadow-sm flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-[#142B4A] text-sm" style={fontHeading}>{item.title}</h3>
                    <p className="text-xs text-[#687386] mt-1.5 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. UPCOMING BATCHES */}
        <section className="py-16 bg-[#F3F6FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Batch Schedule</span>
                <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Upcoming Batches</h2>
              </div>
              <PlaceholderBadge label="Dynamic Dates Placeholder" />
            </div>
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#142B4A] text-white text-xs uppercase">
                    <tr>
                      <th className="py-3.5 px-5">Course</th>
                      <th className="py-3.5 px-5">Class</th>
                      <th className="py-3.5 px-5">Batch Name</th>
                      <th className="py-3.5 px-5">Start Date</th>
                      <th className="py-3.5 px-5">Mode</th>
                      <th className="py-3.5 px-5">Seats</th>
                      <th className="py-3.5 px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {UPCOMING_BATCHES.map((b) => (
                      <tr key={b.id} className="hover:bg-[#F3F6FA]/60">
                        <td className="py-4 px-5 font-bold text-[#142B4A]">{b.course}</td>
                        <td className="py-4 px-5 text-[#687386]">{b.class}</td>
                        <td className="py-4 px-5 text-[#202B3C] font-medium">{b.batchName}</td>
                        <td className="py-4 px-5 text-[#687386]">{b.startDate}</td>
                        <td className="py-4 px-5"><span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-[#142B4A] font-medium">{b.mode}</span></td>
                        <td className="py-4 px-5 text-xs font-semibold text-amber-700">{b.seats}</td>
                        <td className="py-4 px-5 text-right">
                          <button onClick={() => navigateTo('admission')} className="px-3.5 py-1.5 rounded-lg bg-[#F47B35] text-white text-xs font-semibold hover:bg-[#e06a25]">
                            Join / Enquire
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FACULTY & RESULTS */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
            {/* Faculty */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Expert Mentors</span>
                  <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Our Faculty</h2>
                </div>
                <button onClick={() => navigateTo('faculty')} className="text-sm font-semibold text-[#142B4A] hover:text-[#F47B35] flex items-center gap-1">
                  Meet All Faculty <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {FACULTY_DATA.map((f) => (
                  <div key={f.id} className="bg-[#F3F6FA] rounded-2xl p-5 border border-slate-200/70 text-center flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-[#142B4A] text-white font-extrabold text-xl flex items-center justify-center mb-4 shadow-sm" style={fontHeading}>
                      {f.initials}
                    </div>
                    <PlaceholderBadge label="Profile Placeholder" />
                    <h3 className="font-bold text-[#142B4A] text-sm mt-2" style={fontHeading}>{f.name}</h3>
                    <div className="text-xs font-semibold text-[#F47B35] mt-0.5">{f.subject}</div>
                    <div className="text-[11px] text-[#687386] mt-1">{f.qualification} • {f.exp}</div>
                    <p className="text-xs text-[#687386] mt-2.5 leading-relaxed">{f.bio}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Results */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Academic Excellence</span>
                  <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Results & Toppers Showcase</h2>
                </div>
                <PlaceholderBadge label="Verified Results Slot" />
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {RESULTS_PLACEHOLDERS.map((r) => (
                  <div key={r.id} className="bg-[#142B4A] text-white rounded-2xl p-6 text-center relative overflow-hidden">
                    <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-[#F47B35] flex items-center justify-center mx-auto mb-3">
                      <GraduationCap className="w-8 h-8 text-[#F47B35]" />
                    </div>
                    <div className="text-2xl font-extrabold text-[#F47B35]" style={fontHeading}>{r.achievement}</div>
                    <div className="text-sm font-bold mt-1">{r.name}</div>
                    <div className="text-xs text-slate-300 mt-0.5">{r.exam}</div>
                    <div className="mt-3 text-[10px] uppercase tracking-wider text-slate-400">{r.badge}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. LEARNING EXPERIENCE */}
        <section className="py-16 bg-[#F3F6FA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Flexible Delivery</span>
              <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Learning Experience</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Offline Classroom', desc: 'Interactive face-to-face sessions at our Dighi, Pune campus.', icon: Building2 },
                { title: 'Live Online Classes', desc: 'Real-time two-way teaching from the comfort of home.', icon: Laptop },
                { title: 'Recorded Lectures', desc: 'High-definition revision library available 24/7.', icon: Play },
                { title: 'Hybrid Learning', desc: 'Seamless blend of offline discipline and digital flexibility.', icon: Layers },
              ].map((m, idx) => {
                const Icon = m.icon;
                return (
                  <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-11 h-11 rounded-xl bg-[#142B4A] text-white flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-[#142B4A]" style={fontHeading}>{m.title}</h3>
                    <p className="text-xs text-[#687386] mt-1.5 leading-relaxed">{m.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. GALLERY WITH LIGHTBOX */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Campus Life</span>
                <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Gallery</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {['All', 'Classrooms', 'Teaching', 'Activities', 'Events'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${galleryFilter === cat ? 'bg-[#142B4A] text-white' : 'bg-[#F3F6FA] text-[#202B3C] hover:bg-slate-200'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredGallery.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setLightboxImage(g)}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 text-left shadow-sm"
                >
                  <img src={g.url} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B4A]/70 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <div className="text-[10px] font-bold uppercase text-[#F47B35]">{g.category}</div>
                    <div className="text-sm font-semibold">{g.title}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 9. SCHOLARSHIP & ADMISSIONS CTA */}
        <section className="py-16 bg-[#142B4A] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold" style={fontHeading}>
              Your Journey Towards Academic Excellence Starts Here.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
              Enroll for the 2027–28 academic session or register for our upcoming scholarship assessment test at Dighi, Pune.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button onClick={() => navigateTo('admission')} className="px-6 py-3 rounded-xl bg-[#F47B35] hover:bg-[#e06a25] text-white font-semibold text-sm">
                Apply for Admission
              </button>
              <button onClick={() => navigateTo('contact')} className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm">
                Enquire Now
              </button>
              <button onClick={() => navigateTo('scholarship')} className="px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm">
                Scholarship Enquiry
              </button>
            </div>
          </div>
        </section>

        {/* 10. FAQ ACCORDION */}
        <section className="py-16 bg-[#F3F6FA]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F47B35]">Got Questions?</span>
              <h2 className="text-3xl font-extrabold text-[#142B4A] mt-1" style={fontHeading}>Frequently Asked Questions</h2>
            </div>
            <div className="space-y-3">
              {FAQ_DATA.map((item, idx) => (
                <div key={idx} className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
                  <button
                    onClick={() => setOpenFaqIndex(openFaqIndex === idx ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-[#142B4A]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#F47B35] transition-transform shrink-0 ${openFaqIndex === idx ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaqIndex === idx && (
                    <div className="px-5 pb-4 text-sm text-[#687386] leading-relaxed border-t border-slate-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  };

  const CourseDetailPage = () => (
    <div className="bg-[#F3F6FA] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <button onClick={() => navigateTo('courses')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#142B4A] hover:text-[#F47B35]">
          <ArrowLeft className="w-4 h-4" /> Back to All Courses
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm">
              <div className="h-60 sm:h-72 relative">
                <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142B4A]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <span className="bg-[#F47B35] text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">{selectedCourse.category}</span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold mt-2" style={fontHeading}>{selectedCourse.title}</h1>
                </div>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="font-bold text-[#142B4A] text-base mb-2" style={fontHeading}>Course Overview</h3>
                  <p className="text-sm text-[#687386] leading-relaxed">{selectedCourse.shortDesc}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#142B4A] text-base mb-2" style={fontHeading}>Who Should Join</h3>
                  <p className="text-sm text-[#687386] leading-relaxed">{selectedCourse.whoShouldJoin}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#142B4A] text-base mb-3" style={fontHeading}>Subjects Covered</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCourse.subjects.map((s) => (
                      <span key={s} className="px-3 py-1.5 rounded-lg bg-[#F3F6FA] text-xs font-semibold text-[#142B4A]">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#142B4A] text-base mb-3" style={fontHeading}>Learning Outcomes</h3>
                  <ul className="space-y-2">
                    {selectedCourse.outcomes.map((o, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[#202B3C]">
                        <CheckCircle2 className="w-4 h-4 text-[#F47B35] shrink-0 mt-0.5" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
              <h3 className="font-bold text-[#142B4A] text-lg mb-4" style={fontHeading}>Quick Info & Enrol</h3>
              <div className="space-y-3 text-xs mb-6 pb-5 border-b border-slate-100">
                <div className="flex justify-between"><span className="text-[#687386]">Target Class</span><span className="font-semibold text-[#142B4A]">{selectedCourse.classLevel}</span></div>
                <div className="flex justify-between"><span className="text-[#687386]">Duration</span><span className="font-semibold text-[#142B4A]">{selectedCourse.duration}</span></div>
                <div className="flex justify-between"><span className="text-[#687386]">Fee Info</span><span className="font-semibold text-[#F47B35]">{selectedCourse.fee}</span></div>
              </div>
              <AdmissionFormComponent compact defaultCourse={selectedCourse.title} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Simple Clean Page Wrapper for Secondary Public Pages
  const PageHero = ({ title, subtitle, badge }) => (
    <div className="bg-[#142B4A] text-white py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {badge && <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-[#F47B35] px-2.5 py-0.5 rounded-full mb-3">{badge}</span>}
        <h1 className="text-3xl sm:text-4xl font-extrabold" style={fontHeading}>{title}</h1>
        {subtitle && <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-2xl">{subtitle}</p>}
      </div>
    </div>
  );

  // ============================================================================
  // RENDER ACTIVE PORTAL OR PUBLIC VIEW
  // ============================================================================

  if (activePortal === 'student') {
    return (
      <>
        <StudentDashboard />
        <PortalSwitcherModal />
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#142B4A] text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> {toastMessage}
          </div>
        )}
      </>
    );
  }

  if (activePortal === 'teacher') {
    return (
      <>
        <TeacherDashboard />
        <PortalSwitcherModal />
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#142B4A] text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> {toastMessage}
          </div>
        )}
      </>
    );
  }

  if (activePortal === 'admin') {
    return (
      <>
        <AdminDashboard />
        <PortalSwitcherModal />
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#142B4A] text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> {toastMessage}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#202B3C]" style={fontBody}>
      <PublicHeader />

      <main className="flex-1">
        {activeView === 'home' && <HomePage />}
        {activeView === 'course-detail' && <CourseDetailPage />}

        {activeView === 'courses' && (
          <>
            <PageHero badge="All Programmes" title="Courses Catalog" subtitle="Explore school coaching (Classes 8–12) and competitive exam programmes for JEE, NEET & MHT-CET." />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {COURSES_DATA.map((course) => (
                  <div key={course.id} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col">
                    <img src={course.image} alt={course.title} className="h-44 w-full object-cover" />
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="text-xs font-semibold text-[#F47B35]">{course.classLevel}</span>
                      <h3 className="text-lg font-bold text-[#142B4A] mt-1" style={fontHeading}>{course.title}</h3>
                      <p className="text-xs text-[#687386] mt-2 flex-1">{course.shortDesc}</p>
                      <button onClick={() => openCourseDetail(course.id)} className="mt-4 w-full py-2.5 rounded-lg bg-[#142B4A] text-white text-xs font-semibold hover:bg-[#1e3c66]">
                        View Course Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeView === 'about' && (
          <>
            <PageHero badge="About Creative Classes" title="Empowering Students in Dighi, Pune" subtitle="Building strong academic foundations with discipline, mentorship, and conceptual clarity." />
            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-8">
              <div className="bg-[#F3F6FA] p-8 rounded-2xl border border-slate-200/80">
                <h2 className="text-2xl font-bold text-[#142B4A]" style={fontHeading}>Our Mission & Academic Philosophy</h2>
                <p className="text-sm text-[#687386] mt-3 leading-relaxed">
                  Creative Classes was founded to provide accessible, high-quality, and structured coaching for students across Maharashtra State Board, CBSE, and ICSE. We focus on concept clarity, regular testing, and personal mentorship so every student can achieve their fullest academic potential.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-[#142B4A] mb-2" style={fontHeading}>Offline + Digital Learning</h3>
                  <p className="text-xs text-[#687386] leading-relaxed">Combining our Dighi, Pune classroom campus with live online lectures, recorded libraries, and digital progress tracking.</p>
                </div>
                <div className="p-6 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-[#142B4A] mb-2" style={fontHeading}>Student & Parent Transparency</h3>
                  <p className="text-xs text-[#687386] leading-relaxed">Dedicated portals ensure complete clarity on attendance, test marks, homework submissions, and fee receipts.</p>
                </div>
              </div>
            </div>
          </>
        )}

        {activeView === 'admission' && (
          <>
            <PageHero badge="2027–28 Admissions" title="Online Admission & Enquiry" subtitle="Fill in your details below to receive batch timings, fee information, and scholarship guidance." />
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <AdmissionFormComponent />
              </div>
            </div>
          </>
        )}

        {activeView === 'results' && (
          <>
            <PageHero badge="Preview Placeholders" title="Results & Achievements" subtitle="Verified student achievements and toppers showcase slots." />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {RESULTS_PLACEHOLDERS.map((r) => (
                <div key={r.id} className="bg-[#142B4A] text-white rounded-2xl p-6 text-center">
                  <GraduationCap className="w-10 h-10 text-[#F47B35] mx-auto mb-3" />
                  <div className="text-2xl font-extrabold text-[#F47B35]" style={fontHeading}>{r.achievement}</div>
                  <div className="text-sm font-bold mt-1">{r.name}</div>
                  <div className="text-xs text-slate-300 mt-0.5">{r.exam}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeView === 'faculty' && (
          <>
            <PageHero badge="Academic Team" title="Our Faculty" subtitle="Experienced educators committed to student success." />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FACULTY_DATA.map((f) => (
                <div key={f.id} className="bg-[#F3F6FA] rounded-2xl p-6 border border-slate-200 text-center">
                  <div className="w-20 h-20 rounded-full bg-[#142B4A] text-white font-bold text-xl flex items-center justify-center mx-auto mb-3">{f.initials}</div>
                  <h3 className="font-bold text-[#142B4A] text-sm" style={fontHeading}>{f.name}</h3>
                  <div className="text-xs font-semibold text-[#F47B35]">{f.subject}</div>
                  <p className="text-xs text-[#687386] mt-2">{f.bio}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {activeView === 'gallery' && (
          <>
            <PageHero badge="Campus Gallery" title="Life at Creative Classes" subtitle="Explore our classrooms, teaching sessions, and student activities." />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GALLERY_ITEMS.map((g) => (
                <button key={g.id} onClick={() => setLightboxImage(g)} className="rounded-2xl overflow-hidden aspect-[4/3] relative group">
                  <img src={g.url} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <div className="absolute bottom-3 left-3 text-white text-sm font-semibold drop-shadow">{g.title}</div>
                </button>
              ))}
            </div>
          </>
        )}

        {activeView === 'careers' && (
          <>
            <PageHero badge="Join Our Team" title="Careers at Creative Classes" subtitle="We are always looking for passionate educators and academic coordinators in Dighi, Pune." />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-4">
              {[
                { role: 'Physics Faculty (JEE / NEET)', type: 'Full-Time', loc: 'Dighi, Pune' },
                { role: 'Mathematics Faculty (8th–12th)', type: 'Full-Time / Part-Time', loc: 'Dighi, Pune' },
                { role: 'Academic Counsellor', type: 'Full-Time', loc: 'Dighi, Pune' },
              ].map((job, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-[#142B4A]" style={fontHeading}>{job.role}</h3>
                    <p className="text-xs text-[#687386] mt-1">{job.type} • {job.loc}</p>
                  </div>
                  <button onClick={() => setCareerModalJob(job)} className="px-4 py-2 rounded-lg bg-[#F47B35] text-white text-xs font-semibold hover:bg-[#e06a25]">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {activeView === 'contact' && (
          <>
            <PageHero badge="Get In Touch" title="Contact Us" subtitle="Visit our Dighi, Pune campus or send us a message." />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-2 gap-8">
              <div className="bg-[#F3F6FA] p-8 rounded-2xl border border-slate-200 space-y-6">
                <h2 className="text-2xl font-bold text-[#142B4A]" style={fontHeading}>Dighi, Pune Campus</h2>
                <div className="space-y-4 text-sm text-[#202B3C]">
                  <p className="flex items-start gap-3"><MapPin className="w-5 h-5 text-[#F47B35] shrink-0" /> Dighi, Pune, Maharashtra, India (Full address configurable in Admin CMS)</p>
                  <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#F47B35] shrink-0" /> +91 [XXXXXXXXXX]</p>
                  <p className="flex items-center gap-3"><Mail className="w-5 h-5 text-[#F47B35] shrink-0" /> info@creativeclasses.in</p>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-[#142B4A] text-lg mb-4" style={fontHeading}>Send an Enquiry</h3>
                <AdmissionFormComponent compact />
              </div>
            </div>
          </>
        )}

        {['scholarship', 'faq', 'privacy', 'terms'].includes(activeView) && (
          <>
            <PageHero
              badge="Information"
              title={activeView === 'scholarship' ? 'Scholarship Programme' : activeView === 'faq' ? 'Frequently Asked Questions' : activeView === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            />
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
              {activeView === 'faq' ? (
                <div className="space-y-3">
                  {FAQ_DATA.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-xl border border-slate-200 p-5">
                      <h4 className="font-bold text-[#142B4A] text-sm">{item.q}</h4>
                      <p className="text-xs text-[#687386] mt-2 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-[#F3F6FA] p-8 rounded-2xl border border-slate-200 text-sm text-[#687386] leading-relaxed space-y-4">
                  <p>This is a preview placeholder page for <strong>Creative Classes (Dighi, Pune)</strong>. Verified legal policies, scholarship eligibility criteria, and fee terms will be loaded directly from the institute's CMS and documentation.</p>
                  <button onClick={() => navigateTo('admission')} className="px-5 py-2.5 rounded-lg bg-[#F47B35] text-white text-xs font-semibold">
                    Enquire Now
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      <PublicFooter />

      {/* Modals */}
      <PortalSwitcherModal />

      {/* Gallery Lightbox */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
          <div className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage.url} alt={lightboxImage.title} className="w-full max-h-[70vh] object-cover" />
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase text-[#F47B35]">{lightboxImage.category}</div>
                <div className="font-bold text-[#142B4A]">{lightboxImage.title}</div>
              </div>
              <button onClick={() => setLightboxImage(null)} className="p-2 rounded-lg bg-[#F3F6FA] hover:bg-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Career Apply Modal */}
      {careerModalJob && (
        <div className="fixed inset-0 z-50 bg-[#142B4A]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[#142B4A]" style={fontHeading}>Apply for {careerModalJob.role}</h3>
              <button onClick={() => setCareerModalJob(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCareerModalJob(null);
                showToast('Application submitted (preview mode)!');
              }}
              className="space-y-3"
            >
              <input required type="text" placeholder="Your Full Name" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm" />
              <input required type="email" placeholder="Email Address" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm" />
              <input required type="tel" placeholder="Phone Number" className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm" />
              <textarea rows={3} placeholder="Brief teaching/work experience..." className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm" />
              <button type="submit" className="w-full py-2.5 rounded-lg bg-[#F47B35] text-white font-semibold text-sm">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#142B4A] text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#F47B35]" /> {toastMessage}
        </div>
      )}
    </div>
  );
}