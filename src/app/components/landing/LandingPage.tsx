import { useState } from "react";
import { useNavigate } from "react-router";
import {
  GraduationCap, Brain, BarChart2, BookOpen, Users, Shield,
  ChevronDown, Star, Check, ArrowRight, Play, Zap,
  MessageSquare, Globe, Clock, Award, ChevronRight, Menu, X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const features = [
  { icon: Brain, color: "from-purple-500 to-indigo-600", title: "AI-Powered Analytics", desc: "Predict student risk levels with ML, get actionable recommendations before students fall behind." },
  { icon: BookOpen, color: "from-blue-500 to-cyan-600", title: "Smart Course Management", desc: "Create, publish and manage courses with drag-and-drop content upload and structured curricula." },
  { icon: BarChart2, color: "from-green-500 to-emerald-600", title: "Advanced Analytics", desc: "Real-time dashboards for admins, teachers, and students with progress tracking and grade analytics." },
  { icon: Users, color: "from-orange-500 to-amber-600", title: "Multi-Role Platform", desc: "Tailored experiences for administrators, teachers, and students — all in one unified platform." },
  { icon: Shield, color: "from-red-500 to-rose-600", title: "Secure & Compliant", desc: "Enterprise-grade security with role-based access control and comprehensive audit logs." },
  { icon: Globe, color: "from-teal-500 to-cyan-600", title: "Accessible Anywhere", desc: "Fully responsive design works seamlessly on desktop, tablet, and mobile devices." },
];

const steps = [
  { num: "01", title: "Create Your Account", desc: "Sign up as a student, teacher, or administrator. Verify your email and set up your profile in minutes." },
  { num: "02", title: "Set Up Your Courses", desc: "Teachers create structured courses, upload materials (PDF, video), and set assignments with deadlines." },
  { num: "03", title: "Learn & Analyze", desc: "Students progress through content, submit work, and receive AI-powered insights on their performance." },
];

const roleBenefits = [
  {
    role: "Administrator",
    color: "from-purple-500 to-indigo-600",
    icon: Shield,
    benefits: ["Complete user management with role assignment", "Teacher approval workflow", "Platform-wide analytics dashboard", "Course catalog management", "System configuration & settings"],
  },
  {
    role: "Teacher",
    color: "from-blue-500 to-cyan-600",
    icon: BookOpen,
    benefits: ["Create and publish courses with rich content", "Drag & drop file uploads (PDF, MP4)", "Grade submissions with detailed feedback", "AI risk analysis for early intervention", "Assignment & deadline management"],
  },
  {
    role: "Student",
    color: "from-green-500 to-emerald-600",
    icon: GraduationCap,
    benefits: ["Browse and enroll in course catalog", "Inline PDF viewer & video player", "Submit assignments and track grades", "View personal progress & analytics", "Profile management & notifications"],
  },
];

const testimonials = [
  { name: "Sarah Chen", role: "University Director", avatar: "SC", color: "bg-purple-500", text: "EduFlow transformed how our department manages 500+ students. The AI risk analysis caught struggling students weeks before they would have failed.", rating: 5 },
  { name: "Prof. Marcus Williams", role: "Computer Science Teacher", avatar: "MW", color: "bg-blue-500", text: "Creating and managing courses has never been easier. The submission grading workflow saves me hours every week.", rating: 5 },
  { name: "Emily Rodriguez", role: "Graduate Student", avatar: "ER", color: "bg-green-500", text: "I love being able to see my progress in real-time. The grade analytics help me understand where I need to focus.", rating: 5 },
  { name: "Dr. James Park", role: "Department Head", avatar: "JP", color: "bg-orange-500", text: "The admin dashboard gives us unprecedented visibility into our institution's performance. A game-changer.", rating: 4 },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "Perfect for small classes",
    color: "border-gray-200",
    features: ["Up to 50 students", "5 courses", "Basic analytics", "Email support", "PDF uploads"],
    cta: "Get Started Free",
    ctaStyle: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    desc: "For growing institutions",
    color: "border-blue-600",
    popular: true,
    features: ["Up to 500 students", "Unlimited courses", "AI risk analytics", "Priority support", "Video uploads", "Custom branding", "Advanced reports"],
    cta: "Start Free Trial",
    ctaStyle: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200",
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    desc: "For large universities",
    color: "border-gray-200",
    features: ["Unlimited students", "Unlimited courses", "Advanced AI analytics", "Dedicated support", "SSO integration", "Custom integrations", "SLA guarantee", "White-label option"],
    cta: "Contact Sales",
    ctaStyle: "border-2 border-gray-300 text-gray-700 hover:bg-gray-50",
  },
];

