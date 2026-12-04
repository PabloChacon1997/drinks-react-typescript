import type { StateCreator } from "zustand"
import AIService from "../services/AIService"


export type AISliceType = {
  recipie: string
  isGenereting: boolean
  generatedRecipie: ( prompt: string ) => Promise<void>
}


export const createAISlice: StateCreator<AISliceType, [], [], AISliceType> = (set) => ({
  recipie: '',
  isGenereting: false,
  generatedRecipie: async (prompt) => {
    set({
      recipie: '',
      isGenereting: true
    })
    const data = await AIService.generateRecipe(prompt);
    for await (const textPart of data) {
      set((state) =>({
        recipie: state.recipie + textPart
      }))
    }
    set({isGenereting: false})
  },
})
