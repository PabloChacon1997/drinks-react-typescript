import { useEffect, useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router";

import { useAppStore } from "../store/useAppStore";

export default function Header() {
  const [searchFilters, setSearchFilters] = useState({
    ingredient: '',
    category: ''
  });

  const { pathname } = useLocation();
  const isHome = useMemo(() => pathname === '/' , [pathname])
  const fecthCategories = useAppStore((state) => state.fecthCategories)
  const categories = useAppStore((state) => state.categories)
  const searchRecipies = useAppStore((state) => state.searchRecipies)
  const showNotification = useAppStore((state) => state.showNotification)
  
  useEffect(() => {
    fecthCategories()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement> | React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>) => {
    setSearchFilters({
      ...searchFilters,
      [e.target.name]: e.target.value
    })
  }
  

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(searchFilters).includes('')) {
      showNotification({ error: true, text: 'Todos los campos son obligatorios' })
      return;
    }

    // Consultar las recetas
    searchRecipies(searchFilters)
  }

  return (
    <header className={isHome ? 'bg-header bg-center bg-cover': 'bg-slate-800'}>
      <div className="mx-auto container px-5 py-16">
        <div className="flex justify-between items-center">
          <div>
            <img className="w-32" src="/logo.svg" alt="Logotipo" />
          </div>
          <nav className="flex gap-4">
            <NavLink
              className={({isActive}) => 
                isActive ? "text-orange-500 uppercase font-bold":"text-white uppercase font-bold"
              }
              to={'/'}
            >Inicio</NavLink>
            <NavLink 
              className={({isActive}) => 
                isActive ? "text-orange-500 uppercase font-bold":"text-white uppercase font-bold"
              }
              to={'/favorites'}>Favoritos</NavLink>
            <NavLink 
              className={({isActive}) => 
                isActive ? "text-orange-500 uppercase font-bold":"text-white uppercase font-bold"
              }
              to={'/generate'}>Generar con IA</NavLink>
          </nav>
        </div>
        {
          isHome && (
            <form
              className="md:w-1/2 2xl:w-2/3 bg-orange-400 my-32 p-10 rounded-lg shadow space-y-6"
              onSubmit={handleSubmit}
            >
              <div className="space-y-4">
                <label 
                  className="block text-white uppercase font-extrabold text-lg"
                  htmlFor="ingredient"
                >Nombre o Ingredientes</label>
                <input 
                  type="text"
                  id="ingredient"
                  name="ingredient"
                  className="p-3 w-full rounded-lg focus:outline-none bg-white"
                  placeholder="Nombre o ingrediente. Ej: Tequila, Vodka, Café"
                  onChange={handleChange}
                  value={searchFilters.ingredient}
                />
              </div>
              <div className="space-y-4">
                <label 
                  className="block text-white uppercase font-extrabold text-lg"
                  htmlFor="category"
                >Categoría</label>
                <select 
                  id="category"
                  name="category"
                  className="p-3 w-full rounded-lg focus:outline-none bg-white"
                  onChange={handleChange}
                  value={searchFilters.category}
                >
                  <option value="">--Seleccione--</option>
                  {
                    categories.drinks.map(category => (
                      <option 
                        key={category.strCategory}
                        value={category.strCategory}
                      >{category.strCategory}</option>
                    ))
                  }
                </select>
              </div>
              <input 
                type="submit"
                value="Buscar Recetas"
                className="cursor-pointer bg-orange-800 hover:bg-orange-900 text-white font-extrabold w-full p-2 rounded-lg uppercase"
              />
            </form>
          )
        }
      </div>
    </header>
  )
}
