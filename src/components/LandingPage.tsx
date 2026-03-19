import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { FileSearch, Target, Rocket, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const HERO_IMAGE = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/686b04d6-f3f7-4e56-97ba-9cca39431ebb/hero-bg-9e1877a5-1773923025122.webp";

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b bg-white/50 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="flex items-center gap-2 font-bold text-xl text-primary">
          <FileSearch className="h-6 w-6" />
          <span>SkillAlign AI</span>
        </div>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <a className="text-sm font-medium hover:underline underline-offset-4" href="#">Features</a>
          <a className="text-sm font-medium hover:underline underline-offset-4" href="#">Pricing</a>
          <a className="text-sm font-medium hover:underline underline-offset-4" href="#">About</a>
        </nav>
      </header>

      <main className="flex-1">
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <img 
              src={HERO_IMAGE} 
              alt="Hero background" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="container px-4 md:px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                Land Your Dream Job with <br /> Precision AI Matching
              </h1>
              <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                Compare your CV with job requirements in seconds. Get personalized skill recommendations and bridge the gap to your next career move.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Button size="lg" className="rounded-full px-8 h-12 text-base font-semibold" onClick={onGetStarted}>
                  Analyze My CV Now
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base font-semibold">
                  View Demo
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-blue-100 rounded-2xl">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold">Skill Gap Analysis</h3>
                <p className="text-gray-500">Automatically identify which required skills are missing from your profile based on real job postings.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-indigo-100 rounded-2xl">
                  <Rocket className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold">Growth Roadmap</h3>
                <p className="text-gray-500">Get curated learning paths and resources to master the skills you need for your target role.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-emerald-100 rounded-2xl">
                  <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold">Match Score</h3>
                <p className="text-gray-500">Know exactly how you rank against job requirements before you even apply.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 border-t bg-white">
        <div className="container px-4 md:px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">© 2024 SkillAlign AI. All rights reserved.</p>
          <div className="flex gap-4 sm:gap-6">
            <a className="text-xs hover:underline underline-offset-4" href="#">Terms of Service</a>
            <a className="text-xs hover:underline underline-offset-4" href="#">Privacy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};