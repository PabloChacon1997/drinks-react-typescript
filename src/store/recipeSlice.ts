import type { StateCreator } from "zustand"

import { getCategories } from "../services/RecipieService"
import type { Categories } from "../types"


export type RecipiesSliceType = {
  categories: Categories
  fecthCategories: () => Promise<void>
}

export const createRecipiesSlice: StateCreator<RecipiesSliceType> = (set) => ({
  categories: {
    drinks: []
  },
  fecthCategories: async () => {
    const categories = await getCategories();
    set({
      categories
    })
  }
})