import { useForm } from "react-hook-form";
import api from "../api/axios";
import { saveToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import {
  Layers, Kanban, CheckCircle2, Users, Zap, LayoutGrid,
  ArrowRight, Lock, Mail, Eye, EyeOff, MoveRight,
  Shield, Star, Twitter, Github, Linkedin, MessageSquare, User,
} from "lucide-react";

const FEATURES = [
  { icon: <Kanban size={22} />, title: "Visual Kanban Boards", desc: "Drag, drop and organize tasks across customizable lanes.", color: "from-violet-500 to-purple-600" },
  { icon: <Users size={22} />, title: "Team Workspaces", desc: "Bring your team together in shared workspaces. Assign, track and collaborate.", color: "from-blue-500 to-indigo-600" },
  { icon: <Zap size={22} />, title: "Instant Updates", desc: "Every change reflects instantly. No refresh needed. Your board stays live.", color: "from-amber-500 to-orange-500" },
  { icon: <LayoutGrid size={22} />, title: "Multi-Project View", desc: "Manage all your projects from one dashboard. Switch context without losing momentum.", color: "from-emerald-500 to-teal-600" },
];

const STATS = [
  { value: "10k+", label: "Tasks completed" },
  { value: "500+", label: "Teams onboarded" },
  { value: "99.9%", label: "Uptime" },
];

const TESTIMONIALS = [
  { text: "TaskFlow cut our sprint planning time in half. The kanban view is exactly what our team needed.", name: "Sarah K.", role: "Engineering Lead", initial: "S", color: "from-blue-500 to-indigo-600" },
  { text: "We migrated from Jira and never looked back. Clean, fast, and our team actually enjoys using it.", name: "Marcus T.", role: "Product Manager", initial: "M", color: "from-violet-500 to-purple-600" },
  { text: "The multi-project view is a game changer. I can see everything across all teams in one place.", name: "Priya N.", role: "Head of Delivery", initial: "P", color: "from-emerald-500 to-teal-600" },
];

const ACTIVITY = [
  "Alex moved 'API docs' to Done · 2m ago",
  "Priya assigned 'UI review' to Marcus · 5m ago",
  "New workspace 'Q3 Launch' created · 12m ago",
  "Sarah completed 'Design system' · 18m ago",
  "3 tasks moved to In Progress · 24m ago",
];

const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press"],
  Support: ["Docs", "Status", "Community", "Contact"],
};

