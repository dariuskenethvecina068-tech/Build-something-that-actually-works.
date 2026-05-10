import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  Briefcase, 
  Package, 
  Target, 
  Terminal, 
  ArrowRight, 
  CheckCircle2, 
  Loader2,
  Sparkles,
  ShieldCheck,
  MousePointer2,
  CalendarDays,
  Clock
} from 'lucide-react';
import Markdown from 'react-markdown';
import { generateBusinessPlan, BusinessInput } from './services/gemini.ts';

const BUSINESS_MODELS = [
  {
    id: 'freelance-force',
    title: 'Freelance Force',
    description: 'Sell specialized skills directly. Fastest path to cash flow using platforms or local networks.',
    icon: Briefcase,
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    tags: ['Service', 'Low Cost', 'High Skill']
  },
  {
    id: 'product-lab',
    title: 'Product Lab',
    description: 'Build once, sell many. Create guides, templates, or digital tools for a specific niche.',
    icon: Package,
    color: 'bg-purple-50 text-purple-600 border-purple-100',
    tags: ['Passive', 'Scalable', 'Digital']
  },
  {
    id: 'content-circle',
    title: 'Content Circle',
    description: 'Drive value through curation. Build a niche audience and earn through legitimate affiliate partnerships.',
    icon: Target,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    tags: ['Audience', 'Long-term', 'Niche']
  },
  {
    id: 'service-suite',
    title: 'Service Suite',
    description: 'B2B No-Code support. Help local businesses automate tasks or manage their digital presence.',
    icon: Terminal,
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    tags: ['B2B', 'No-Code', 'Automation']
  }
];

