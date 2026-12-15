import { useEffect } from 'react'
import Footer from '../components/Footer'
import { whatsappLink } from '../config'
import {
  findKnowledge,
  knowledge,
  knowledgeTitle,
  KNOWLEDGE_INDEX_DESC,
  KNOWLEDGE_INDEX_PATH,
  KNOWLEDGE_INDEX_TITLE,
} from '../content/knowledge'
import type { KnowledgeEntry } from '../content/knowledge'
import { setSeo } from '../lib/seo'
import './KnowledgePage.css'

const TYPE_LABEL: Record<string, string> = {
  institucional: 'Sobre a Arkai',
  faq: 'Pergunta frequente',
  comparativo: 'Comparativo',
  segmento: 'Segmento',
  area: 'Setor da empresa',
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main className="container-content mx-auto max-w-3xl pb-24 pt-16 text-ink sm:pt-24">
        <nav aria-label="Navegação" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="/" className="text-accent hover:underline">← Arkai Solutions</a>
          <a href={KNOWLEDGE_INDEX_PATH} className="text-accent hover:underline">Todos os conteúdos</a>
        </nav>
        {children}
        <section className="mt-16 rounded-2xl border border-line p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Arkai Solutions</p>
          <h2 className="mt-2 text-xl font-extrabold">
            Não é você que se molda ao sistema. É o sistema que se molda a você.
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            No diagnóstico, a Arkai escuta as dores de cada setor, encontra a tarefa que mais pesa e mostra o agente de IA
            que assume esse trabalho, integrado às ferramentas que sua equipe já usa, com prazo e preço.
          </p>
          <p className="mt-3 text-sm font-bold text-ink">
            Tecnologia de ponta pelo preço de um funcionário CLT.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/diagnostico" className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-bg hover:opacity-90">
              Quero meu diagnóstico
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site e quero saber mais sobre os agentes de IA.')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line px-5 py-2.5 text-sm font-bold hover:border-accent"
            >
              Falar no WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default function KnowledgePage({ path }: { path: string }) {
  const entry = findKnowledge(path)

  useEffect(() => {
    document.documentElement.lang = 'pt-BR'
    if (entry) {
      setSeo({ title: knowledgeTitle(entry), description: entry.description, canonicalPath: entry.path })
    } else {
      setSeo({ title: KNOWLEDGE_INDEX_TITLE, description: KNOWLEDGE_INDEX_DESC, canonicalPath: KNOWLEDGE_INDEX_PATH })
    }
  }, [entry])

  if (!entry) {
    const groups = [
      { title: 'Sobre a Arkai', items: knowledge.filter((k) => k.type === 'institucional') },
      { title: 'Perguntas frequentes e comparativos', items: knowledge.filter((k) => k.type === 'faq' || k.type === 'comparativo') },
      { title: 'Setores da empresa', items: knowledge.filter((k) => k.type === 'area') },
      { title: 'Segmentos', items: knowledge.filter((k) => k.type === 'segmento') },
    ]
    return (
      <Shell>
        <h1 className="mt-12 text-4xl font-black tracking-tight sm:text-5xl">Conteúdos sobre agentes de IA para empresas</h1>
        <p className="mt-4 text-base leading-7 text-muted">
          Respostas diretas para as perguntas que donos de empresa fazem antes de colocar agentes de IA para trabalhar em
          qualquer setor: atendimento, vendas, secretaria, compras, financeiro, RH e operação.
        </p>
        {groups.map((g) => (
          <section key={g.title} className="mt-12">
            <h2 className="text-xl font-extrabold">{g.title}</h2>
            <ul className="mt-4 space-y-4">
              {g.items.map((k) => (
                <li key={k.slug}>
                  <a href={k.path} className="font-bold text-accent hover:underline">{k.title}</a>
                  <p className="mt-1 text-sm leading-6 text-muted">{k.description}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Shell>
    )
  }

  const related = entry.related
    .map((slug) => knowledge.find((k) => k.slug === slug))
    .filter((k): k is KnowledgeEntry => Boolean(k))

  return (
    <Shell>
      <article>
        <p className="mt-12 text-xs font-bold uppercase tracking-widest text-accent">
          {TYPE_LABEL[entry.type] ?? 'Conteúdo'} · Atualizado em{' '}
          <time dateTime={entry.updated}>{formatDate(entry.updated)}</time>
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{entry.title}</h1>
        <div className="kb-body" dangerouslySetInnerHTML={{ __html: entry.html }} />
      </article>
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="text-lg font-extrabold">Leia também</h2>
          <ul className="mt-3 space-y-2">
            {related.map((k) => (
              <li key={k.slug}>
                <a href={k.path} className="text-accent hover:underline">{k.title}</a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Shell>
  )
}
