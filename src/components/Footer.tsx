import { Link } from "react-router-dom";
import { Layers, Github, Twitter, Linkedin } from "lucide-react";
import { cn } from "../lib/utils";

interface FooterProps {
  version: "1" | "2" | "3";
}

export function Footer({ version }: FooterProps) {
  const basePath = `/${version}`;

  const footerStyles = {
    "1": "bg-gray-50 border-t border-gray-200",
    "2": "bg-[#020617] border-t border-violet-500/20",
    "3": "bg-gradient-to-b from-purple-950 to-slate-950 border-t border-purple-800/30",
  };

  const textStyles = {
    "1": "text-gray-600 hover:text-gray-900",
    "2": "text-slate-400 hover:text-violet-300",
    "3": "text-purple-200/70 hover:text-white",
  };

  const headingStyles = {
    "1": "text-gray-900",
    "2": "text-white",
    "3": "text-white",
  };

  const logoStyles = {
    "1": "text-gray-900",
    "2": "text-white",
    "3": "text-white",
  };

  return (
    <footer className={cn("mt-auto", footerStyles[version])}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to={basePath} className="flex items-center space-x-2 mb-4">
              <Layers className={cn("h-6 w-6", logoStyles[version])} />
              <span className={cn("text-lg font-bold", logoStyles[version])}>
                AdminPortfolio
              </span>
            </Link>
            <p className={cn("text-sm", textStyles[version])}>
              The ultimate portfolio management solution for creators and developers.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className={cn("font-semibold mb-4", headingStyles[version])}>
              Product
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Features", path: `${basePath}/features` },
                { name: "Pricing", path: `${basePath}/pricing` },
                { name: "Documentation", path: "#" },
                { name: "API Reference", path: "#" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={cn("text-sm transition-colors", textStyles[version])}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className={cn("font-semibold mb-4", headingStyles[version])}>
              Resources
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Getting Started", path: "#" },
                { name: "Tutorials", path: "#" },
                { name: "Blog", path: "#" },
                { name: "Support", path: "#" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={cn("text-sm transition-colors", textStyles[version])}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className={cn("font-semibold mb-4", headingStyles[version])}>
              Legal
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Privacy Policy", path: "#" },
                { name: "Terms of Service", path: "#" },
                { name: "License", path: "#" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className={cn("text-sm transition-colors", textStyles[version])}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className={cn(
          "mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0",
          version === "1" ? "border-gray-200" :
          version === "2" ? "border-violet-500/20" :
          "border-purple-800/30"
        )}>
          <p className={cn("text-sm", textStyles[version])}>
            © 2026 AdminPortfolio. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-4">
            {[Github, Twitter, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className={cn(
                  "transition-colors",
                  textStyles[version]
                )}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}