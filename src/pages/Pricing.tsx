import { motion } from "framer-motion";
import { Check, ArrowRight, HelpCircle } from "lucide-react";
import { PricingCard } from "../components/PricingCard";
import { cn } from "../lib/utils";

interface PricingPageProps {
  version: "1" | "2" | "3";
}

export function PricingPage({ version }: PricingPageProps) {
  const isVersion2 = version === "2";

  const plans = [
    {
      name: "Developer",
      price: "$149",
      period: "one-time",
      description: isVersion2 ? "For the DIY folks who love to tinker" : "Perfect for developers who want full control",
      icon: "developer" as const,
      features: [
        "Complete source code",
        "Full documentation (that actually makes sense)",
        "Self-hosted solution",
        "REST API access",
        "Email support",
        "Lifetime updates",
        "Single license",
      ],
    },
    {
      name: "Creator",
      price: "$299",
      period: "one-time",
      description: isVersion2 ? "The sweet spot for creative pros" : "Ideal for designers and creative professionals",
      icon: "creator" as const,
      highlighted: true,
      features: [
        "Everything in Developer",
        "Custom domain setup",
        "API integration service (we help!)",
        "Portfolio templates",
        "Image gallery features",
        "Client testimonial system",
        "Priority support (like, actually priority)",
        "3 licenses included",
      ],
    },
    {
      name: "Professional",
      price: "$49",
      period: "/month",
      description: isVersion2 ? "Hands-off mode: activated" : "Fully managed solution for busy professionals",
      icon: "professional" as const,
      features: [
        "Everything in Creator",
        "Managed hosting (we handle it)",
        "Automatic backups",
        "SSL certificate",
        "CDN included",
        "24/7 monitoring",
        "Priority support",
        "Unlimited licenses",
      ],
    },
  ];

  const faqs = isVersion2 ? [
    {
      question: "What do I actually get?",
      answer: "The full source code, docs that don't suck, and our undying gratitude. You own it forever. No subscriptions, no hidden fees, no BS.",
    },
    {
      question: "Do I need to be a rocket scientist?",
      answer: "Nope. Developer plan assumes you know your way around a terminal. Creator plan includes setup help. Professional plan? We do literally everything while you sip margaritas.",
    },
    {
      question: "Can I use this with my existing site?",
      answer: "Absolutely. Our API plays nice with WordPress, custom sites, static generators, pretty much anything. If it can make HTTP requests, you're golden.",
    },
    {
      question: "What database do I need?",
      answer: "We use Turso (SQLite for cool kids) by default, but you can swap in PostgreSQL or MySQL if you're feeling fancy. Professional plan includes hosting so you don't even have to think about it.",
    },
    {
      question: "What if I hate it?",
      answer: "14-day money-back guarantee. No questions asked. We'll even pretend it never happened.",
    },
    {
      question: "Can I upgrade later?",
      answer: "Yup. Start small, grow big. We'll help you migrate everything when you're ready to level up.",
    },
  ] : [
    {
      question: "What's included in the source code?",
      answer: "You get the complete Next.js application with all components, API routes, database schemas (Drizzle ORM), and configuration files. Everything you need to deploy and customize.",
    },
    {
      question: "Do I need technical knowledge to use this?",
      answer: "The Developer plan requires some technical knowledge for deployment. The Creator plan includes setup assistance, and the Professional plan is fully managed - we handle everything for you.",
    },
    {
      question: "Can I connect it to my existing portfolio?",
      answer: "Yes! Our REST API allows you to connect the admin panel to any portfolio website. We provide integration guides and code examples for popular frameworks.",
    },
    {
      question: "What database do I need?",
      answer: "We use Turso (SQLite) by default, but you can easily switch to PostgreSQL or MySQL. The Professional plan includes database hosting.",
    },
    {
      question: "Is there a refund policy?",
      answer: "Yes, we offer a 14-day money-back guarantee for all plans. If you're not satisfied, contact us for a full refund.",
    },
    {
      question: "Can I upgrade my plan later?",
      answer: "Absolutely! You can upgrade from Developer to Creator or switch to Professional at any time. We'll help you migrate your data.",
    },
  ];

  const pageStyles = {
    "1": {
      bg: "bg-white",
      title: "text-gray-900",
      subtitle: "text-gray-600",
      faqBg: "bg-gray-50",
      faqCard: "bg-white border-gray-200",
      ctaBg: "bg-blue-600",
    },
    "2": {
      bg: "bg-[#020617]",
      title: "text-white",
      subtitle: "text-slate-400",
      faqBg: "bg-[#0f172a]",
      faqCard: "bg-slate-800/50 border-violet-500/20 backdrop-blur-sm",
      ctaBg: "bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600",
    },
    "3": {
      bg: "bg-gradient-to-b from-slate-950 to-purple-950",
      title: "text-white",
      subtitle: "text-purple-200",
      faqBg: "bg-purple-950/30",
      faqCard: "bg-purple-950/50 border-purple-800/50",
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
              {isVersion2 ? "Pricing That Makes Sense" : "Simple, Transparent Pricing"}
            </h1>
            <p className={cn("text-lg md:text-xl", styles.subtitle)}>
              {isVersion2 
                ? "Pick a plan, pay once (or monthly), get stuff done. No hidden fees, no surprises."
                : "Choose the plan that fits your needs. All plans include lifetime updates and documentation."
              }
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <PricingCard
                key={plan.name}
                {...plan}
                version={version}
              />
            ))}
          </div>

          {/* Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
              "mt-16 rounded-2xl border overflow-hidden",
              version === "1" ? "bg-white border-gray-200" :
              version === "2" ? "bg-slate-900/50 border-violet-500/20 backdrop-blur-sm" :
              "bg-purple-950/30 border-purple-800/50"
            )}
          >
            <div className={cn("p-6 border-b", version === "1" ? "border-gray-200" : version === "2" ? "border-violet-500/20" : "border-purple-800/50")}>
              <h3 className={cn("text-xl font-bold", styles.title)}>
                {isVersion2 ? "The Breakdown" : "Feature Comparison"}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className={cn(
                    "border-b",
                    version === "1" ? "border-gray-200 bg-gray-50" :
                    version === "2" ? "border-violet-500/20 bg-violet-500/5" :
                    "border-purple-800/50 bg-purple-950/50"
                  )}>
                    <th className={cn("text-left p-4 font-semibold", styles.title)}>
                      Feature
                    </th>
                    <th className={cn("text-center p-4 font-semibold", styles.title)}>
                      Developer
                    </th>
                    <th className={cn("text-center p-4 font-semibold", styles.title)}>
                      Creator
                    </th>
                    <th className={cn("text-center p-4 font-semibold", styles.title)}>
                      Professional
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Source Code", dev: true, creator: true, pro: true },
                    { name: "Documentation", dev: true, creator: true, pro: true },
                    { name: "REST API", dev: true, creator: true, pro: true },
                    { name: "Custom Domain", dev: false, creator: true, pro: true },
                    { name: "API Integration Service", dev: false, creator: true, pro: true },
                    { name: "Managed Hosting", dev: false, creator: false, pro: true },
                    { name: "24/7 Support", dev: false, creator: false, pro: true },
                    { name: "Number of Licenses", dev: "1", creator: "3", pro: "Unlimited" },
                  ].map((feature, idx) => (
                    <tr
                      key={idx}
                      className={cn(
                        "border-b last:border-b-0",
                        version === "1" ? "border-gray-200" :
                        version === "2" ? "border-violet-500/10" :
                        "border-purple-800/30"
                      )}
                    >
                      <td className={cn("p-4", styles.subtitle)}>
                        {feature.name}
                      </td>
                      <td className="p-4 text-center">
                        {typeof feature.dev === "boolean" ? (
                          feature.dev ? (
                            <Check className={cn(
                              "h-5 w-5 mx-auto",
                              version === "1" ? "text-blue-600" :
                              version === "2" ? "text-violet-400" :
                              "text-pink-400"
                            )} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className={cn("font-medium", styles.subtitle)}>
                            {feature.dev}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof feature.creator === "boolean" ? (
                          feature.creator ? (
                            <Check className={cn(
                              "h-5 w-5 mx-auto",
                              version === "1" ? "text-blue-600" :
                              version === "2" ? "text-violet-400" :
                              "text-pink-400"
                            )} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className={cn("font-medium", styles.subtitle)}>
                            {feature.creator}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-center">
                        {typeof feature.pro === "boolean" ? (
                          feature.pro ? (
                            <Check className={cn(
                              "h-5 w-5 mx-auto",
                              version === "1" ? "text-blue-600" :
                              version === "2" ? "text-violet-400" :
                              "text-pink-400"
                            )} />
                          ) : (
                            <span className="text-gray-300">—</span>
                          )
                        ) : (
                          <span className={cn("font-medium", styles.subtitle)}>
                            {feature.pro}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className={cn("py-20", styles.faqBg)}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className={cn("text-3xl font-bold mb-4", styles.title)}>
              {isVersion2 ? "Questions? We Got Answers." : "Frequently Asked Questions"}
            </h2>
            <p className={cn("text-lg", styles.subtitle)}>
              {isVersion2 
                ? "The stuff you're probably wondering about."
                : "Everything you need to know about our pricing and plans"
              }
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  "p-6 rounded-xl border",
                  styles.faqCard
                )}
              >
                <div className="flex items-start space-x-3">
                  <HelpCircle className={cn(
                    "h-5 w-5 mt-0.5 flex-shrink-0",
                    version === "1" ? "text-blue-600" :
                    version === "2" ? "text-violet-400" :
                    "text-pink-400"
                  )} />
                  <div>
                    <h3 className={cn("font-semibold mb-2", styles.title)}>
                      {faq.question}
                    </h3>
                    <p className={cn("text-sm leading-relaxed", styles.subtitle)}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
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
              {isVersion2 ? "Still Got Questions?" : "Still Have Questions?"}
            </h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              {isVersion2 
                ? "Shoot us an email. Real humans reply (usually within a few hours)."
                : "Our team is here to help you choose the right plan for your needs."
              }
            </p>
            <a
              href="mailto:support@adminportfolio.com"
              className="inline-flex items-center px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              {isVersion2 ? "Hit Us Up" : "Contact Support"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}