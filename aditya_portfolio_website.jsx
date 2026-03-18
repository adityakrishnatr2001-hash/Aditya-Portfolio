import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Brain,
  Briefcase,
  ChevronRight,
  Database,
  LineChart,
  Mail,
  MapPin,
  Phone,
  Shield,
  Sparkles,
  Target,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Project = {
  title: string;
  category: string;
  tools: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  impact: string[];
  outcome: string;
  image: string;
};

type MetricPoint = {
  name: string;
  value: number;
};

type YearPoint = {
  year: string;
  value: number;
};

type ExperienceHighlight = {
  role: string;
  company: string;
  text: string;
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80";

const PROJECTS: Project[] = [
  {
    title: "Simulated Phishing Campaign Dashboard Analysis",
    category: "Business Intelligence",
    tools: "Power BI, Excel",
    icon: Shield,
    summary:
      "Built dashboards to analyse phishing campaign behaviour across departments, user actions, and training impact. Turned security-related data into practical business insights.",
    impact: ["Dashboard design", "Insight generation", "Risk communication"],
    outcome: "Showed how data can support awareness and training decisions.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Hotel Paradise Decision Model",
    category: "Decision Analytics",
    tools: "Excel, Scenario Analysis, Risk Analysis",
    icon: Briefcase,
    summary:
      "Created a spreadsheet-based model for hotel pricing, bookings, and uncertainty analysis during peak season.",
    impact: ["Decision support", "Quantitative analysis", "Business modelling"],
    outcome: "Improved ability to model real decisions under uncertainty.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "World Vision Australia Bounceback Project",
    category: "Consulting Analytics",
    tools: "Power BI, Data Analysis",
    icon: Target,
    summary:
      "Contributed analytics and visualisation work to improve donor engagement, campaign performance, and presentation quality.",
    impact: ["Consulting-style analysis", "Stakeholder communication", "Social impact"],
    outcome: "Connected donor analytics with real campaign recommendations.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Gold Price Forecasting Using RNN",
    category: "Machine Learning",
    tools: "Python, RNN, Time Series Modelling",
    icon: LineChart,
    summary:
      "Developed and compared neural network models to forecast gold prices using multivariate historical data.",
    impact: ["Machine learning", "Experimentation", "Forecasting"],
    outcome: "Strengthened modelling and evaluation skills in forecasting.",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Waste Classification Using CNN",
    category: "Deep Learning",
    tools: "Python, CNN, Computer Vision",
    icon: Brain,
    summary:
      "Built image classification models for six waste categories and evaluated real-world deployment improvements.",
    impact: ["Deep learning", "Model evaluation", "Applied AI"],
    outcome: "Showed practical AI thinking beyond just model accuracy.",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Electric Vehicle Tableau Story",
    category: "Data Storytelling",
    tools: "Tableau",
    icon: BarChart3,
    summary:
      "Designed a visual data story using EV trends and map-based insights to make patterns easier to understand.",
    impact: ["Storytelling", "Visual communication", "Geographic analysis"],
    outcome: "Improved narrative-style reporting for decision makers.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba53b3f87?auto=format&fit=crop&w=1200&q=80",
  },
];

const SKILLS = [
  "Power BI",
  "Tableau",
  "Excel",
  "Python",
  "R",
  "Dashboarding",
  "Data Analysis",
  "Machine Learning",
  "Time Series Forecasting",
  "Business Reporting",
  "Decision Modelling",
  "Problem Solving",
];

const ROLES = [
  "Graduate Business Analyst",
  "Data Analyst",
  "Reporting Analyst",
  "Business Intelligence Analyst",
  "Operations Analyst",
  "Junior Technology Analyst",
];

const SKILL_BARS: MetricPoint[] = [
  { name: "Analytics & BI", value: 90 },
  { name: "Visual Storytelling", value: 85 },
  { name: "Python & Modelling", value: 82 },
  { name: "Machine Learning", value: 78 },
  { name: "Business Communication", value: 88 },
];

const DOMAIN_MIX: MetricPoint[] = [
  { name: "Analytics", value: 32 },
  { name: "AI/ML", value: 24 },
  { name: "Finance", value: 16 },
  { name: "Cyber", value: 14 },
  { name: "Consulting", value: 14 },
];

const GROWTH_DATA: YearPoint[] = [
  { year: "2024", value: 3 },
  { year: "2025", value: 7 },
  { year: "2026", value: 12 },
];

const QUICK_STATS = [
  { label: "Major projects", value: "12+" },
  { label: "Core tools", value: "8+" },
  { label: "Industries touched", value: "6" },
  { label: "Focus", value: "Analytics + Ops" },
];

const JOURNEY = [
  {
    year: "2024",
    title: "Built strong analytics foundations",
    text: "Worked on dashboarding, business intelligence, fintech analysis, decision modelling, and consulting-style university projects.",
  },
  {
    year: "2025",
    title: "Expanded into AI and business operations",
    text: "Applied machine learning techniques such as CNN and RNN while also building experience in operations support, administration, and KPI reporting.",
  },
  {
    year: "2026",
    title: "Positioning for graduate and analyst roles",
    text: "Combined technical coursework, project work, and operations experience into a job-focused portfolio for analytics, reporting, BI, and business support roles.",
  },
];

const EXPERIENCE_HIGHLIGHTS: ExperienceHighlight[] = [
  {
    role: "Operations Support Analyst",
    company: "Recoveriescorp",
    text: "Supporting back-office operations, data maintenance, compliance handling, reporting, and KPI visibility through dashboards.",
  },
  {
    role: "Consultant Intern",
    company: "Deakin Business Development Clinic",
    text: "Delivered strategic project briefs and analytics dashboards for SME clients using a consulting framework.",
  },
  {
    role: "Financial Analyst Intern",
    company: "Stelios Asset Management",
    text: "Worked on web scraping, financial models, prediction tools, and investment analysis using Python, R, and Excel.",
  },
  {
    role: "Business Analyst Intern",
    company: "World Vision Australia",
    text: "Designed Power BI dashboards for donor segmentation and campaign performance analysis.",
  },
];

const PIE_COLORS = ["#0f172a", "#1e293b", "#334155", "#475569", "#64748b"];
const BAR_COLORS = ["#1e3a8a", "#1d4ed8", "#2563eb", "#3b82f6", "#60a5fa"];

function safeArray<T>(value: T[] | undefined | null): T[] {
  return Array.isArray(value) ? value : [];
}

function PortfolioImage({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      onError={() => setImgSrc(FALLBACK_IMAGE)}
    />
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-sm text-slate-500">{eyebrow}</p>
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
    </div>
  );
}

export default function AdityaPortfolioWebsite() {
  const projects = useMemo(() => safeArray(PROJECTS), []);
  const skills = useMemo(() => safeArray(SKILLS), []);
  const roles = useMemo(() => safeArray(ROLES), []);
  const skillBars = useMemo(() => safeArray(SKILL_BARS), []);
  const domainMix = useMemo(() => safeArray(DOMAIN_MIX), []);
  const growthData = useMemo(() => safeArray(GROWTH_DATA), []);
  const experienceHighlights = useMemo(() => safeArray(EXPERIENCE_HIGHLIGHTS), []);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-10 top-16 h-56 w-56 rounded-full bg-blue-900 blur-3xl" />
          <div className="absolute right-10 top-8 h-72 w-72 rounded-full bg-slate-700 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-white/5 px-4 py-2 text-sm text-slate-200 backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Job Portfolio Website
              </div>

              <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Aditya Krishna
                <span className="block text-slate-300">
                  Data, Business, and Technology Portfolio
                </span>
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
                Proactive and dedicated professional with a foundation in administration,
                consulting, data analytics, finance, and business operations. My
                experience spans analytics dashboards, modelling, reporting,
                stakeholder support, and practical business problem solving.
              </p>

              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-400">
                I enjoy turning data into practical insights, building strong visual
                stories, and presenting technical work in a way decision makers can
                understand and act on. I am targeting roles where analytics,
                reporting, operations, and business support come together.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:adityakrishnat.r2001@gmail.com"
                  className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-slate-200"
                >
                  Contact Me
                </a>
                <a
                  href="#projects"
                  className="rounded-2xl border border-slate-600 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Projects
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {QUICK_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-slate-700 bg-white/5 p-4 backdrop-blur"
                  >
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="grid gap-6"
            >
              <div className="rounded-[28px] border border-slate-700 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <SectionTitle eyebrow="Portfolio Snapshot" title="Project Growth" />
                  <div className="rounded-2xl bg-slate-800 p-3 text-slate-200">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={growthData}>
                      <defs>
                        <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.45} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0.04} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis dataKey="year" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#60a5fa"
                        fill="url(#growthFill)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[28px] border border-slate-700 bg-white/5 p-6 backdrop-blur-xl">
                  <h3 className="text-lg font-semibold text-white">Based in</h3>
                  <div className="mt-4 flex items-center gap-3 text-slate-300">
                    <MapPin className="h-5 w-5 text-slate-400" />
                    Clayton, VIC 3168
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-slate-300">
                    <Phone className="h-5 w-5 text-slate-400" />
                    0468880533
                  </div>
                  <div className="mt-3 flex items-center gap-3 text-slate-300">
                    <Mail className="h-5 w-5 text-slate-400" />
                    adityakrishnat.r2001@gmail.com
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-700 bg-white/5 p-6 backdrop-blur-xl">
                  <h3 className="text-lg font-semibold text-white">Focus Areas</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {roles.slice(0, 4).map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-2 text-sm text-slate-200"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                <Database className="h-5 w-5" />
              </div>
              <SectionTitle eyebrow="About Me" title="A business-minded analytics profile" />
            </div>
            <p className="mt-6 text-sm leading-8 text-slate-700">
              Over the past two years, I have completed a wide range of academic,
              consulting-style, and practical projects involving dashboard development,
              business reporting, predictive modelling, technical analysis, and visual storytelling.
              Alongside project work, I have also built hands-on experience in operations support,
              administration, and data accuracy in fast-paced environments.
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-600">
              This combination gives me a balanced profile: I can work with data,
              communicate clearly, support business processes, and present insights in a structured way.
              I am especially interested in graduate and entry-level opportunities across reporting,
              analytics, business intelligence, and operations.
            </p>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <SectionTitle eyebrow="Role Alignment" title="Target Roles" />
            <div className="mt-6 flex flex-wrap gap-3">
              {roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <SectionTitle eyebrow="Capabilities" title="Skill Strengths" />
              <BarChart3 className="h-5 w-5 text-slate-600" />
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={skillBars} layout="vertical" margin={{ left: 10, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#64748b" />
                  <YAxis dataKey="name" type="category" stroke="#64748b" width={120} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[8, 8, 8, 8]}>
                    {skillBars.map((_, index) => (
                      <Cell key={`bar-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <SectionTitle eyebrow="Portfolio Mix" title="Domain Exposure" />
              <Target className="h-5 w-5 text-slate-600" />
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={domainMix}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    innerRadius={52}
                    paddingAngle={3}
                  >
                    {domainMix.map((_, index) => (
                      <Cell key={`pie-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {domainMix.map((item, index) => (
                <div key={item.name} className="flex items-center gap-3 text-sm text-slate-700">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                  />
                  {item.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <SectionTitle eyebrow="Tools and Methods" title="Core Skills" />
          <div className="mt-6 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
          <SectionTitle eyebrow="Professional Experience Snapshot" title="Experience That Supports the Portfolio" />
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {experienceHighlights.map((item) => (
              <div key={`${item.company}-${item.role}`} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-medium text-slate-500">{item.company}</p>
                <h3 className="mt-1 text-xl font-semibold text-slate-900">{item.role}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm text-slate-500">Portfolio Highlights</p>
          <h2 className="text-3xl font-semibold text-slate-900">Featured Projects</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">
            A richer look at selected projects across analytics, AI, business intelligence,
            and storytelling. Each project shows a different part of how I approach technical
            work and business problems.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative h-56 overflow-hidden">
                  <PortfolioImage src={project.image} alt={project.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/20 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-900/75 px-3 py-2 text-xs text-white backdrop-blur">
                    <Icon className="h-4 w-4 text-slate-300" />
                    <span>{project.category}</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-sm font-medium text-slate-500">{project.tools}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-900">{project.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-700">{project.summary}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.impact.map((item) => (
                      <span
                        key={`${project.title}-${item}`}
                        className="rounded-full border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">Outcome:</span> {project.outcome}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="rounded-[30px] border border-slate-200 bg-slate-900 p-8 shadow-sm">
          <p className="text-sm text-slate-400">Career Story</p>
          <h2 className="text-3xl font-semibold text-white">Portfolio Journey</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {JOURNEY.map((item) => (
              <div key={item.year} className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
                <p className="text-sm font-semibold text-slate-300">{item.year}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-sm">
          <SectionTitle eyebrow="Employer Fit" title="Why Hire Me" />
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: "Business-ready communication",
                text: "I can explain technical and analytical work in a clear, practical, and structured way.",
              },
              {
                title: "Strong analytical base",
                text: "My projects show experience with dashboards, modelling, forecasting, AI, and business reporting.",
              },
              {
                title: "Adaptable across domains",
                text: "I have worked across social impact, finance, business intelligence, hospitality, and technical coursework.",
              },
              {
                title: "Growth mindset",
                text: "I am eager to learn quickly and contribute in a role where I can grow into a strong analytics professional.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-700">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <SectionTitle eyebrow="Contact" title="Let's connect" />
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-700">
                I am currently looking for opportunities in business analytics, data,
                reporting, operations, and technology-enabled support roles.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="mailto:adityakrishnat.r2001@gmail.com"
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Email Me
                </a>
                <a
                  href="https://www.linkedin.com/in/adityakrishnatr/"
                  className="rounded-2xl border border-slate-300 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  View LinkedIn
                </a>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-slate-500" />
                  <span>0468880533</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-slate-500" />
                  <span>adityakrishnat.r2001@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-slate-500" />
                  <span>Clayton, VIC 3168</span>
                </div>
                <div className="flex items-center gap-3">
                  <ChevronRight className="h-5 w-5 text-slate-500" />
                  <span>linkedin.com/in/adityakrishnatr</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
