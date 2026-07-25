import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Target, Eye, Cpu, Shield, Network, Zap } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './sections/Footer';

type AboutPageProps = {
  onNavigate: (page: 'home' | 'login' | 'about' | 'join' | 'platform') => void;
};

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-gradient-to-br from-white via-yellow-50 to-amber-50 min-h-screen">
      <Navbar onNavigate={onNavigate} />
      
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
          <h1 className="text-5xl md:text-6xl text-slate-800 mb-6">About ReGenX</h1>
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
  icon: any;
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
      <div className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-blue-300 hover:shadow-xl transition-all">
        <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-6 shadow-md`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        
        <h3 className="text-2xl text-slate-800 mb-3">{title}</h3>
        <p className="text-lg text-slate-700 mb-4">{description}</p>
        <p className="text-slate-600">{details}</p>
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
      description: 'Connected sensors across the city',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: Zap,
      title: 'AI Engine',
      description: 'Smart resource optimization',
      color: 'from-amber-500 to-orange-600',
    },
    {
      icon: Shield,
      title: 'Blockchain',
      description: 'Secure transparent transactions',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Network,
      title: 'Smart Grid',
      description: 'Distributed resource sharing',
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
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">Our Technology</h2>
          <p className="text-xl text-slate-600">
            Cutting-edge solutions powering sustainable cities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:border-blue-300 hover:shadow-lg transition-all"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${tech.color} rounded-lg flex items-center justify-center mx-auto mb-4 shadow-sm`}>
                <tech.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg text-slate-800 mb-2">{tech.title}</h3>
              <p className="text-sm text-slate-600">{tech.description}</p>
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

  return (
    <section ref={ref} className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">Our Team</h2>
          <p className="text-xl text-slate-600">
            Experts in sustainability, AI, and urban planning
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-lg"
        >
          <p className="text-lg text-slate-700">
            ReGenX is built by a diverse team of engineers, data scientists, and sustainability experts
            committed to creating a greener, more efficient future for urban communities worldwide.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 px-4 bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl text-slate-800 mb-4">Our Partners</h2>
          <p className="text-xl text-slate-600 mb-12">
            Collaborating with leading organizations worldwide
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-slate-200 rounded-xl p-8 flex items-center justify-center hover:border-blue-300 hover:shadow-md transition-all"
              >
                <span className="text-slate-400">Partner {i}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}