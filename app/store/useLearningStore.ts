import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Course {
  id: string;
  title: string;
  progress: number;
  duration: number;
}

interface LearningState {
  courses: Course[];
  totalStudyTime: number;
  updateProgress: (id: string, progress: number) => void;
  addStudyTime: (minutes: number) => void;
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      courses: [
        { id: '1', title: 'React 进阶实战', progress: 20, duration: 120 },
        { id: '2', title: 'AI 大模型应用', progress: 0, duration: 90 },
      ],
      totalStudyTime: 0,
      updateProgress: (id, progress) =>
        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === id ? { ...c, progress: Math.min(100, progress + 10) } : c
          ),
        })),
      addStudyTime: (minutes) =>
        set((state) => ({ totalStudyTime: state.totalStudyTime + minutes })),
    }),
    { name: 'edumind-storage-v2' }
  )
);