const faqs = [
  { q: "How does the AI risk analysis work?", a: "Our AI analyzes student engagement, submission rates, grade trends, and participation patterns to calculate a risk score. It uses machine learning to identify students who may be struggling before their grades decline significantly." },
  { q: "Can teachers upload video content?", a: "Yes! Teachers can upload MP4 videos, PDFs, and other document types via drag-and-drop. Videos are stored securely and streamed directly within the course viewer." },
  { q: "How does the teacher approval process work?", a: "Teachers register and their accounts are set to pending. Administrators review their credentials and approve or reject via the approval workflow. Approved teachers gain full access to course creation." },
  { q: "Is EduFlow mobile-friendly?", a: "Absolutely. EduFlow is built with a responsive-first design that works seamlessly on all devices — desktop, tablet, and mobile." },
  { q: "What file formats are supported for assignments?", a: "Students can submit any file type including PDF, DOCX, PPTX, images, and ZIP archives. Teachers can also accept text-based submissions directly in the platform." },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
              <GraduationCap size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EduFlow</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-blue-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-blue-600 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-blue-600 transition-colors">FAQ</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
            >
              Get Started
            </button>
          </div>
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-4">
            <a href="#features" className="block text-gray-700">Features</a>
            <a href="#how-it-works" className="block text-gray-700">How it Works</a>
            <a href="#pricing" className="block text-gray-700">Pricing</a>
            <a href="#faq" className="block text-gray-700">FAQ</a>
            <div className="flex gap-3 pt-2">
              <button onClick={() => navigate("/login")} className="flex-1 py-2 border border-gray-200 rounded-xl text-sm">Sign In</button>
              <button onClick={() => navigate("/register")} className="flex-1 py-2 bg-blue-600 text-white rounded-xl text-sm">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white pt-20 pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.1)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(37,99,235,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100 mb-6">
              <Zap size={14} />
              AI-Powered Learning Management
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              The Future of
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Education</span>
              <br />is Here
            </h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              EduFlow combines powerful course management with AI-driven student analytics to help institutions deliver exceptional learning outcomes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => navigate("/register")}
                className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-0.5"
              >
                Get Started Free
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate("/admin/dashboard")}
                className="flex items-center gap-2 px-8 py-4 bg-white text-gray-700 rounded-2xl font-medium hover:bg-gray-50 transition-all border border-gray-200 shadow-sm"
              >
                <Play size={16} className="text-blue-600" />
                View Demo
              </button>
            </div>
            <p className="mt-6 text-sm text-gray-400">No credit card required · Free forever for small classes</p>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-5xl rounded-3xl overflow-hidden shadow-2xl shadow-gray-900/20 border border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbiUyMHBsYXRmb3JtJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NDM1NTg5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="EduFlow Dashboard"
                className="w-full object-cover"
                style={{ height: "420px" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent" />

              {/* Floating Cards */}
              <div className="absolute top-6 left-6 bg-white rounded-2xl shadow-xl p-3 border border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center">
                    <Users size={14} className="text-green-600" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900">1,248</div>
                    <div className="text-xs text-gray-500">Active Students</div>
                  </div>
                </div>
              </div>
              <div className="absolute top-6 right-6 bg-white rounded-2xl shadow-xl p-3 border border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Brain size={14} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-gray-900">92%</div>
                    <div className="text-xs text-gray-500">AI Accuracy</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "50K+", label: "Students Enrolled" },
            { value: "1,200+", label: "Courses Available" },
            { value: "98%", label: "Satisfaction Rate" },
            { value: "40+", label: "Institutions" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Features</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Everything you need to teach effectively</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">A complete toolkit for modern education — from course creation to AI-powered student support.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-md`}>
                  <f.icon size={22} className="text-white" />
                </div>
                <h3 className="text-gray-900 font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">How It Works</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Get started in 3 simple steps</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">EduFlow is designed to be simple for institutions and powerful for educators.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-3/4 w-1/2 h-px bg-gradient-to-r from-blue-200 to-transparent" />
                )}
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200">
                  <span className="text-2xl font-bold text-white">{step.num}</span>
                </div>
                <h3 className="text-gray-900 font-semibold text-lg mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Benefits */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">For Every Role</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Built for your entire institution</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Tailored experiences for everyone involved in the learning journey.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {roleBenefits.map((rb) => (
              <div key={rb.role} className="bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
                <div className={`bg-gradient-to-br ${rb.color} p-6`}>
                  <rb.icon size={32} className="text-white mb-3" />
                  <h3 className="text-white text-xl font-bold">{rb.role}</h3>
                </div>
                <div className="p-6 space-y-3">
                  {rb.benefits.map((b) => (
                    <div key={b} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={11} className="text-green-600" />
                      </div>
                      <span className="text-gray-600 text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Loved by educators worldwide</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#F8FAFC] rounded-3xl p-6 border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-semibold`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-semibold">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">Pricing</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Simple, transparent pricing</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Start free, scale as you grow. No hidden fees.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricing.map((plan) => (
              <div
                key={plan.name}
                className={`bg-white rounded-3xl p-8 border-2 ${plan.color} relative ${plan.popular ? "shadow-2xl shadow-blue-100 scale-105" : "shadow-sm"} transition-all hover:-translate-y-1 hover:shadow-xl`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-gray-900 font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <button
                  onClick={() => navigate("/register")}
                  className={`w-full py-3 rounded-xl font-medium text-sm transition-all mb-6 ${plan.ctaStyle}`}
                >
                  {plan.cta}
                </button>
                <div className="space-y-3">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check size={11} className="text-green-600" />
                      </div>
                      <span className="text-gray-600 text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 text-sm font-semibold uppercase tracking-wider">FAQ</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-gray-900 font-medium">{faq.q}</span>
                  <ChevronDown
                    size={18}
                    className={`text-gray-400 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-4 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to transform your institution?</h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">Join thousands of educators already using EduFlow to deliver better learning outcomes with AI-powered insights.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/register")}
              className="px-8 py-4 bg-white text-blue-700 rounded-2xl font-medium hover:bg-blue-50 transition-all shadow-xl"
            >
              Start Free Today
            </button>
            <button className="px-8 py-4 border-2 border-white/30 text-white rounded-2xl font-medium hover:bg-white/10 transition-all">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <GraduationCap size={20} className="text-white" />
                </div>
                <span className="text-white text-xl font-bold">EduFlow</span>
              </div>
              <p className="text-sm leading-relaxed text-gray-500 max-w-xs">
                AI-powered Learning Management System designed for modern educational institutions.
              </p>
              <div className="flex gap-3 mt-4">
                {["Twitter", "LinkedIn", "GitHub"].map((s) => (
                  <div key={s} className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center cursor-pointer hover:bg-gray-700 transition-colors">
                    <MessageSquare size={14} />
                  </div>
                ))}
              </div>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { title: "Support", links: ["Documentation", "Help Center", "Community", "Contact"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-4 text-sm">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2026 EduFlow. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
