import { streamText } from 'ai'
import { openrouter } from '../lib/ai'

export default {
  async generateRecipe(prompt: string) {
    const result = streamText({
      model: openrouter('nvidia/nemotron-3-ultra-550b-a55b:free'),
      prompt,
      system: 'Eres un bartender que tiene 50 años de experiencia, responde solo a preguntas relacionadas sobre recetas de bebidas. Si te preguntan por algo distinto, responde "Lamentablemente solo puedo responder sobre recetas de bebidas, ¿Le puedo recomendar alguna?"'
    })

    return result.textStream
  }
}