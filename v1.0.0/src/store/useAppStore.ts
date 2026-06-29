import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { PhotoRecord, UserProgress } from '@/types'

interface AppState {
  photos: PhotoRecord[]
  progress: UserProgress
  addPhoto: (photo: PhotoRecord) => void
  incrementQuizzes: (correct: boolean, questionId: string, category: string) => void
  addMasteredKnowledge: (id: string) => void
  removeMasteredKnowledge: (id: string) => void
  isKnowledgeMastered: (id: string) => boolean
  addCollectedKnowledge: (id: string) => void
  removeCollectedKnowledge: (id: string) => void
  isKnowledgeCollected: (id: string) => boolean
  removeWrongQuestion: (id: string) => void
}

const initialProgress: UserProgress = {
  totalPhotos: 0,
  totalQuizzes: 0,
  correctRate: 0,
  streakDays: 1,
  categoryProgress: {
    atmosphere: 0,
    hydrology: 0,
    geomorphology: 0,
    biology: 0,
    urban: 0,
    agriculture: 0,
  },
  masteredKnowledgeIds: [],
  collectedKnowledgeIds: [],
  wrongQuestionIds: [],
  categoryPhotos: {
    atmosphere: 0,
    hydrology: 0,
    geomorphology: 0,
    biology: 0,
    urban: 0,
    agriculture: 0,
  },
  learningHistory: {},
}

function ensureProgress(p: UserProgress | undefined): UserProgress {
  if (!p) return { ...initialProgress, categoryProgress: { ...initialProgress.categoryProgress } }
  return {
    ...initialProgress,
    ...p,
    categoryProgress: { ...initialProgress.categoryProgress, ...(p.categoryProgress || {}) },
    categoryPhotos: { ...initialProgress.categoryPhotos, ...(p.categoryPhotos || {}) },
    masteredKnowledgeIds: p.masteredKnowledgeIds || [],
    collectedKnowledgeIds: p.collectedKnowledgeIds || [],
    wrongQuestionIds: p.wrongQuestionIds || [],
    learningHistory: p.learningHistory || {},
  }
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      photos: [],
      progress: initialProgress,
      addPhoto: (photo) => {
        const { photos, progress } = get()
        const safeProgress = ensureProgress(progress)
        const category = photo.knowledge.category
        const today = new Date().toISOString().split('T')[0]
        const photoWithoutImage = { ...photo, imageUrl: '' }
        set({
          photos: [photoWithoutImage, ...photos].slice(0, 20),
          progress: {
            ...safeProgress,
            totalPhotos: safeProgress.totalPhotos + 1,
            categoryProgress: {
              ...safeProgress.categoryProgress,
              [category]: Math.min(100, (safeProgress.categoryProgress[category as keyof typeof safeProgress.categoryProgress] || 0) + 10),
            },
            categoryPhotos: {
              ...safeProgress.categoryPhotos,
              [category]: (safeProgress.categoryPhotos[category] || 0) + 1,
            },
            learningHistory: {
              ...safeProgress.learningHistory,
              [today]: (safeProgress.learningHistory[today] || 0) + 1,
            },
          },
        })
      },
      incrementQuizzes: (correct, questionId, category) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        const newTotal = safeProgress.totalQuizzes + 1
        const currentCorrect = Math.round(safeProgress.correctRate * safeProgress.totalQuizzes / 100)
        const newCorrect = currentCorrect + (correct ? 1 : 0)
        const today = new Date().toISOString().split('T')[0]
        const wrongIds = correct
          ? (safeProgress.wrongQuestionIds || []).filter(id => id !== questionId)
          : (safeProgress.wrongQuestionIds || []).includes(questionId)
            ? safeProgress.wrongQuestionIds
            : [...(safeProgress.wrongQuestionIds || []), questionId]
        set({
          progress: {
            ...safeProgress,
            totalQuizzes: newTotal,
            correctRate: Math.round((newCorrect / newTotal) * 100),
            wrongQuestionIds: wrongIds,
            categoryProgress: {
              ...safeProgress.categoryProgress,
              [category]: Math.min(100, (safeProgress.categoryProgress[category as keyof typeof safeProgress.categoryProgress] || 0) + (correct ? 5 : 2)),
            },
            learningHistory: {
              ...safeProgress.learningHistory,
              [today]: (safeProgress.learningHistory[today] || 0) + 1,
            },
          },
        })
      },
      addMasteredKnowledge: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        const ids = safeProgress.masteredKnowledgeIds || []
        if (ids.includes(id)) return
        set({
          progress: {
            ...safeProgress,
            masteredKnowledgeIds: [...ids, id],
          },
        })
      },
      removeMasteredKnowledge: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        set({
          progress: {
            ...safeProgress,
            masteredKnowledgeIds: (safeProgress.masteredKnowledgeIds || []).filter(kid => kid !== id),
          },
        })
      },
      isKnowledgeMastered: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        return (safeProgress.masteredKnowledgeIds || []).includes(id)
      },
      addCollectedKnowledge: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        const ids = safeProgress.collectedKnowledgeIds || []
        if (ids.includes(id)) return
        set({
          progress: {
            ...safeProgress,
            collectedKnowledgeIds: [...ids, id],
          },
        })
      },
      removeCollectedKnowledge: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        set({
          progress: {
            ...safeProgress,
            collectedKnowledgeIds: (safeProgress.collectedKnowledgeIds || []).filter(kid => kid !== id),
          },
        })
      },
      isKnowledgeCollected: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        return (safeProgress.collectedKnowledgeIds || []).includes(id)
      },
      removeWrongQuestion: (id) => {
        const { progress } = get()
        const safeProgress = ensureProgress(progress)
        set({
          progress: {
            ...safeProgress,
            wrongQuestionIds: (safeProgress.wrongQuestionIds || []).filter(qid => qid !== id),
          },
        })
      },
    }),
    {
      name: 'geo-eye-storage',
      onRehydrateStorage: () => (state) => {
        if (state && state.progress) {
          state.progress = ensureProgress(state.progress)
        }
      },
    }
  )
)
