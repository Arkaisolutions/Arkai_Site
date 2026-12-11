import { useEffect } from 'react'
import type { ReactNode } from 'react'
import Footer from '../components/Footer'
import { config } from '../config'
import { clearAnalyticsConsent } from '../lib/consent'
import { setSeo } from '../lib/seo'

type LegalKind = 'privacy' | 'terms'

export default function LegalPage({ kind }: { kind: LegalKind }) {
  const isPrivacy = kind === 'privacy'

  useEffect(() => {
    document.documentElement.lang = 'pt-BR'
    setSeo({
      title: `${isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'} | Arkai Solutions`,
      description: isPrivacy
        ? 'Como a Arkai Solutions trata os dados do formulário e a medição de anúncios (Meta e Google), e como exercer seus direitos.'
        : 'Condições de uso do site da Arkai Solutions.',
      canonicalPath: isPrivacy ? '/privacidade' : '/termos',
    })
  }, [isPrivacy])

  return (
    <>
      <main className="container-content mx-auto max-w-3xl pb-24 pt-16 text-ink sm:pt-24">
        <a href="/" className="text-sm text-accent hover:underline">← Voltar para Arkai Solutions</a>
        <p className="mt-12 text-xs font-bold uppercase tracking-widest text-accent">
          Última atualização: 11 de dezembro de 2026
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          {isPrivacy ? 'Política de Privacidade' : 'Termos de Uso'}
        </h1>

        {isPrivacy ? <PrivacyContent /> : <TermsContent />}
      </main>
      <Footer />
    </>
  )
}

function PrivacyContent() {
  const resetCookieChoice = () => {
    clearAnalyticsConsent()
    window.location.reload()
  }

  return (
    <div className="mt-12 space-y-9 text-sm leading-7 text-muted">
      <Section title="Quem trata os dados">
        <p>
          Arkai Solutions, CNPJ {config.cnpj}, responsável pelo site arkaisolutions.com.br.
          Para qualquer assunto desta política, escreva para{' '}
          <a className="text-accent underline" href={`mailto:${config.email}`}>{config.email}</a>.
        </p>
      </Section>

      <Section title="Dados coletados no formulário">
        <p>
          Nome, e-mail, WhatsApp, empresa (opcional), setor, o maior gargalo descrito e a faixa de
          faturamento mensal escolhida. O site também registra o horário e a página de envio.
          Dados de origem da visita (por exemplo, de qual anúncio ou link você veio) são
          registrados apenas após o aceite da medição opcional.
        </p>
      </Section>

      <Section title="Para que usamos os dados">
        <p>
          Para responder à solicitação, entender a operação da empresa e fazer contato comercial
          pelo WhatsApp ou e-mail informados. Não vendemos seus dados e não os usamos para outra
          finalidade.
        </p>
      </Section>

      <Section title="Medição e anúncios (Meta e Google)">
        <p>
          Para medir o desempenho do site e das campanhas, usamos o Meta Pixel (Facebook e
          Instagram) e, pelo Google Tag Manager, o Google Analytics 4 e o acompanhamento de
          conversões do Google Ads. <strong className="text-ink">Nada disso é ativado antes do seu
          aceite</strong> no aviso de medição; se você recusar, nenhuma dessas ferramentas carrega.
        </p>
        <p className="mt-3">
          Com a medição ativa, são enviados eventos de navegação: visita de página, visualização
          da oferta, envio do formulário e clique no botão do WhatsApp. O conteúdo das suas
          conversas e respostas não é enviado às plataformas. A Meta e o Google usam esses
          eventos para medir resultados dos anúncios e podem usá-los para formar públicos de
          anúncios (remarketing), conforme as políticas de dados delas. Esses fornecedores podem
          tratar dados fora do Brasil, com as salvaguardas previstas na LGPD.
        </p>
        <p className="mt-3">
          Identificadores usados: a sua preferência de medição fica salva neste navegador e,
          com a medição ativa, as plataformas definem cookies próprios (como _fbp, da Meta, e
          _ga, do Google). Você pode mudar de ideia a qualquer momento:
        </p>
        <button type="button" onClick={resetCookieChoice} className="mt-3 text-accent underline underline-offset-2 hover:text-ink">
          Alterar preferência de medição
        </button>
      </Section>

      <Section title="Armazenamento e compartilhamento">
        <p>
          O site é hospedado na Vercel. As solicitações do formulário são recebidas e registradas
          em infraestrutura da própria Arkai (automação e banco de dados) e o atendimento segue
          pelo WhatsApp. Com a medição aceita, os eventos de navegação são compartilhados com a
          Meta e o Google, como descrito acima. Compartilhamos apenas o necessário para operar o
          site e o atendimento; não vendemos dados.
        </p>
      </Section>

      <Section title="Por quanto tempo guardamos">
        <p>
          Pelo tempo do contato comercial ou da relação de serviço, ou até você pedir a exclusão.
        </p>
      </Section>

      <Section title="Seus direitos (LGPD)">
        <p>
          Você pode pedir acesso, correção, exportação ou exclusão dos seus dados, e revogar o
          consentimento de medição, a qualquer momento. Basta escrever para{' '}
          <a className="text-accent underline" href={`mailto:${config.email}`}>{config.email}</a>{' '}
          que respondemos pelo mesmo canal.
        </p>
      </Section>
    </div>
  )
}

function TermsContent() {
  return (
    <div className="mt-12 space-y-9 text-sm leading-7 text-muted">
      <Section title="Uso deste site">
        <p>Este site apresenta a Arkai Solutions e permite solicitar uma conversa sobre serviços. O envio do formulário não cria contrato nem obrigação de contratação.</p>
      </Section>
      <Section title="Propostas e serviços">
        <p>Escopo, prazos, preços e responsabilidades de cada projeto precisam constar da proposta e do contrato aplicáveis. Informações gerais desta página não substituem esses documentos.</p>
      </Section>
      <Section title="Conteúdo e marcas">
        <p>Os textos, o logotipo e a identidade visual da Arkai pertencem à Arkai Solutions. Marcas e imagens de empresas atendidas aparecem com autorização dos titulares, apenas para indicar a relação com os projetos.</p>
      </Section>
      <Section title="Privacidade e contato">
        <p>Consulte a <a href="/privacidade" className="text-accent underline">Política de Privacidade</a> para informações sobre o formulário. Para contato sobre o site, escreva para <a href={`mailto:${config.email}`} className="text-accent underline">{config.email}</a>.</p>
      </Section>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-xl font-bold text-ink">{title}</h2>
      {children}
    </section>
  )
}
