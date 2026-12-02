import type { StateCreator } from "zustand"

import { getCategories, getRecipieById, getRecipies } from "../services/RecipieService"
import type { Categories, Drink, Drinks, Recipie, SearchFilter } from "../types"


export type RecipiesSliceType = {
  categories: Categories
  drinks: Drinks
  selectRecipie: Recipie
  modal: boolean
  fecthCategories: () => Promise<void>
  searchRecipies: (searchFilter: SearchFilter) => Promise<void>
  selecteRecipie: (id: Drink['idDrink']) => Promise<void>
  closeModal: () => void
}

export const createRecipiesSlice: StateCreator<RecipiesSliceType> = (set) => ({
  categories: {
    drinks: []
  },
  drinks: {
    drinks: []
  },
  selectRecipie: {} as Recipie,
  modal: false,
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
  selecteRecipie: async (id) => {
    const selectRecipie = await getRecipieById(id);
    set({
      selectRecipie,
      modal: true
    })
  },
  closeModal: () => {
    set({
      modal: false,
      selectRecipie: {} as Recipie
    })
  },
})