import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Layers,
  Code2,
  Palette,
  Video,
  Globe,
  Mail,
  BarChart3,
  Sparkles,
  ArrowRight,
  Quote,
} from "lucide-react";
import { FeatureCard } from "../components/FeatureCard";
import { ScreenshotGallery } from "../components/ScreenshotGallery";
import { cn } from "../lib/utils";

interface HomePageProps {
  version: "1" | "2" | "3";
}

export function HomePage({ version }: HomePageProps) {
  const basePath = `/${version}`;
  const isVersion2 = version === "2";

  const screenshots = [
    { 
      src: "/screenshots/dashboard.png", 
      title: isVersion2 ? "Your Command Center" : "Dashboard Overview", 
      description: isVersion2 
        ? "Everything you need, right where you need it. No more tab-hopping like a maniac."
        : "Get insights into your portfolio performance at a glance" 
    },
    { 
      src: "/screenshots/projects.png", 
      title: isVersion2 ? "Project Paradise" : "Project Management", 
      description: isVersion2 
        ? "Upload once, showcase everywhere. Your work deserves better than a messy folder."
        : "Organize and showcase your projects with ease" 
    },
    { 
      src: "/screenshots/skills.png", 
      title: isVersion2 ? "Skill Showoff" : "Skills Section", 
      description: isVersion2 
        ? "Brag a little. You've earned it. Show the world what you're made of."
        : "Highlight your technical expertise and tools" 
    },
    { 
      src: "/screenshots/testimonials.png", 
      title: isVersion2 ? "Love Letters" : "Client Testimonials", 
      description: isVersion2 
        ? "Collect all those nice things people say about you. Future you will thank present you."
        : "Display feedback from satisfied clients" 
    },
    { 
      src: "/screenshots/messages.png", 
      title: isVersion2 ? "Opportunity Inbox" : "Message Center", 
      description: isVersion2 
        ? "New client inquiries without the chaos. Finally, your DMs make sense."
        : "Manage inquiries from potential clients" 
    },
    { 
      src: "/screenshots/blogs.png", 
      title: isVersion2 ? "Thoughts & Hot Takes" : "Blog Management", 
      description: isVersion2 
        ? "Share your wisdom, rant about industry trends, or just document your journey."
        : "Share your thoughts and expertise" 
    },
    { 
      src: "/screenshots/login.png", 
      title: isVersion2 ? "Fort Knox Security" : "Secure Access", 
      description: isVersion2 
        ? "Your data stays yours. We don't mess around with security."
        : "Protected admin panel with authentication" 
    },
  ];

  const features = isVersion2 ? [
    {
      icon: Layers,
      title: "Project Playground",
      description: "Drag, drop, done. Managing your projects shouldn't feel like filing taxes. Our visual editor makes it stupid simple.",
    },
    {
      icon: Code2,
      title: "Skill Showcase",
      description: "Flex your tech stack. Whether you code in Python or speak fluent Figma, show it off with style.",
    },
    {
      icon: Palette,
      title: "Blog Without Borders",
      description: "Write about your wins, your fails, and everything in between. Your voice, your platform, zero compromises.",
    },
    {
      icon: Video,
      title: "Testimonial Trophy Case",
      description: "Collect raving reviews like Pokemon cards. Nothing sells your skills better than happy clients shouting about them.",
    },
    {
      icon: Mail,
      title: "Inbox Zero Anxiety",
      description: "Client inquiries organized by magic (okay, by smart filters). No more 'where did that email go?' moments.",
    },
    {
      icon: Globe,
      title: "API Superpowers",
      description: "Connect this bad boy to literally any portfolio site. One dashboard to rule them all. It's like having a remote control for your entire online presence.",
    },
  ] : [
    {
      icon: Layers,
      title: "Project Management",
      description: "Add, edit, and organize your portfolio projects with rich media support and categorization.",
    },
    {
      icon: Code2,
      title: "Skills Showcase",
      description: "Display your technical skills and expertise with customizable skill levels and categories.",
    },
    {
      icon: Palette,
      title: "Blog Platform",
      description: "Share your insights, tutorials, and updates with a built-in blog management system.",
    },
    {
      icon: Video,
      title: "Testimonials",
      description: "Collect and display client testimonials to build trust and credibility.",
    },
    {
      icon: Mail,
      title: "Client Messages",
      description: "Receive and manage inquiries from potential clients directly in your dashboard.",
    },
    {
      icon: Globe,
      title: "API Integration",
      description: "Connect your admin panel to any portfolio website via our powerful REST API.",
    },
  ];

  const testimonials = isVersion2 ? [
    {
      name: "Sarah Chen",
      role: "3D Designer & Animator",
      content: "Holy sh*t, this actually works?! Finally, a tool that doesn't make me want to throw my laptop out the window. My portfolio updates itself now. Magic.",
      avatar: "SC",
    },
    {
      name: "Marcus Johnson",
      role: "Full Stack Developer",
      content: "Clean code, zero BS documentation. Had my portfolio connected in under an hour while sipping coffee. 10/10 would code again.",
      avatar: "MJ",
    },
    {
      name: "Emily Rodriguez",
      role: "Motion Graphics Artist",
      content: "Finally, a portfolio solution that gets creative professionals. No more explaining to devs what I need. I just... do it. Revolutionary.",
      avatar: "ER",
    },
  ] : [
    {
      name: "Sarah Chen",
      role: "3D Designer",
      content: "This admin panel transformed how I manage my portfolio. The API integration was seamless!",
      avatar: "SC",
    },
    {
      name: "Marcus Johnson",
      role: "Full Stack Developer",
      content: "Clean code, great documentation. I had my portfolio connected in under an hour.",
      avatar: "MJ",
    },
    {
      name: "Emily Rodriguez",
      role: "Motion Graphics Artist",
      content: "Finally, a portfolio solution that understands creative professionals. Highly recommended!",
      avatar: "ER",
    },
  ];

  const heroStyles = {
    "1": {
      bg: "bg-gradient-to-b from-blue-50 to-white",
      title: "text-gray-900",
      subtitle: "text-gray-600",
      primaryButton: "bg-blue-600 text-white hover:bg-blue-700",
      secondaryButton: "bg-white text-gray-900 border-2 border-gray-200 hover:border-blue-600 hover:text-blue-600",
      gradient: "from-blue-600 to-cyan-500",
    },
    "2": {
      bg: "bg-[#020617]",
      title: "text-white",
      subtitle: "text-slate-400",
      primaryButton: "bg-gradient-to-r from-violet-600 to-cyan-600 text-white hover:from-violet-500 hover:to-cyan-500",
      secondaryButton: "bg-slate-800/80 text-white border-2 border-violet-500/30 hover:border-cyan-500/50 hover:bg-slate-800",
      gradient: "from-violet-400 via-cyan-400 to-violet-400",
    },
    "3": {
      bg: "bg-gradient-to-br from-purple-950 via-pink-950 to-slate-950",
      title: "text-white",
      subtitle: "text-purple-200",
      primaryButton: "bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:from-pink-400 hover:to-purple-400",
      secondaryButton: "bg-purple-950/50 text-white border-2 border-purple-800/50 hover:border-pink-500 hover:text-pink-300",
      gradient: "from-pink-400 via-purple-400 to-cyan-400",
    },
  };

  const sectionStyles = {
    "1": {
      featuresBg: "bg-white",
      testimonialsBg: "bg-gray-50",
      ctaBg: "bg-blue-600",
      cardBg: "bg-white",
      text: "text-gray-900",
      subtext: "text-gray-600",
    },
    "2": {
      featuresBg: "bg-[#020617]",
      testimonialsBg: "bg-[#0f172a]",
      ctaBg: "bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600",
      cardBg: "bg-slate-900/50",
      text: "text-white",
      subtext: "text-slate-400",
    },
    "3": {
      featuresBg: "bg-slate-950",
      testimonialsBg: "bg-gradient-to-b from-slate-950 to-purple-950",
      ctaBg: "bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600",
      cardBg: "bg-purple-950/30",
      text: "text-white",
      subtext: "text-purple-200/70",
    },
  };

  const hero = heroStyles[version];
  const section = sectionStyles[version];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className={cn("pt-32 pb-20 relative overflow-hidden", hero.bg)}>
        {/* Background effects for v2 */}
        {isVersion2 && (
          <>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className={cn(
                "inline-flex items-center px-4 py-2 rounded-full text-sm font-medium mb-8",
                version === "1" ? "bg-blue-100 text-blue-700" :
                version === "2" ? "bg-violet-500/10 border border-violet-500/20 text-violet-300" :
                "bg-pink-500/20 text-pink-300"
              )}>
                <Sparkles className="h-4 w-4 mr-2" />
                {isVersion2 ? "The Portfolio Tool You Wish Existed" : "Now with API Integration"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={cn(
                "text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight",
                hero.title
              )}
            >
              {isVersion2 ? (
                <>
                  Dude, Stop Updating Your{" "}
                  <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent animate-gradient">
                    Portfolio
                  </span>{" "}
                  Like It&apos;s 2010
                </>
              ) : (
                <>
                  Your Portfolio,{" "}
                  <span className={cn("bg-gradient-to-r bg-clip-text text-transparent", hero.gradient)}>
                    Supercharged
                  </span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={cn(
                "text-lg md:text-xl mb-10 max-w-2xl mx-auto",
                hero.subtitle
              )}
            >
              {isVersion2 
                ? "One dashboard. Zero headaches. Infinite possibilities. Join 500+ pros who've reclaimed 10+ hours/week managing their portfolios. No spreadsheets. No chaos. Just pure, organized magic."
                : "The ultimate portfolio management solution for developers, designers, and creators. Self-hosted, API-powered, and completely customizable."
              }
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to={`${basePath}/pricing`}
                className={cn(
                  "group px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center shadow-lg hover:shadow-xl hover:scale-105",
                  hero.primaryButton,
                  isVersion2 && "shadow-violet-500/25 hover:shadow-violet-500/40"
                )}
              >
                {isVersion2 ? "Let's Do This" : "Get Started"}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to={`${basePath}/features`}
                className={cn(
                  "px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300",
                  hero.secondaryButton
                )}
              >
                {isVersion2 ? "Show Me The Goods" : "View Features"}
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {(isVersion2 ? [
                { value: "500+", label: "Happy Humans" },
                { value: "10k+", label: "Projects Organized" },
                { value: "99.9%", label: "Uptime (We Don't Sleep)" },
                { value: "4.9/5", label: "Would Recommend to Mom" },
              ] : [
                { value: "500+", label: "Active Users" },
                { value: "10k+", label: "Projects Managed" },
                { value: "99.9%", label: "Uptime" },
                { value: "4.9/5", label: "Rating" },
              ]).map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={cn("text-3xl md:text-4xl font-bold", hero.title)}>
                    {stat.value}
                  </div>
                  <div className={cn("text-sm mt-1", hero.subtitle)}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Screenshot Gallery */}
      <ScreenshotGallery version={version} screenshots={screenshots} />

      {/* Features Section */}
      <section className={cn("py-20", section.featuresBg)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", section.text)}>
              {isVersion2 ? "Everything You Need (And Nothing You Don't)" : "Everything You Need"}
            </h2>
            <p className={cn("text-lg max-w-2xl mx-auto", section.subtext)}>
              {isVersion2 
                ? "Powerful features that actually make sense. No bloat, no fluff, just the good stuff."
                : "Powerful features to manage your portfolio professionally"
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                version={version}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={cn("py-20", isVersion2 ? "bg-[#0f172a]" : version === "1" ? "bg-gray-50" : "bg-slate-900")}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", section.text)}>
              {isVersion2 ? "How To Get Started (It's Stupid Easy)" : "How It Works"}
            </h2>
            <p className={cn("text-lg max-w-2xl mx-auto", section.subtext)}>
              {isVersion2 
                ? "Three steps. That's it. No PhD required."
                : "Get your portfolio management system up and running in three simple steps"
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(isVersion2 ? [
              {
                step: "01",
                title: "Snag The Code",
                description: "Buy once, own forever. Get the full source code and docs that don't suck.",
                icon: Code2,
              },
              {
                step: "02",
                title: "Deploy & Chill",
                description: "Push to your host of choice. Takes like 10 minutes. Seriously.",
                icon: BarChart3,
              },
              {
                step: "03",
                title: "Connect Everything",
                description: "Plug our API into your portfolio site. Boom, you're done. Go grab a coffee.",
                icon: Globe,
              },
            ] : [
              {
                step: "01",
                title: "Get the Code",
                description: "Purchase your license and receive the complete source code with documentation.",
                icon: Code2,
              },
              {
                step: "02",
                title: "Deploy & Configure",
                description: "Deploy to your preferred hosting platform and configure your database.",
                icon: BarChart3,
              },
              {
                step: "03",
                title: "Connect Portfolio",
                description: "Use our REST API to connect your admin panel to your portfolio website.",
                icon: Globe,
              },
            ]).map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative p-8 rounded-2xl text-center",
                  version === "1" ? "bg-white border border-gray-200" :
                  version === "2" ? "bg-slate-800/50 border border-violet-500/20 backdrop-blur-sm" :
                  "bg-purple-950/30 border border-purple-800/50"
                )}
              >
                <span className={cn(
                  "absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold",
                  version === "1" ? "bg-blue-600 text-white" :
                  version === "2" ? "bg-gradient-to-r from-violet-500 to-cyan-500 text-white" :
                  "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                )}>
                  {item.step}
                </span>
                <item.icon className={cn(
                  "h-12 w-12 mx-auto mb-4",
                  version === "1" ? "text-blue-600" :
                  version === "2" ? "text-violet-400" :
                  "text-pink-400"
                )} />
                <h3 className={cn("text-xl font-semibold mb-2", section.text)}>
                  {item.title}
                </h3>
                <p className={cn("text-sm", section.subtext)}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={cn("py-20", section.testimonialsBg)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={cn("text-3xl md:text-4xl font-bold mb-4", section.text)}>
              {isVersion2 ? "Real Humans, Real Results" : "Loved by Creators"}
            </h2>
            <p className={cn("text-lg max-w-2xl mx-auto", section.subtext)}>
              {isVersion2 
                ? "Don't just take our word for it. Here's what actual humans are saying."
                : "See what our users are saying about AdminPortfolio"
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative p-8 rounded-2xl",
                  version === "1" ? "bg-white border border-gray-200" :
                  version === "2" ? "bg-slate-800/50 border border-violet-500/20 backdrop-blur-sm" :
                  "bg-purple-950/30 border border-purple-800/50"
                )}
              >
                <Quote className={cn(
                  "h-8 w-8 mb-4",
                  version === "1" ? "text-blue-200" :
                  version === "2" ? "text-violet-500/30" :
                  "text-pink-500/30"
                )} />
                <p className={cn("text-sm mb-6 leading-relaxed", section.subtext)}>
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold",
                    version === "1" ? "bg-blue-100 text-blue-700" :
                    version === "2" ? "bg-violet-500/20 text-violet-300" :
                    "bg-pink-500/20 text-pink-300"
                  )}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className={cn("font-semibold text-sm", section.text)}>
                      {testimonial.name}
                    </div>
                    <div className={cn("text-xs", section.subtext)}>
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={cn("py-20", section.ctaBg)}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isVersion2 ? "Ready To Stop Hating Portfolio Updates?" : "Ready to Transform Your Portfolio?"}
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              {isVersion2 
                ? "Join 500+ pros who said 'screw it' to the old way and never looked back."
                : "Join hundreds of creators and developers who have upgraded their portfolio management."
              }
            </p>
            <Link
              to={`${basePath}/pricing`}
              className="inline-flex items-center px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
            >
              {isVersion2 ? "Let's Fix This Already" : "Get Started Today"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}