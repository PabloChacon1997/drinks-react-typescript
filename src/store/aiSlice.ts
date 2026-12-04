import type { StateCreator } from "zustand"


export type AISliceType = {
  recipie: string
  generatedRecipie: ( prompt: string ) => Promise<void>
}


export const createAISlice: StateCreator<AISliceType, [], [], AISliceType> = () => ({
  recipie: '',
  generatedRecipie: async (prompt) => {
    console.log(prompt);
  },
})
