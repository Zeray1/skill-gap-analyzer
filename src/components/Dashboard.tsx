import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Briefcase, 
  BrainCircuit, 
  Loader2, 
  AlertCircle,
  ExternalLink,
  CheckCircle2,
  XCircle,
  Lightbulb
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JOB_ROLES } from '@/lib/mock-data';
import { analyzeResume } from '@/lib/analyzer';
import { AnalysisResult, JobRole } from '@/types';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export const Dashboard: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [selectedRole, setSelectedRole] = useState<JobRole | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    if (!resumeText.trim()) {
      toast.error('Please enter your CV text or paste it into the box.');
      return;
    }
    if (!selectedRole) {
      toast.error('Please select a target job role.');
      return;
    }

    setIsAnalyzing(true);
    // Simulate API delay
    setTimeout(() => {
      const analysis = analyzeResume(resumeText, selectedRole.requiredSkills);
      setResult(analysis);
      setIsAnalyzing(false);
      toast.success('Analysis complete!');
    }, 1500);
  };

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-rose-600';
  };

  const DASHBOARD_BG = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/686b04d6-f3f7-4e56-97ba-9cca39431ebb/dashboard-bg-04997d8d-1773923025077.webp";

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 pt-20">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analysis Dashboard</h1>
            <p className="text-muted-foreground">Optimize your profile for your target career path.</p>
          </div>
          {result && (
            <Button variant="outline" onClick={() => { setResult(null); setResumeText(''); setSelectedRole(null); }}>
              Start New Analysis
            </Button>
          )}
        </header>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div 
              key="input-form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* CV Input Section */}
              <Card className="shadow-lg border-none overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-4 opacity-5">
                    <FileText size={120} />
                 </div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    Paste Your Resume
                  </CardTitle>
                  <CardDescription>
                    Copy and paste the text content from your CV or Resume here.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Textarea 
                    placeholder="Paste your CV content here... e.g., 'Experienced React Developer with 5 years in TypeScript...'" 
                    className="min-h-[400px] resize-none focus-visible:ring-blue-500"
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                  />
                </CardContent>
              </Card>

              {/* Role Selection Section */}
              <div className="space-y-6">
                <Card className="shadow-lg border-none overflow-hidden relative">
                   <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Briefcase size={120} />
                 </div>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-indigo-600" />
                      Target Job Role
                    </CardTitle>
                    <CardDescription>
                      Select the role you are applying for to compare requirements.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-3">
                      {JOB_ROLES.map((role) => (
                        <div 
                          key={role.id}
                          onClick={() => setSelectedRole(role)}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all",
                            selectedRole?.id === role.id 
                              ? "border-indigo-600 bg-indigo-50 shadow-md" 
                              : "border-slate-100 hover:border-slate-300 bg-white"
                          )}
                        >
                          <div>
                            <p className="font-semibold text-slate-900">{role.title}</p>
                            <p className="text-xs text-slate-500 line-clamp-1">{role.description}</p>
                          </div>
                          {selectedRole?.id === role.id && (
                            <div className="bg-indigo-600 rounded-full p-1">
                              <CheckCircle2 className="h-4 w-4 text-white" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="pt-6">
                      <Button 
                        className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg"
                        disabled={isAnalyzing}
                        onClick={handleAnalyze}
                      >
                        {isAnalyzing ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Analyzing your CV...
                          </>
                        ) : (
                          <>
                            <BrainCircuit className="mr-2 h-5 w-5" />
                            Analyze & Compare
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-indigo-900 text-white overflow-hidden relative">
                  <div className="absolute inset-0 opacity-20">
                    <img src={DASHBOARD_BG} alt="bg" className="w-full h-full object-cover" />
                  </div>
                  <CardContent className="p-6 relative z-10">
                    <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-indigo-300" />
                      Quick Tip
                    </h3>
                    <p className="text-indigo-100 text-sm leading-relaxed">
                      Make sure your CV explicitly mentions the technologies you've worked with. Our AI matches keywords and context to find hidden synergies between your experience and the job role.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="analysis-result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              {/* Result Hero */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 shadow-lg border-none text-center flex flex-col items-center justify-center p-8 bg-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-indigo-50 rounded-full blur-2xl" />
                  <div className="relative z-10">
                    <p className="text-slate-500 font-medium mb-2 uppercase tracking-wider text-xs">Match Score</p>
                    <div className={cn("text-7xl font-black mb-4", getMatchColor(result.matchPercentage))}>
                      {result.matchPercentage}%
                    </div>
                    <Progress value={result.matchPercentage} className="h-3 mb-4 w-48 mx-auto" />
                    <p className="text-sm text-slate-600">
                      {result.matchPercentage >= 80 ? 'Excellent match! You are highly qualified.' : 
                       result.matchPercentage >= 50 ? 'Good potential. Focus on filling the key gaps.' : 
                       'Keep growing! Check the recommendations below to improve.'}
                    </p>
                  </div>
                </Card>

                <div className="lg:col-span-2 space-y-6">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Card className="border-none shadow-md bg-emerald-50">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-medium flex items-center gap-2 text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" />
                            Matched Skills
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="flex flex-wrap gap-2">
                              {result.matchedSkills.map(s => (
                                <Badge key={s} variant="success" className="px-3 py-1">{s}</Badge>
                              ))}
                              {result.matchedSkills.length === 0 && <span className="text-xs text-slate-500">No direct matches found.</span>}
                           </div>
                        </CardContent>
                      </Card>

                      <Card className="border-none shadow-md bg-rose-50">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm font-medium flex items-center gap-2 text-rose-700">
                            <XCircle className="h-4 w-4" />
                            Missing Skills
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                           <div className="flex flex-wrap gap-2">
                              {result.missingSkills.map(s => (
                                <Badge key={s} variant="destructive" className="px-3 py-1">{s}</Badge>
                              ))}
                              {result.missingSkills.length === 0 && <span className="text-xs text-slate-500">Perfect! No skills missing.</span>}
                           </div>
                        </CardContent>
                      </Card>
                   </div>

                   <Card className="border-none shadow-md">
                      <CardHeader>
                        <CardTitle className="text-lg">Target Role Context</CardTitle>
                        <CardDescription>{selectedRole?.title}</CardDescription>
                      </CardHeader>
                      <CardContent>
                         <p className="text-slate-600 text-sm italic">"{selectedRole?.description}"</p>
                      </CardContent>
                   </Card>
                </div>
              </div>

              {/* Detailed Recommendations */}
              <Tabs defaultValue="roadmap" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-8 h-12 bg-white shadow-sm">
                  <TabsTrigger value="roadmap" className="text-base">Improvement Roadmap</TabsTrigger>
                  <TabsTrigger value="resume" className="text-base">Original Input</TabsTrigger>
                </TabsList>
                
                <TabsContent value="roadmap" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.recommendations.map((rec, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <Card className="hover:shadow-md transition-shadow group h-full">
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div className="p-2 bg-amber-100 rounded-lg">
                                <Lightbulb className="h-5 w-5 text-amber-600" />
                              </div>
                              <Badge variant="warning">{rec.priority} Priority</Badge>
                            </div>
                            <h4 className="font-bold text-lg mb-2">Master {rec.skill}</h4>
                            <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                              {rec.description}
                            </p>
                            <Button 
                              variant="ghost" 
                              className="w-full justify-between text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 p-0"
                              onClick={() => window.open(rec.resource, '_blank')}
                            >
                              Explore Courses
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="resume">
                   <Card>
                      <CardHeader>
                        <CardTitle>Analyzed Text Content</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-slate-50 p-4 rounded-lg whitespace-pre-wrap text-sm text-slate-700 font-mono border">
                          {resumeText}
                        </div>
                      </CardContent>
                   </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};