import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, type Variants } from "framer-motion";
import {
  Github,
  ExternalLink,
  Mail,
  ChevronDown,
  Menu,
  X,
  Code2,
  Server,
  Cloud,
  Wrench,
  Star,
  GitFork,
} from "lucide-react";
import "./App.css";

// ── Types ────────────────────────────────────────────────────────────────────

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
  emoji: string;
}

interface Visits {
  visits: number;
}

// ── Static Data ───────────────────────────────────────────────────────────────

const skillCategories = [
  {
    category: "Frontend",
    icon: Code2,
    color: "from-blue-500 to-cyan-400",
    glow: "rgba(59,130,246,0.35)",
    items: ["TypeScript", "React", "Vite", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend",
    icon: Server,
    color: "from-purple-500 to-pink-400",
    glow: "rgba(168,85,247,0.35)",
    items: ["Node.js", "Cloudflare Workers", "Express"],
  },
  {
    category: "Cloud",
    icon: Cloud,
    color: "from-orange-500 to-amber-400",
    glow: "rgba(249,115,22,0.35)",
    items: ["AWS", "GCP", "Cloudflare Pages", "Cloudflare D1"],
  },
  {
    category: "Tools",
    icon: Wrench,
    color: "from-emerald-500 to-green-400",
    glow: "rgba(16,185,129,0.35)",
    items: ["Git", "GitHub", "Wrangler", "npm"],
  },
];

const repos: Repo[] = [
  {
    name: "edumanage",
    description: "AIを活用した個別学習サポートシステム",
    html_url: "https://edumanage-ryuga.pages.dev",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    emoji: "🎓",
  },
  {
    name: "researchagent",
    description: "Geminiを使ったリサーチエージェント",
    html_url: "https://github.com/ri1209x/researchagent",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    emoji: "🔍",
  },
  {
    name: "modern-ai-site",
    description: "Vercelデプロイテスト用に作った最新のAI技術を活用したモダンなWebサイト",
    html_url: "https://modern-ai-site.vercel.app/",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    emoji: "☁️",
  },
  {
    name: "bootstrap-website",
    description: "Bootstrapフレームワークを使用したレスポンシブWebサイト",
    html_url: "https://github.com/ri1209x/bootstrap-website",
    language: "HTML/CSS",
    stargazers_count: 0,
    forks_count: 0,
    emoji: "🌐",
  },
];

const langColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1c40f",
  "HTML/CSS": "#e34c26",
};

// ── Animation Variants ────────────────────────────────────────────────────────

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

// ── Helper Components ─────────────────────────────────────────────────────────

/** Wraps a section with a scroll-triggered fade-up animation */
function AnimatedSection({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/** Sticky navigation bar */
function Navbar({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Skills", "Projects", "Contact"];
  const scrollTo = (id: string) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="text-xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent tracking-tight"
            >
              ri1209x
            </motion.button>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="nav-link text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  {link}
                </button>
              ))}
              <motion.a
                href="https://github.com/ri1209x"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/8 hover:bg-white/15 border border-white/10 text-white text-sm px-4 py-2 rounded-full transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={15} />
                GitHub
              </motion.a>
            </div>

            {/* Mobile hamburger */}
            <motion.button
              className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.88 }}
              aria-label={mobileOpen ? "メニューを閉じる" : "メニューを開く"}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed inset-0 z-40 bg-[#0a0a0f]/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-10"
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(link)}
                className="text-3xl font-bold text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text hover:text-transparent transition-all"
              >
                {link}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: links.length * 0.08 }}
              href="https://github.com/ri1209x"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-gray-900 font-semibold px-6 py-3 rounded-full text-sm mt-4"
            >
              <Github size={18} />
              GitHub
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────

