import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface Habit {
  id: string;
  name: string;
  frequency: "daily" | "weekly" | "monthly";
  completedDates: string[];
  createAt: string;
}

interface HabitStore {
  habits: Habit[];
  isLoading: boolean;
  error: string | null;

  addHabit: (name: string, frequency: "daily" | "weekly" | "monthly") => void;
  removeHabit: (id: string) => void;
  toggleHabit: (id: string, date: string) => void;
  fetchHabits: () => Promise<void>;
}

const useHabitStore = create<HabitStore>()(
  devtools(
    persist(
      (set) => ({
        habits: [],
        isLoading: false,
        error: null,

        addHabit: (name, frequency) =>
          set((state) => ({
            habits: [
              ...state.habits,
              {
                id: Date.now().toString(),
                name,
                frequency,
                completedDates: [],
                createAt: new Date().toISOString(),
              },
            ],
          })),

        removeHabit: (id) =>
          set((state) => ({
            habits: state.habits.filter((habit) => habit.id !== id),
          })),

        toggleHabit: (id, date) =>
          set((state) => ({
            habits: state.habits.map((habit) =>
              habit.id === id
                ? {
                    ...habit,
                    completedDates: habit.completedDates.includes(date)
                      ? habit.completedDates.filter((d) => d !== date)
                      : [...habit.completedDates, date],
                  }
                : habit
            ),
          })),

        fetchHabits: async () => {
          set({ isLoading: true, error: null });

          try {
            const response = await fetch("https://api.example.com/habits");
            const data = await response.json();

            set({
              habits: data,
              isLoading: false,
            });
          } catch (error) {
            set({
              error: "Failed to fetch habits",
              isLoading: false,
            });
          }
        },
      }),
      {
        name: "habit-local",
      }
    )
  )
);

export default useHabitStore;