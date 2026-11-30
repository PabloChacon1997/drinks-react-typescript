import type { StateCreator } from "zustand"

import { getCategories, getRecipies } from "../services/RecipieService"
import type { Categories, Drinks, SearchFilter } from "../types"


export type RecipiesSliceType = {
  categories: Categories
  drinks: Drinks
  fecthCategories: () => Promise<void>
  searchRecipies: (searchFilter: SearchFilter) => Promise<void>
}

export const createRecipiesSlice: StateCreator<RecipiesSliceType> = (set) => ({
  categories: {
    drinks: []
  },
  drinks: {
    drinks: []
  },
  fecthCategories: async () => {
    const categories = await getCategories();
    set({
      categories
    })
  },
  searchRecipies: async (searchFilter) => {
    const drinks = await getRecipies(searchFilter)
    set({
      drinks
    })
  },
})