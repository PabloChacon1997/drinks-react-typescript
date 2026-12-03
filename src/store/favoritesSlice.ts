import type { StateCreator } from "zustand"
import type { Recipie } from "../types"


export type FavoritesSliceType = {
  favorites: Recipie[]
  handleClickFavorite: (recipe: Recipie) => void
  favoriteExists: (id: Recipie['idDrink']) => boolean
  loadFromStorage: () => void
}

export const createFavoritesSlice: StateCreator<FavoritesSliceType> = (set, get) => ({
  favorites: [],
  handleClickFavorite: (recipe) => {
    if (get().favoriteExists(recipe.idDrink)) {
      set((state ) => ({
        favorites: state.favorites.filter(favorite => favorite.idDrink !== recipe.idDrink)
      }))
    } else {
      set((state) => ({
        favorites: [...state.favorites, recipe]
      }))
    }
    localStorage.setItem('favorites', JSON.stringify(get().favorites))
  },
  favoriteExists: (id) => {
    return get().favorites.some(favorite => favorite.idDrink === id)
  },
  loadFromStorage: () => {
    const storageFavorites = localStorage.getItem('favorites')
    if (storageFavorites) {
      set({
        favorites: JSON.parse(storageFavorites)
      })
    }
  },
})
