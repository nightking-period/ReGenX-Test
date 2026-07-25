import { motion } from 'motion/react';
import { Twitter, Linkedin, Github, Mail } from 'lucide-react';
import logoImage from 'figma:asset/0a68532fb3fe4db35b6d3f780da996b6c124df81.png';

type FooterProps = {
  onNavigate: (page: 'home' | 'about' | 'join' | 'platform') => void;
};

export default function Footer({ onNavigate }: FooterProps) {
  const socialLinks = [
    { icon: Twitter, label: 'Twitter', href: '#' },
    { icon: Linkedin, label: 'LinkedIn', href: '#' },
    { icon: Github, label: 'GitHub', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
  ];

  return (
    <footer className="relative border-t border-slate-200 bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
                <img 
                  src={logoImage} 
                  alt="ReGenX Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-600 bg-clip-text text-transparent">
                ReGenX
              </span>
            </motion.div>
            <p className="text-slate-600 mb-4 max-w-md">
              Powering the Future, One City at a Time.
            </p>
            <p className="text-sm text-slate-500">
              AI + IoT powered sustainability platform for connected urban communities.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-slate-800 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <FooterLink onClick={() => onNavigate('home')}>Home</FooterLink>
              <FooterLink onClick={() => onNavigate('platform')}>Platform</FooterLink>
              <FooterLink onClick={() => onNavigate('about')}>About</FooterLink>
              <FooterLink onClick={() => {}}>Blog</FooterLink>
              <FooterLink onClick={() => {}}>Contact</FooterLink>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-slate-800 mb-4">Legal</h4>
            <ul className="space-y-2">
              <FooterLink onClick={() => {}}>Privacy Policy</FooterLink>
              <FooterLink onClick={() => {}}>Terms of Service</FooterLink>
              <FooterLink onClick={() => {}}>Cookie Policy</FooterLink>
              <FooterLink onClick={() => {}}>GDPR</FooterLink>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-500">
            © 2025 ReGenX. All rights reserved.
          </p>

          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-lg bg-slate-100 hover:bg-yellow-100 flex items-center justify-center transition-colors group"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5 text-slate-600 group-hover:text-amber-600 transition-colors" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-amber-500 to-blue-500 opacity-50" />
    </footer>
  );
}

function FooterLink({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <li>
      <button
        onClick={onClick}
        className="text-slate-600 hover:text-amber-600 transition-colors text-sm"
      >
        {children}
      </button>
    </li>
  );
}