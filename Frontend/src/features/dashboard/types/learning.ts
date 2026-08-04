//learning.ts

export interface LearningSkill {
    skill: string,
    frequency: number,
    priority: "High"|"Medium"|"Low";
    required_by: string[]
}

export interface LearningRoadmapResponse {
  skills: LearningSkill[];
}