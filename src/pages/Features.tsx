import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FolderKanban,
  Wrench,
  PenTool,
  MessageSquare,
  Mail,
  Globe,
  Database,
  Zap,
  Code,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { cn } from "../lib/utils";

interface FeaturesPageProps {
  version: "1" | "2" | "3";
}

export function FeaturesPage({ version }: FeaturesPageProps) {
  const basePath = `/${version}`;
  const isVersion2 = version === "2";

  const mainFeatures = isVersion2 ? [
    {
      icon: FolderKanban,
      title: "Project Playground",
      description: "Create and manage unlimited portfolio projects without the headache. Rich content, images, and organization that actually makes sense.",
      details: [
        "Rich text editor with markdown (for the nerds)",
        "Drag-and-drop image uploads (because clicking is exhausting)",
        "Smart categorization and tagging",
        "Featured projects that get the spotlight",
        "SEO-friendly URLs (Google will love you)",
      ],
      screenshot: "/screenshots/projects.png",
    },
    {
      icon: Wrench,
      title: "Skill Showcase",
      description: "Flex your technical expertise with customizable skill levels and visual representations that make you look like a total boss.",
      details: [
        "Visual skill bars (because numbers are boring)",
        "Organize by category (keep it tidy)",
        "Tech stack icons (show off your tools)",
        "Proficiency percentages (honest or aspirational, your call)",
        "Filter and sort capabilities",
      ],
      screenshot: "/screenshots/skills.png",
    },
    {
      icon: PenTool,
      title: "Blog Without Borders",
      description: "Share your expertise with a blogging system that doesn't suck. Built right into your admin panel.",
      details: [
        "Rich text editing (no HTML required)",
        "Schedule posts (set it and forget it)",
        "Draft and published states (work in peace)",
        "Tags and categories (stay organized)",
        "Reading time estimation (set expectations)",
      ],
      screenshot: "/screenshots/blogs.png",
    },
    {
      icon: MessageSquare,
      title: "Testimonial Trophy Case",
      description: "Build trust by showcasing feedback from clients who actually love your work. Collect them like Pokemon cards.",
      details: [
        "Beautiful testimonial cards (make them look good)",
        "Client avatars and details (humanize it)",
        "Star ratings (5 stars or bust)",
        "Featured testimonials (best of the best)",
        "Category organization (keep 'em sorted)",
      ],
      screenshot: "/screenshots/testimonials.png",
    },
    {
      icon: Mail,
      title: "Message Center",
      description: "Receive and manage inquiries from potential clients directly in your dashboard. No more scattered emails.",
      details: [
        "Contact form submissions (direct to dashboard)",
        "Email notifications (never miss an opportunity)",
        "Message organization (tidy inbox = tidy mind)",
        "Quick reply functionality (respond fast)",
        "Spam filtering (keep the junk out)",
      ],
      screenshot: "/screenshots/messages.png",
    },
    {
      icon: Globe,
      title: "API Superpowers",
      description: "Connect your admin panel to any portfolio website using our powerful REST API. One dashboard to rule them all.",
      details: [
        "Complete REST API endpoints (all the data)",
        "JWT authentication (secure AF)",
        "CORS support (works everywhere)",
        "Rate limiting (stay safe)",
        "Documentation that makes sense (finally)",
      ],
      screenshot: "/screenshots/dashboard.png",
    },
  ] : [
    {
      icon: FolderKanban,
      title: "Project Management",
      description: "Create and manage unlimited portfolio projects with rich content, images, and categorization.",
      details: [
        "Rich text editor with markdown support",
        "Image galleries with drag-and-drop upload",
        "Project categorization and tagging",
        "Featured project highlighting",
        "SEO-friendly URLs and meta tags",
      ],
      screenshot: "/screenshots/projects.png",
    },
    {
      icon: Wrench,
      title: "Skills Showcase",
      description: "Display your technical expertise with customizable skill levels and visual representations.",
      details: [
        "Visual skill level indicators",
        "Category-based organization",
        "Icon support for technologies",
        "Proficiency percentages",
        "Filter and sort capabilities",
      ],
      screenshot: "/screenshots/skills.png",
    },
    {
      icon: PenTool,
      title: "Blog Platform",
      description: "Share your expertise with a powerful blogging system built right into your admin panel.",
      details: [
        "Rich text editing with formatting",
        "Scheduled publishing",
        "Draft and published states",
        "Tag and category management",
        "Reading time estimation",
      ],
      screenshot: "/screenshots/blogs.png",
    },
    {
      icon: MessageSquare,
      title: "Client Testimonials",
      description: "Build trust by showcasing feedback from satisfied clients and collaborators.",
      details: [
        "Rich testimonial cards",
        "Client avatars and details",
        "Star ratings",
        "Featured testimonials",
        "Category organization",
      ],
      screenshot: "/screenshots/testimonials.png",
    },
    {
      icon: Mail,
      title: "Message Center",
      description: "Receive and manage inquiries from potential clients directly in your dashboard.",
      details: [
        "Contact form submissions",
        "Email notification system",
        "Message organization",
        "Quick reply functionality",
        "Spam filtering",
      ],
      screenshot: "/screenshots/messages.png",
    },
    {
      icon: Globe,
      title: "API Integration",
      description: "Connect your admin panel to any portfolio website using our powerful REST API.",
      details: [
        "Complete REST API endpoints",
        "JSON Web Token authentication",
        "CORS support",
        "Rate limiting",
        "Comprehensive documentation",
      ],
      screenshot: "/screenshots/dashboard.png",
    },
  ];

  const techStack = [
    { name: "Next.js", icon: Code, description: isVersion2 ? "React framework that actually works" : "React framework for production" },
    { name: "Turso", icon: Database, description: isVersion2 ? "SQLite but make it cool" : "Edge SQLite database" },
    { name: "Drizzle ORM", icon: Database, description: isVersion2 ? "Type-safe SQL (fancy)" : "Type-safe SQL-like ORM" },
    { name: "shadcn/ui", icon: Zap, description: isVersion2 ? "UI components that don't suck" : "Beautiful UI components" },
    { name: "TypeScript", icon: Code, description: isVersion2 ? "Types for days" : "Type-safe development" },
    { name: "Tailwind CSS", icon: Zap, description: isVersion2 ? "Utility-first (and first-class)" : "Utility-first CSS framework" },
  ];

  const pageStyles = {
    "1": {
      bg: "bg-white",
      title: "text-gray-900",
      subtitle: "text-gray-600",
      sectionBg: "bg-gray-50",
      cardBg: "bg-white",
      cardBorder: "border-gray-200",
      ctaBg: "bg-blue-600",
    },
    "2": {
      bg: "bg-[#020617]",
      title: "text-white",
      subtitle: "text-slate-400",
      sectionBg: "bg-[#0f172a]",
      cardBg: "bg-slate-800/50",
      cardBorder: "border-violet-500/20",
      ctaBg: "bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600",
    },
    "3": {
      bg: "bg-gradient-to-b from-slate-950 to-purple-950",
      title: "text-white",
      subtitle: "text-purple-200",
      sectionBg: "bg-purple-950/30",
      cardBg: "bg-purple-950/50",
      cardBorder: "border-purple-800/50",
      ctaBg: "bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600",
    },
  };

  const styles = pageStyles[version];

  return (
    <div className={cn("min-h-screen pt-24", styles.bg)}>
      {/* Hero */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className={cn("text-4xl md:text-5xl font-bold mb-6", styles.title)}>
              {isVersion2 ? "Features That Don't Suck" : "Powerful Features for Your Portfolio"}
            </h1>
            <p className={cn("text-lg md:text-xl", styles.subtitle)}>
              {isVersion2 
                ? "Everything you need to manage your portfolio without the bloat. No fluff, just the good stuff."
                : "Everything you need to manage and showcase your work professionally"
              }
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className={cn("py-20", styles.sectionBg)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={cn(
                  "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
                  index % 2 === 1 && "lg:flex-row-reverse"
                )}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={cn(
                    "inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-6",
                    version === "1" ? "bg-blue-100" :
                    version === "2" ? "bg-violet-500/20" :
                    "bg-pink-500/20"
                  )}>
                    <feature.icon className={cn(
                      "h-7 w-7",
                      version === "1" ? "text-blue-600" :
                      version === "2" ? "text-violet-400" :
                      "text-pink-400"
                    )} />
                  </div>
                  <h2 className={cn("text-3xl font-bold mb-4", styles.title)}>
                    {feature.title}
                  </h2>
                  <p className={cn("text-lg mb-6", styles.subtitle)}>
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle2 className={cn(
                          "h-5 w-5 mt-0.5 flex-shrink-0",
                          version === "1" ? "text-blue-600" :
                          version === "2" ? "text-violet-400" :
                          "text-pink-400"
                        )} />
                        <span className={cn("text-sm", styles.subtitle)}>
                          {detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={cn(
                  "relative rounded-2xl overflow-hidden border-2 shadow-2xl",
                  styles.cardBorder,
                  version === "1" ? "border-gray-200" :
                  version === "2" ? "border-violet-500/20" :
                  "border-purple-800/50"
                )}>
                  <img
                    src={feature.screenshot}
                    alt={feature.title}
                    className="w-full h-auto"
                  />
                  <div className={cn(
                    "absolute inset-0 pointer-events-none",
                    version === "1" ? "bg-gradient-to-t from-white/20 to-transparent" :
                    version === "2" ? "bg-gradient-to-t from-violet-950/20 to-transparent" :
                    "bg-gradient-to-t from-purple-950/20 to-transparent"
                  )} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className={cn("py-20", styles.bg)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className={cn("text-3xl font-bold mb-4", styles.title)}>
              {isVersion2 ? "Built With The Cool Tech" : "Built with Modern Technology"}
            </h2>
            <p className={cn("text-lg max-w-2xl mx-auto", styles.subtitle)}>
              {isVersion2 
                ? "Powered by the best tools in the biz. We don't mess around with outdated junk."
                : "Powered by the best tools in the industry for performance and reliability"
              }
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-6 rounded-xl border text-center transition-all duration-300 hover:scale-105",
                  styles.cardBg,
                  styles.cardBorder
                )}
              >
                <tech.icon className={cn(
                  "h-8 w-8 mx-auto mb-3",
                  version === "1" ? "text-blue-600" :
                  version === "2" ? "text-violet-400" :
                  "text-pink-400"
                )} />
                <h3 className={cn("font-semibold mb-1", styles.title)}>
                  {tech.name}
                </h3>
                <p className={cn("text-xs", styles.subtitle)}>
                  {tech.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Preview */}
      <section className={cn("py-20", styles.sectionBg)}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className={cn("text-3xl font-bold mb-4", styles.title)}>
                {isVersion2 ? "API Magic" : "REST API Integration"}
              </h2>
              <p className={cn("text-lg mb-6", styles.subtitle)}>
                {isVersion2 
                  ? "Connect your admin panel to any portfolio website with our stupid-simple REST API. If it can make HTTP requests, you're golden."
                  : "Connect your admin panel to any portfolio website with our comprehensive REST API."
                }
              </p>
              <div className={cn(
                "p-6 rounded-xl font-mono text-sm overflow-x-auto",
                version === "1" ? "bg-gray-900 text-green-400" :
                version === "2" ? "bg-slate-950 border border-violet-500/20 text-violet-300" :
                "bg-slate-950 text-pink-400"
              )}>
                <pre>{`// Fetch all projects
const response = await fetch(
  'https://api.yourdomain.com/projects',
  {
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN'
    }
  }
);

const projects = await response.json();
// Use in your portfolio website`}</pre>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={cn(
                "p-8 rounded-2xl border",
                styles.cardBg,
                styles.cardBorder
              )}
            >
              <h3 className={cn("font-semibold mb-4", styles.title)}>
                {isVersion2 ? "API Endpoints (The Good Stuff)" : "API Endpoints"}
              </h3>
              <ul className="space-y-3">
                {[
                  { method: "GET", path: "/api/projects", desc: isVersion2 ? "List all your projects" : "List all projects" },
                  { method: "GET", path: "/api/projects/:id", desc: isVersion2 ? "Get single project" : "Get single project" },
                  { method: "GET", path: "/api/skills", desc: isVersion2 ? "List all skills" : "List all skills" },
                  { method: "GET", path: "/api/blogs", desc: isVersion2 ? "List all blog posts" : "List all blog posts" },
                  { method: "GET", path: "/api/testimonials", desc: isVersion2 ? "List testimonials" : "List testimonials" },
                  { method: "POST", path: "/api/messages", desc: isVersion2 ? "Submit contact form" : "Submit contact form" },
                ].map((endpoint, index) => (
                  <li key={index} className="flex items-center space-x-3 text-sm">
                    <span className={cn(
                      "px-2 py-1 rounded text-xs font-medium",
                      endpoint.method === "GET" 
                        ? version === "1" ? "bg-blue-100 text-blue-700" :
                          version === "2" ? "bg-violet-500/20 text-violet-400" :
                          "bg-pink-500/20 text-pink-400"
                        : version === "1" ? "bg-green-100 text-green-700" :
                          version === "2" ? "bg-cyan-500/20 text-cyan-400" :
                          "bg-purple-500/20 text-purple-400"
                    )}>
                      {endpoint.method}
                    </span>
                    <code className={cn("font-mono", styles.subtitle)}>
                      {endpoint.path}
                    </code>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={cn("py-20", styles.ctaBg)}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {isVersion2 ? "Ready To Level Up?" : "Ready to Get Started?"}
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              {isVersion2 
                ? "Choose a plan and let's get this party started. Your portfolio will thank you."
                : "Choose the plan that's right for you and start managing your portfolio like a pro."
              }
            </p>
            <Link
              to={`${basePath}/pricing`}
              className="inline-flex items-center px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              {isVersion2 ? "View Pricing" : "View Pricing"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}