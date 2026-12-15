import { knowledge } from './knowledge.generated'
import type { KnowledgeEntry } from './knowledge.generated'

export { knowledge }
export type { KnowledgeEntry }

export const KNOWLEDGE_INDEX_PATH = '/conhecimento'
export const KNOWLEDGE_INDEX_TITLE = 'Conteúdos sobre agentes de IA para empresas | Arkai Solutions'
export const KNOWLEDGE_INDEX_DESC =
  'Respostas diretas sobre agentes de IA em todos os setores da empresa: atendimento, vendas, secretaria, compras, financeiro, RH e operação. Quanto custa e como implantar.'

export function findKnowledge(path: string): KnowledgeEntry | undefined {
  return knowledge.find((k) => k.path === path)
}

export function knowledgeTitle(k: KnowledgeEntry) {
  return `${k.title} | Arkai Solutions`
}
