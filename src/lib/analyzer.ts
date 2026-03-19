import { AnalysisResult, Recommendation } from '@/types';
import { SKILL_KEYWORDS } from '@/lib/mock-data';

export const analyzeResume = (text: string, requiredSkills: string[]): AnalysisResult => {
  const normalizedText = text.toLowerCase();
  
  // Extract all known skills found in text
  const foundSkills = SKILL_KEYWORDS.filter(skill => 
    normalizedText.includes(skill.toLowerCase())
  );

  // Compare with required skills
  const matchedSkills = requiredSkills.filter(skill => 
    normalizedText.includes(skill.toLowerCase())
  );

  const missingSkills = requiredSkills.filter(skill => 
    !normalizedText.includes(skill.toLowerCase())
  );

  const matchPercentage = Math.round((matchedSkills.length / requiredSkills.length) * 100);

  // Generate recommendations
  const recommendations: Recommendation[] = missingSkills.map(skill => ({
    skill,
    priority: 'high',
    resource: `https://www.google.com/search?q=learn+${skill.replace(' ', '+')}+best+courses`,
    description: `To improve your compatibility for this role, we recommend focusing on ${skill}. It is a core requirement that was not detected in your resume.`
  }));

  // Add some lower priority ones if they match preferred
  return {
    matchPercentage,
    matchedSkills,
    missingSkills,
    recommendations
  };
};