function App() {
  const [visits, setVisits] = useState<number>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        const res = await fetch("/api/visits");
        if (!res.ok) return;
        const data = (await res.json()) as Visits;
        setVisits(data.visits || 0);
      } catch {
        setVisits(0);
      }
    };
    fetchVisits();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("送信中...");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitStatus("送信しました！ありがとうございました 🎉");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("送信に失敗しました。再度お試しください。");
      }
    } catch {
      setSubmitStatus("エラーが発生しました。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-x-hidden">
      <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* ── Hero ── */}
      <section
        id="about"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
      >
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
          <div className="hero-grid" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 bg-white/6 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-400 mb-9"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-md shadow-emerald-400/50" />
            Open to work
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-4 leading-none"
          >
            <span className="bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ri1209x
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="text-xl sm:text-2xl md:text-3xl font-light text-gray-300 mb-6 tracking-wide"
          >
            Full Stack Developer
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="text-sm sm:text-base md:text-lg text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            TypeScriptを中心に、AWS・GCPなどのクラウドサービスを活用したWebアプリ開発が得意です。
            フロントエンドからバックエンド、インフラ構築まで一貫した開発が可能です。
            最近はCloudflareのエッジコンピューティングに注力しています。
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <motion.a
              href="https://github.com/ri1209x"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-white text-gray-900 font-semibold px-6 py-3 rounded-full text-sm shadow-lg shadow-white/10 hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={17} />
              GitHub を見る
            </motion.a>
            <motion.button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-2.5 border border-white/20 text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-white/8 transition-colors"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={17} />
              お問い合わせ
            </motion.button>
            <span className="flex items-center gap-2 bg-blue-500/15 border border-blue-400/25 text-blue-300 px-4 py-3 rounded-full text-sm font-medium">
              👁 訪問者数: {visits.toLocaleString()}人
            </span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Skills ── */}
      <AnimatedSection id="skills" className="py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-semibold text-blue-400 tracking-[0.2em] uppercase mb-3"
            >
              Expertise
            </motion.span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Tech Stack
            </h2>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {skillCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.category}
                  variants={fadeUpItem}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="glass-card rounded-2xl p-6 relative overflow-hidden group"
                  style={{ "--glow": cat.glow } as React.CSSProperties}
                >
                  {/* Subtle glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${cat.glow}, transparent 70%)`,
                    }}
                  />
                  <div
                    className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-5 shadow-lg`}
                  >
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="relative text-base font-bold mb-4 text-white">
                    {cat.category}
                  </h3>
                  <div className="relative flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="bg-white/6 border border-white/8 text-gray-300 px-2.5 py-1 rounded-full text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* ── Projects ── */}
      <AnimatedSection
        id="projects"
        className="py-28 px-4 sm:px-6 lg:px-8 relative"
      >
        {/* Subtle section divider glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-white/10" />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-semibold text-purple-400 tracking-[0.2em] uppercase mb-3"
            >
              Work
            </motion.span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Projects
            </h2>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {repos.map((repo) => (
              <motion.div
                key={repo.name}
                variants={fadeUpItem}
                whileHover={{
                  scale: 1.025,
                  y: -5,
                  transition: { duration: 0.22 },
                }}
                className="glass-card rounded-2xl p-6 flex flex-col cursor-pointer group"
                onClick={() => window.open(repo.html_url, "_blank")}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{repo.emoji}</span>
                  <ExternalLink
                    size={17}
                    className="text-gray-600 group-hover:text-white transition-colors mt-1"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors font-mono">
                  {repo.name}
                </h3>
                <p className="text-gray-400 text-sm flex-1 mb-5 leading-relaxed">
                  {repo.description ?? "No description available"}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{
                        backgroundColor: langColors[repo.language] ?? "#555",
                      }}
                    />
                    <span className="text-gray-400">{repo.language}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Star size={11} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={11} /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      {/* ── Contact ── */}
      <AnimatedSection
        id="contact"
        className="py-28 px-4 sm:px-6 lg:px-8 relative"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-white/10" />
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-xs font-semibold text-emerald-400 tracking-[0.2em] uppercase mb-3"
            >
              Get in Touch
            </motion.span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Contact
            </h2>
            <p className="mt-4 text-gray-500 text-sm">お気軽にご連絡ください</p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-8 space-y-5"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Name & Email fields */}
            {(
              [
                {
                  id: "name",
                  label: "お名前",
                  type: "text",
                  placeholder: "山田 太郎",
                },
                {
                  id: "email",
                  label: "メールアドレス",
                  type: "email",
                  placeholder: "you@example.com",
                },
              ] as const
            ).map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label
                  htmlFor={id}
                  className="block text-xs font-semibold text-gray-400 mb-2 tracking-wide uppercase"
                >
                  {label}
                </label>
                <input
                  id={id}
                  type={type}
                  value={formData[id]}
                  onChange={(e) =>
                    setFormData({ ...formData, [id]: e.target.value })
                  }
                  placeholder={placeholder}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-700 focus:outline-none focus:border-blue-500/60 focus:bg-blue-500/5 transition-all"
                />
              </div>
            ))}

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-xs font-semibold text-gray-400 mb-2 tracking-wide uppercase"
              >
                メッセージ
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={5}
                placeholder="メッセージを入力してください…"
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white text-sm placeholder-gray-700 focus:outline-none focus:border-blue-500/60 focus:bg-blue-500/5 transition-all resize-none"
              />
            </div>

            {/* Submit button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 px-6 rounded-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed text-sm shadow-lg shadow-blue-900/30"
              whileHover={isSubmitting ? {} : { scale: 1.02, y: -1 }}
              whileTap={isSubmitting ? {} : { scale: 0.97 }}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  送信中…
                </>
              ) : (
                <>
                  <Mail size={16} />
                  送信する
                </>
              )}
            </motion.button>

            {/* Status message */}
            <AnimatePresence>
              {submitStatus && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`text-center text-sm font-medium ${
                    submitStatus.includes("送信しました")
                      ? "text-emerald-400"
                      : submitStatus.includes("送信中")
                        ? "text-yellow-400"
                        : "text-red-400"
                  }`}
                >
                  {submitStatus}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </AnimatedSection>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>
            © 2025 <span className="text-gray-400 font-semibold">ri1209x</span>.
            All rights reserved.
          </p>
          <motion.a
            href="https://github.com/ri1209x"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors"
            whileHover={{ scale: 1.1, y: -2 }}
          >
            <Github size={19} />
            <span className="text-xs">@ri1209x</span>
          </motion.a>
        </div>
      </footer>
    </div>
  );
}

export default App;
