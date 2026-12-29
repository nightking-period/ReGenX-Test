import { motion, useInView } from 'motion/react';
import { useRef, type FC } from 'react';
import { Target, Eye, Cpu, Shield, Network, Zap } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './sections/Footer';

type AboutPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen">
      <Navbar onNavigate={onNavigate} currentPage="about" />
      
      <div className="pt-24 pb-16">
        <MissionVisionSection />
        <TechnologySection />
        <TeamSection />
        <PartnersSection />
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
}

function MissionVisionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl text-slate-800 mb-6 font-bold">About ReGenX</h1>
          <p className="text-xl text-slate-600">
            Building the future of sustainable urban living
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <MissionCard
            icon={Target}
            title="Our Mission"
            description="Reimagining cities as living, resource-sharing ecosystems."
            details="We believe every city has untapped resources that, when properly connected and distributed, can drastically reduce waste, costs, and environmental impact. ReGenX makes this vision a reality through intelligent technology."
            color="from-yellow-500 to-amber-500"
            isInView={isInView}
            delay={0}
          />
          
          <MissionCard
            icon={Eye}
            title="Our Vision"
            description="Zero waste, zero carbon, 100% connected."
            details="We envision a world where urban centers operate as self-sustaining ecosystems, where every resource is valued, tracked, and optimally utilized. Through AI and IoT, we're creating cities that think, adapt, and evolve."
            color="from-violet-500 to-purple-600"
            isInView={isInView}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}

function MissionCard({
  icon: Icon,
  title,
  description,
  details,
  color,
  isInView,
  delay,
}: {
  icon: FC<{ className?: string }>;
  title: string;
  description: string;
  details: string;
  color: string;
  isInView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      className="relative group"
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-amber-400 hover:shadow-xl transition-all">
        <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-6 shadow-md`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-2xl text-slate-800 font-bold mb-3">{title}</h3>
        <p className="text-lg text-slate-700 mb-4">{description}</p>
        <p className="text-slate-600 text-sm leading-relaxed">{details}</p>
      </div>
    </motion.div>
  );
}

function TechnologySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const technologies = [
    {
      icon: Cpu,
      title: 'IoT Network',
      description: 'Connected telemetry sensors across urban nodes',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Zap,
      title: 'AI Engine',
      description: 'Predictive resource scheduling and demand matching',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Shield,
      title: 'Blockchain Ledger',
      description: 'Immutable P2P audit trails & ReGenCredits transactions',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Network,
      title: 'Smart Grid Routing',
      description: 'Dynamic resource distribution across microgrids',
      color: 'from-violet-500 to-purple-600',
    },
  ];

  return (
    <section ref={ref} className="py-24 px-4 bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 font-bold mb-4">Our Core Stack</h2>
          <p className="text-xl text-slate-600">
            Cutting-edge technologies powering connected, resilient cities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:border-amber-400 hover:shadow-lg transition-all"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${tech.color} rounded-lg flex items-center justify-center mx-auto mb-4 shadow-sm`}>
                <tech.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{tech.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{tech.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const team = [
    { name: 'Dr. Anita Sharma', role: 'Chief Sustainability Officer', expertise: 'Urban Microgrids' },
    { name: 'Rajesh Varma', role: 'Head of IoT Architecture', expertise: 'Smart Sensor Networks' },
    { name: 'Priya Mehta', role: 'Lead AI Engineer', expertise: 'Predictive Resource Algorithms' },
  ];

  return (
    <section ref={ref} className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 font-bold mb-4">Leadership Team</h2>
          <p className="text-xl text-slate-600">
            Engineers, data scientists, and urban planners building greener cities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 text-center hover:border-amber-300 hover:shadow-md transition-all"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xl font-bold flex items-center justify-center mx-auto mb-4 shadow-md">
                {member.name.split(' ')[1]?.[0] || member.name[0]}
              </div>
              <h3 className="text-lg font-bold text-slate-800">{member.name}</h3>
              <p className="text-xs font-semibold text-amber-600 mb-1">{member.role}</p>
              <p className="text-xs text-slate-500">{member.expertise}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const partners = [
    { name: 'Hyderabad Smart City Initiative', category: 'Municipal Infrastructure' },
    { name: 'Telangana Clean Tech Alliance', category: 'Sustainability Coalition' },
    { name: 'National Renewable Energy Lab', category: 'Research Partner' },
    { name: 'Urban Resource Exchange', category: 'Grid Operator' },
  ];

  return (
    <section ref={ref} className="py-24 px-4 bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 font-bold mb-4">Ecosystem Partners</h2>
          <p className="text-xl text-slate-600 mb-12">
            Collaborating with leading organizations across India
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center hover:border-amber-300 hover:shadow-md transition-all min-h-28 text-center"
              >
                <span className="text-sm font-bold text-slate-800 mb-1">{partner.name}</span>
                <span className="text-[10px] text-amber-600 font-medium">{partner.category}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}