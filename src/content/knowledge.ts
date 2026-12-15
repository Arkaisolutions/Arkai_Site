import { knowledge } from './knowledge.generated'
import type { KnowledgeEntry } from './knowledge.generated'

export { knowledge }
export type { KnowledgeEntry }

export const KNOWLEDGE_INDEX_PATH = '/conhecimento'
export const KNOWLEDGE_INDEX_TITLE = 'Conteúdos sobre agentes de IA para empresas | Arkai Solutions'
export const KNOWLEDGE_INDEX_DESC =
  'Respostas diretas sobre agentes de IA no WhatsApp: quanto custa, como implantar, chatbot × agente, SDR, qualificação de leads e segmentos atendidos pela Arkai.'

export function findKnowledge(path: string): KnowledgeEntry | undefined {
  return knowledge.find((k) => k.path === path)
}

export function knowledgeTitle(k: KnowledgeEntry) {
  return `${k.title} | Arkai Solutions`
}