const KanbanPreview = () => (
  <div className="relative w-full max-w-sm mx-auto select-none">
    <div className="rounded-2xl border border-white/10 bg-gray-900/80 backdrop-blur-sm p-4 shadow-2xl"
      style={{ animation: "floatSlow 6s ease-in-out infinite" }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-violet-400" />
        <span className="text-xs font-semibold text-gray-300">My Workspace</span>
        <span className="ml-auto text-xs text-gray-600">3 lanes · 6 cards</span>
      </div>
      <div className="flex gap-3">
        {[
          { label: "To Do", cards: ["Design system", "API docs"], dot: "bg-blue-400", badge: "bg-blue-400/20 text-blue-300" },
          { label: "In Progress", cards: ["Auth flow"], dot: "bg-amber-400", badge: "bg-amber-400/20 text-amber-300" },
          { label: "Done", cards: ["DB schema", "Onboarding"], dot: "bg-emerald-400", badge: "bg-emerald-400/20 text-emerald-300" },
        ].map((lane) => (
          <div key={lane.label} className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-2">
              <div className={`w-2 h-2 rounded-full ${lane.dot}`} />
              <span className="text-xs font-medium text-gray-400 truncate">{lane.label}</span>
              <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold ${lane.badge}`}>{lane.cards.length}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {lane.cards.map((card) => (
                <div key={card} className="bg-gray-800/80 rounded-lg px-2 py-2 text-xs text-gray-300 border border-white/5">{card}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5"
      style={{ animation: "floatFast 4s ease-in-out infinite" }}>
      <CheckCircle2 size={13} /> Task completed
    </div>
    <div className="absolute -bottom-4 -left-4 bg-gray-800 border border-white/10 text-white text-xs px-3 py-2 rounded-xl shadow-xl flex items-center gap-2"
      style={{ animation: "floatMid 5s ease-in-out infinite" }}>
      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">A</div>
      <span className="text-gray-300">Moved to <span className="text-violet-400 font-semibold">Done</span></span>
    </div>
  </div>
);

const PasswordStrength = ({ password }) => {
  const getStrength = (p) => {
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };
  const strength = getStrength(password || "");
  const labels = ["", "Weak", "Fair", "Good", "Strong"];
  const colors = ["bg-gray-200", "bg-red-400", "bg-amber-400", "bg-blue-400", "bg-emerald-500"];
  if (!password) return null;
  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? colors[strength] : "bg-gray-200 dark:bg-gray-700"}`} />
        ))}
      </div>
      <span className="text-xs text-gray-400">{labels[strength]}</span>
    </div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [tab, setTab] = useState("login");
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [activityIdx, setActivityIdx] = useState(0);
  const passwordVal = watch("password", "");

  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActivityIdx((i) => (i + 1) % ACTIVITY.length), 2500);
    return () => clearInterval(t);
  }, []);

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/users/login", data);
      saveToken(response.data.token);
      localStorage.setItem("email", data.email);
      toast.success("Welcome back! 🎉");
      navigate("/workspaces");
    } catch {
      toast.error("Invalid email or password");
    }
  };

  const handleSocial = (provider) => {
    toast.info(`${provider} login coming soon`);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cabinet+Grotesk:wght@400;500;700;800&family=Instrument+Sans:wght@400;500;600&display=swap');

        .login-root { font-family: 'Instrument Sans', sans-serif; }
        .login-root h1, .login-root h2, .login-root h3, .login-root .cab { font-family: 'Cabinet Grotesk', sans-serif; }

        @keyframes floatSlow { 0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-12px) rotate(0deg)} }
        @keyframes floatFast { 0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)} }
        @keyframes floatMid  { 0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)} }
        @keyframes fadeUp    { from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer   { 0%{background-position:-200% center}100%{background-position:200% center} }
        @keyframes pulseDot  { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)} }
        @keyframes slideUp   { from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)} }
        @keyframes orb1      { 0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.1)} }
        @keyframes orb2      { 0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-30px,40px) scale(1.15)} }
        @keyframes orb3      { 0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(20px,20px) scale(0.95)} }

        .fade-up   { animation: fadeUp .6s ease both }
        .fade-up-1 { animation: fadeUp .6s .1s ease both }
        .fade-up-2 { animation: fadeUp .6s .2s ease both }
        .fade-up-3 { animation: fadeUp .6s .3s ease both }
        .fade-up-4 { animation: fadeUp .6s .4s ease both }
        .fade-up-5 { animation: fadeUp .6s .5s ease both }
        .fade-up-6 { animation: fadeUp .6s .6s ease both }

        .shimmer-text {
          background: linear-gradient(90deg,#a78bfa,#7c3aed,#c4b5fd,#7c3aed,#a78bfa);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .input-field {
          width:100%; padding:11px 14px 11px 42px;
          border-radius:12px; border:1.5px solid #e5e7eb;
          background:#f9fafb; font-size:14px; color:#111827;
          font-family:'Instrument Sans',sans-serif;
          transition:all .2s; outline:none;
        }
        .input-field:focus { border-color:#7c3aed; background:#fff; box-shadow:0 0 0 4px rgba(124,58,237,.08) }
        .input-field.error-field { border-color:#ef4444; box-shadow:0 0 0 4px rgba(239,68,68,.08) }
        .input-field::placeholder { color:#9ca3af }

        .btn-primary {
          width:100%; padding:13px; border-radius:12px;
          background:linear-gradient(135deg,#7c3aed,#6d28d9);
          color:#fff; font-weight:700; font-size:15px;
          font-family:'Cabinet Grotesk',sans-serif;
          border:none; cursor:pointer; transition:all .2s;
          display:flex; align-items:center; justify-content:center; gap:8px;
          box-shadow:0 4px 20px rgba(124,58,237,.35);
          position:relative; overflow:hidden;
        }
        .btn-primary::before {
          content:''; position:absolute; inset:0;
          background:linear-gradient(135deg,rgba(255,255,255,.15),transparent);
          opacity:0; transition:opacity .2s;
        }
        .btn-primary:hover:not(:disabled)::before { opacity:1 }
        .btn-primary:hover:not(:disabled) { box-shadow:0 8px 25px rgba(124,58,237,.5); transform:translateY(-1px) }
        .btn-primary:active:not(:disabled) { transform:translateY(0); box-shadow:0 4px 15px rgba(124,58,237,.35) }
        .btn-primary:disabled { opacity:.7; cursor:not-allowed }

        .social-btn {
          display:flex; align-items:center; justify-content:center; gap:8px;
          padding:10px 14px; border-radius:12px;
          border:1.5px solid #e5e7eb; background:#fff;
          font-size:13px; font-weight:600; color:#374151;
          font-family:'Cabinet Grotesk',sans-serif;
          cursor:pointer; transition:all .2s; width:100%;
        }
        .social-btn:hover { background:#f9fafb; border-color:#d1d5db; transform:translateY(-1px); box-shadow:0 4px 12px rgba(0,0,0,.08) }
        .social-btn:active { transform:translateY(0) }

        .tab-btn {
          flex:1; padding:9px; border-radius:9px;
          font-size:13px; font-weight:700;
          font-family:'Cabinet Grotesk',sans-serif;
          cursor:pointer; border:none; transition:all .25s;
        }
        .tab-active { background:#fff; color:#7c3aed; box-shadow:0 2px 8px rgba(0,0,0,.1) }
        .tab-inactive { background:transparent; color:#9ca3af }
        .tab-inactive:hover { color:#6b7280 }

        .feature-card { transition:all .3s cubic-bezier(.4,0,.2,1) }
        .feature-card:hover { transform:translateY(-4px); box-shadow:0 20px 40px rgba(0,0,0,.1) }

        .dot-anim { animation: pulseDot 2s ease-in-out infinite }
        .slide-up  { animation: slideUp .4s ease both }

        .trust-badge {
          display:flex; align-items:center; gap:5px;
          padding:5px 10px; border-radius:8px;
          background:#f3f0ff; border:1px solid #e9d5ff;
          font-size:11px; font-weight:600; color:#6d28d9;
          font-family:'Cabinet Grotesk',sans-serif;
        }

        .footer-social {
          width:32px; height:32px; border-radius:8px;
          display:flex; align-items:center; justify-content:center;
          background:#f3f4f6; color:#6b7280;
          transition:all .2s; cursor:pointer; border:none;
        }
        .footer-social:hover { background:#ede9fe; color:#7c3aed; transform:translateY(-2px) }

        .orb1 { animation: orb1 8s ease-in-out infinite }
        .orb2 { animation: orb2 10s ease-in-out infinite }
        .orb3 { animation: orb3 12s ease-in-out infinite }

        .dot-grid {
          background-image: radial-gradient(circle, rgba(255,255,255,.12) 1px, transparent 1px);
          background-size: 28px 28px;
        }
      `}</style>

      <div className="login-root min-h-screen bg-gray-50 dark:bg-gray-950">

        {/* ── HERO ── */}
        <div className="min-h-screen grid lg:grid-cols-2">

          {/* LEFT — Brand panel */}
          <div className="relative hidden lg:flex flex-col justify-between bg-[#0e0b1f] px-12 py-10 overflow-hidden">

            {/* Animated orbs */}
            <div className="orb1 absolute top-16 left-10 w-80 h-80 rounded-full bg-violet-600/25 blur-3xl pointer-events-none" />
            <div className="orb2 absolute bottom-20 right-10 w-72 h-72 rounded-full bg-indigo-600/20 blur-3xl pointer-events-none" />
            <div className="orb3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full bg-purple-700/15 blur-3xl pointer-events-none" />
            <div className="dot-grid absolute inset-0 pointer-events-none" />

            {/* Logo */}
            <div className="fade-up relative z-10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Layers size={20} className="text-white" />
              </div>
              <span className="cab text-white font-bold text-xl tracking-tight">TaskFlow</span>
              <span className="ml-2 px-2 py-0.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-semibold">PRO</span>
            </div>

            {/* Hero copy */}
            <div className="relative z-10 space-y-7">
              <div className="fade-up-1">
                <p className="text-violet-400 text-xs font-semibold tracking-widest uppercase mb-3">Project Management Reimagined</p>
                <h1 className="cab text-[2.6rem] font-extrabold text-white leading-tight">
                  Ship faster with<br /><span className="shimmer-text">visual workflows</span>
                </h1>
                <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-sm">
                  Organize tasks, collaborate with your team, and deliver projects on time — all in one beautiful workspace.
                </p>
              </div>

              {/* Stats */}
              <div className="fade-up-2 flex gap-8">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <div className="cab text-2xl font-extrabold text-white">{s.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Kanban preview */}
              <div className="fade-up-3 pt-4 pb-10">
                <KanbanPreview />
              </div>
            </div>

            {/* Live activity ticker */}
            <div className="fade-up-4 relative z-10 mb-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
              <div className="dot-anim w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
              <p key={activityIdx} className="slide-up text-gray-400 text-xs truncate">{ACTIVITY[activityIdx]}</p>
            </div>

            {/* Testimonial carousel */}
            <div className="fade-up-5 relative z-10 p-5 rounded-2xl bg-white/5 border border-white/10">
              <div key={testimonialIdx} className="slide-up">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic mb-3">"{TESTIMONIALS[testimonialIdx].text}"</p>
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${TESTIMONIALS[testimonialIdx].color} flex items-center justify-center text-white text-xs font-bold`}>
                    {TESTIMONIALS[testimonialIdx].initial}
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">{TESTIMONIALS[testimonialIdx].name}</div>
                    <div className="text-gray-500 text-xs">{TESTIMONIALS[testimonialIdx].role}</div>
                  </div>
                </div>
              </div>
              <div className="flex gap-1.5 mt-4">
                {TESTIMONIALS.map((_, i) => (
                  <button key={i} onClick={() => setTestimonialIdx(i)}
                    className={`h-1 rounded-full transition-all duration-300 border-none cursor-pointer ${i === testimonialIdx ? "w-6 bg-violet-400" : "w-2 bg-gray-700"}`} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Form */}
          <div className="flex flex-col items-center justify-center px-6 py-12 bg-white dark:bg-gray-950 relative">

            {/* Mobile logo */}
            <div className="lg:hidden flex items-center gap-2 mb-8">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                <Layers size={18} className="text-white" />
              </div>
              <span className="cab text-gray-900 dark:text-white font-bold text-lg">TaskFlow</span>
            </div>

            <div className="w-full max-w-sm">

              <div className="fade-up mb-7">
                <h2 className="cab text-2xl font-extrabold text-gray-900 dark:text-white mb-1">
                  {tab === "login" ? "Welcome back" : "Create your account"}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {tab === "login" ? "Sign in and keep building." : "Start your free workspace today."}
                </p>
              </div>

              {/* Tab switcher */}
              <div className="fade-up-1 flex p-1 rounded-xl bg-gray-100 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 mb-6">
                {["login", "register"].map((t) => (
                  <button key={t} onClick={() => setTab(t)}
                    className={`tab-btn ${tab === t ? "tab-active" : "tab-inactive"}`}>
                    {t === "login" ? "Sign In" : "Sign Up"}
                  </button>
                ))}
              </div>

              {/* Social buttons */}
              <div className="fade-up-2 space-y-2 mb-5">
                <button onClick={() => handleSocial("Google")} className="social-btn">
                  {/* Real Google SVG */}
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Continue with Google
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => handleSocial("GitHub")} className="social-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                    </svg>
                    GitHub
                  </button>
                  <button onClick={() => handleSocial("Microsoft")} className="social-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path d="M11.4 2H2v9.4h9.4V2z" fill="#F25022"/>
                      <path d="M22 2h-9.4v9.4H22V2z" fill="#7FBA00"/>
                      <path d="M11.4 12.6H2V22h9.4v-9.4z" fill="#00A4EF"/>
                      <path d="M22 12.6h-9.4V22H22v-9.4z" fill="#FFB900"/>
                    </svg>
                    Microsoft
                  </button>
                </div>
              </div>

              {/* Divider */}
              <div className="fade-up-2 flex items-center gap-3 mb-5">
                <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
                <span className="text-xs text-gray-400 font-medium">or with email</span>
                <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800" />
              </div>

              {/* Form fields */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                {tab === "register" && (
                  <div className="fade-up-2">
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 cab">Full name</label>
                    <div className="relative">
                      <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      <input className={`input-field ${errors.name ? "error-field" : ""}`} placeholder="Jane Smith"
                        {...register("name", { required: tab === "register" })} />
                    </div>
                  </div>
                )}

                <div className="fade-up-3">
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5 cab">Email address</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input className={`input-field ${errors.email ? "error-field" : ""}`} placeholder="you@company.com" type="email"
                      {...register("email", { required: true })} />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">Email is required</p>}
                </div>

                <div className="fade-up-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 cab">Password</label>
                    {tab === "login" && (
                      <button type="button" className="text-xs text-violet-600 dark:text-violet-400 hover:underline font-medium cab">Forgot password?</button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input className={`input-field ${errors.password ? "error-field" : ""}`} placeholder="Enter your password"
                      type={showPassword ? "text" : "password"}
                      {...register("password", { required: true, minLength: tab === "register" ? 8 : 1 })} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                  {tab === "register" && <PasswordStrength password={passwordVal} />}
                </div>

                {tab === "login" && (
                  <div className="fade-up-4 flex items-center gap-2">
                    <input type="checkbox" id="remember" className="w-4 h-4 accent-violet-600 rounded"
                      {...register("remember")} />
                    <label htmlFor="remember" className="text-xs text-gray-500 cursor-pointer">Remember me for 30 days</label>
                  </div>
                )}

                {tab === "register" && (
                  <div className="fade-up-4 flex items-start gap-2">
                    <input type="checkbox" id="terms" className="w-4 h-4 mt-0.5 accent-violet-600 rounded"
                      {...register("terms", { required: tab === "register" })} />
                    <label htmlFor="terms" className="text-xs text-gray-500 cursor-pointer leading-relaxed">
                      I agree to the <span className="text-violet-600 hover:underline">Terms of Service</span> and <span className="text-violet-600 hover:underline">Privacy Policy</span>
                    </label>
                  </div>
                )}

                <div className="fade-up-5 pt-1">
                  <button type="submit" className="btn-primary" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Signing in...</>
                    ) : (
                      <>{tab === "login" ? "Sign in to workspace" : "Create free account"} <MoveRight size={16} /></>
                    )}
                  </button>
                </div>
              </form>

              {/* Trust badges */}
              <div className="fade-up-6 flex items-center justify-center gap-2 mt-5 flex-wrap">
                <div className="trust-badge"><Shield size={11} /> SOC 2</div>
                <div className="trust-badge"><Lock size={11} /> 256-bit SSL</div>
                <div className="trust-badge"><CheckCircle2 size={11} /> GDPR Ready</div>
              </div>

              <p className="text-center text-xs text-gray-400 dark:text-gray-600 mt-4">
                {tab === "login" ? "New to TaskFlow? " : "Already have an account? "}
                <button onClick={() => setTab(tab === "login" ? "register" : "login")}
                  className="text-violet-600 dark:text-violet-400 hover:underline font-semibold border-none bg-transparent cursor-pointer cab">
                  {tab === "login" ? "Create a free account" : "Sign in"}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* ── FEATURES SECTION ── */}
        <div className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 py-24 px-6">
          <div className="max-w-5xl mx-auto">

            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-xs font-semibold cab tracking-wide mb-4">EVERYTHING YOU NEED</span>
              <h2 className="cab text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Built for teams that ship</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-lg mx-auto text-sm leading-relaxed">
                TaskFlow gives your team the clarity, structure, and speed to deliver great work — every sprint.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-20">
              {FEATURES.map((f, i) => (
                <div key={f.title} className="feature-card p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/40 cursor-default" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center text-white mb-4 shadow-sm`}>{f.icon}</div>
                  <h3 className="cab text-base font-bold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-10 text-center shadow-2xl">
              <div className="dot-grid absolute inset-0 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex justify-center items-center gap-2 mb-3">
                  <span className="dot-anim inline-block w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-violet-200 text-sm font-medium">Free to get started · No credit card required</span>
                </div>
                <h2 className="cab text-3xl font-extrabold text-white mb-3">Ready to organize your work?</h2>
                <p className="text-violet-200 mb-8 max-w-md mx-auto text-sm leading-relaxed">
                  Join thousands of teams already using TaskFlow to ship faster and stress less.
                </p>
                <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-violet-700 font-bold text-sm cab hover:bg-violet-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 border-none cursor-pointer">
                  Get started free <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <footer className="bg-gray-950 border-t border-white/5 px-6 py-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 mb-12">

              {/* Brand column */}
              <div className="col-span-2 sm:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <Layers size={14} className="text-white" />
                  </div>
                  <span className="cab text-white font-bold">TaskFlow</span>
                </div>
                <p className="text-gray-500 text-xs leading-relaxed mb-5">
                  The modern project management platform built for teams that move fast.
                </p>
                <div className="flex gap-2">
                  {[
                    { icon: <Twitter size={14} />, label: "Twitter" },
                    { icon: <Linkedin size={14} />, label: "LinkedIn" },
                    { icon: <Github size={14} />, label: "GitHub" },
                    { icon: <MessageSquare size={14} />, label: "Discord" },
                  ].map((s) => (
                    <button key={s.label} className="footer-social" title={s.label}>{s.icon}</button>
                  ))}
                </div>
                {/* Instagram placeholder with SVG */}
                <button className="footer-social mt-2" title="Instagram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </button>
              </div>

              {/* Link columns */}
              {Object.entries(FOOTER_LINKS).map(([group, links]) => (
                <div key={group}>
                  <h4 className="cab text-white text-xs font-bold mb-4 tracking-wider uppercase">{group}</h4>
                  <ul className="space-y-3">
                    {links.map((link) => (
                      <li key={link}>
                        <span className="text-gray-500 text-xs hover:text-gray-300 transition-colors cursor-pointer">{link}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Footer bottom */}
            <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-gray-600 text-xs">© {new Date().getFullYear()} TaskFlow, Inc. All rights reserved.</span>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="dot-anim w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                <span className="text-emerald-400 text-xs font-medium">All systems operational</span>
              </div>
              <div className="flex gap-5">
                {["Privacy", "Terms", "Cookies", "Security"].map((l) => (
                  <span key={l} className="text-gray-600 text-xs hover:text-gray-400 transition-colors cursor-pointer">{l}</span>
                ))}
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
};

export default Login;