export default function App() {
  const [step, setStep] = useState<'selection' | 'details' | 'generating' | 'roadmap'>('selection');
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<BusinessInput, 'model'>>({
    skills: '',
    interests: '',
    availability: '',
    goal: ''
  });
  const [plan, setPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartPlanning = (modelId: string) => {
    setSelectedModel(modelId);
    setStep('details');
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('generating');
    setError(null);

    try {
      const result = await generateBusinessPlan({
        ...formData,
        model: selectedModel || 'General Business'
      });
      setPlan(result || 'No plan generated.');
      setStep('roadmap');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setStep('details');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col roadmap-container">
      {/* Header */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setStep('selection')}>
            <div className="bg-brand-primary p-1.5 rounded-lg">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Foundations.</span>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-brand-secondary">
            <span className="hidden sm:inline flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> No Hype
            </span>
            <span className="hidden sm:inline flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Real Action
            </span>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-12 sm:py-20">
        <AnimatePresence mode="wait">
          {step === 'selection' && (
            <motion.section
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <div className="text-center space-y-4 max-w-3xl mx-auto">
                <h1 className="text-4xl sm:text-6xl font-bold text-brand-primary tracking-tight leading-[1.1]">
                  Build something that <br className="hidden sm:block" />
                  <span className="text-brand-accent">actually works.</span>
                </h1>
                <p className="text-lg text-brand-secondary max-w-2xl mx-auto">
                  Forget the "faceless loops" and "secret fusion" jargon. 
                  Select a legitimate business model and get a custom 30-day execution roadmap.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {BUSINESS_MODELS.map((model) => (
                  <motion.div
                    key={model.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleStartPlanning(model.id)}
                    className="p-8 bg-white border border-gray-200 rounded-3xl cursor-pointer hover:shadow-xl hover:shadow-gray-200/50 transition-all group"
                    id={`model-card-${model.id}`}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${model.color}`}>
                      <model.icon className="w-6 h-6" />
                    </div>
                    <div className="flex gap-2 mb-3">
                      {model.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-bold mb-3 group-hover:text-brand-accent transition-colors">{model.title}</h3>
                    <p className="text-brand-secondary leading-relaxed mb-6">
                      {model.description}
                    </p>
                    <div className="flex items-center text-sm font-semibold text-brand-primary group-hover:translate-x-1 transition-transform">
                      Build Plan <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {step === 'details' && (
            <motion.section
              key="details"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="max-w-2xl mx-auto bg-white p-8 sm:p-12 rounded-[2.5rem] border border-gray-200 shadow-sm"
            >
              <div className="mb-10">
                <button 
                  onClick={() => setStep('selection')}
                  className="text-sm font-medium text-brand-secondary hover:text-brand-primary mb-6 flex items-center gap-1"
                >
                  ← Back to paths
                </button>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold">Personalize Your Path</h2>
                </div>
                <p className="text-brand-secondary">We'll use Gemini AI to architect a plan tailored to your current reality.</p>
              </div>

              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-secondary mb-2 pointer-events-none">
                    <span className="flex items-center gap-1.5"><MousePointer2 className="w-3 h-3" /> Skills (What can you do?)</span>
                  </label>
                  <input 
                    required
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="e.g. Graphic Design, Writing, Excel, Social Media..."
                    value={formData.skills}
                    onChange={(e) => setFormData({...formData, skills: e.target.value})}
                    id="input-skills"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-secondary mb-2 pointer-events-none">
                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> Time Commitment</span>
                  </label>
                  <input 
                    required
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="e.g. 5-10 hours / week"
                    value={formData.availability}
                    onChange={(e) => setFormData({...formData, availability: e.target.value})}
                    id="input-availability"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-brand-secondary mb-2 pointer-events-none">
                    <span className="flex items-center gap-1.5"><Target className="w-3 h-3" /> One Month Goal</span>
                  </label>
                  <input 
                    required
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="e.g. Earn my first $100, or launch my first store..."
                    value={formData.goal}
                    onChange={(e) => setFormData({...formData, goal: e.target.value})}
                    id="input-goal"
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-5 bg-brand-primary text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"
                  id="btn-generate"
                >
                  Generate 30-Day Setup Plan <ArrowRight className="w-5 h-5" />
                </button>

                {error && (
                  <p className="text-red-500 text-sm font-medium text-center mt-4">
                    {error}
                  </p>
                )}
              </form>
            </motion.section>
          )}

          {step === 'generating' && (
            <motion.div
              key="generating"
              className="flex flex-col items-center justify-center py-20 space-y-8 text-center"
            >
              <div className="relative">
                <Loader2 className="w-16 h-16 text-brand-accent animate-spin" />
                <div className="absolute inset-0 bg-brand-accent/10 blur-xl rounded-full" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">Architecting your roadmap...</h2>
                <p className="text-brand-secondary">Gemini is analyzing market data and your skill profile.</p>
              </div>
              <div className="flex gap-4">
                {[1, 2, 3].map(i => (
                  <motion.div 
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                    className="w-2 h-2 rounded-full bg-brand-accent"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {step === 'roadmap' && plan && (
            <motion.section
              key="roadmap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold mb-2"> Your Execution Strategy</h2>
                  <div className="flex items-center gap-2 text-brand-secondary text-sm">
                    <span className="flex items-center gap-1"><CalendarDays className="w-4 h-4" /> 30-Day Timeline</span>
                    <span>•</span>
                    <span className="px-2 py-0.5 bg-brand-accent/10 text-brand-accent rounded font-bold text-[10px] uppercase">Custom Build</span>
                  </div>
                </div>
                <button 
                  onClick={() => setStep('selection')}
                  className="px-6 py-3 border border-gray-200 rounded-xl font-semibold hover:bg-white transition-colors"
                >
                  Start New Plan
                </button>
              </div>

              <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-gray-200 shadow-sm markdown-body overflow-hidden relative">
                {/* Hardware deco */}
                <div className="absolute top-0 right-0 p-8 opacity-5 font-mono text-[180px] leading-none select-none pointer-events-none">
                  01
                </div>
                
                <Markdown>{plan}</Markdown>

                <div className="mt-12 pt-12 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-sm">Verified Strategy</p>
                      <p className="text-xs text-brand-secondary">No scams, only legitimate steps.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => window.print()}
                      className="px-5 py-2.5 bg-brand-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-black/10 hover:bg-black transition-all"
                    >
                      Export PDF
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-bold tracking-widest uppercase">Ethics First Framework</span>
          </div>
          <p className="text-sm text-brand-secondary">
            Built for those who prefer progress over promises. <br className="hidden sm:block" />
            Designed to build foundations that scale.
          </p>
        </div>
      </footer>
    </div>
  );
}
