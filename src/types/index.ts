export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'tool';
  level: number; // 0 to 100
}

export interface JobRole {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  preferredSkills: string[];
}

export interface AnalysisResult {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: Recommendation[];
}

export interface Recommendation {
  skill: string;
  priority: 'high' | 'medium' | 'low';
  resource: string;
  description: string;
}