export interface PhotoRecord {
  id: string
  imageUrl: string
  uploadTime: string
  location?: {
    lat: number
    lng: number
    name: string
  }
  knowledge: KnowledgeCard
}

export interface KnowledgeCard {
  id: string
  title: string
  category: KnowledgeCategory
  phenomenon: string
  principle: string
  examPoint: string
  thinking: string
  textbookChapter: string
}

export interface KnowledgePoint {
  id: string
  title: string
  category: KnowledgeCategory
  summary: string
  keyPoints: string[]
  textbookChapter: string
  difficulty: '基础' | '中等' | '拔高'
}

export type KnowledgeCategory = 
  | 'atmosphere'
  | 'hydrology'
  | 'geomorphology'
  | 'biology'
  | 'urban'
  | 'agriculture'

export const categoryLabels: Record<KnowledgeCategory, string> = {
  atmosphere: '大气地理',
  hydrology: '水文地理',
  geomorphology: '地貌地形',
  biology: '生物地理',
  urban: '城市地理',
  agriculture: '农业地理',
}

export const categoryColors: Record<KnowledgeCategory, string> = {
  atmosphere: 'bg-sky-100 text-sky-700',
  hydrology: 'bg-blue-100 text-blue-700',
  geomorphology: 'bg-amber-100 text-amber-700',
  biology: 'bg-emerald-100 text-emerald-700',
  urban: 'bg-purple-100 text-purple-700',
  agriculture: 'bg-lime-100 text-lime-700',
}

export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  relatedKnowledgeId: string
  category: KnowledgeCategory
  difficulty: '基础' | '中等' | '拔高'
  imageUrl?: string
}

export interface UserProgress {
  totalPhotos: number
  totalQuizzes: number
  correctRate: number
  streakDays: number
  categoryProgress: Record<KnowledgeCategory, number>
  masteredKnowledgeIds: string[]
  collectedKnowledgeIds: string[]
  wrongQuestionIds: string[]
  categoryPhotos: Record<KnowledgeCategory, number>
  learningHistory: Record<string, number>
}

export interface LearningDay {
  date: string
  count: number
  activities: ('quiz' | 'photo' | 'collect')[]
}
