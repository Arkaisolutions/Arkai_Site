import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import './ArkaiProofFaq.css'

interface Company {
  name: string
  image: string
  width: number
  height: number
  mediaVariant?: 'hotel' | 'solar' | 'principal'
}

type Locale = 'pt' | 'en' | 'es'

interface CompanyMeta {
  segment: string
  relationship: string
  imageAlt: string
}

interface SectionCopy {
  casesEyebrow: string
  casesTitle: string
  casesDescription: string
  ownTitle: string
  ownDescription: string
  ownOperations: { name: string; segment: string; what: string }[]
  carouselLabel: string
  carouselRole: string
  slideRole: string
  positionOf: string
  previous: string
  next: string
  chooseCompany: string
  showCompany: string
  play: string
  pause: string
  imageNote: string
  faqEyebrow: string
  faqTitle: string
  companies: CompanyMeta[]
  faqItems: ArkaiFaqItem[]
}

export interface ArkaiFaqItem {
  question: string
  answer: string
}

const companies: Company[] = [
  {
    name: 'Futuro Solar',
    image: '/assets/clientes/futuro-solar-marca-2026-09-25.webp',
    width: 900,
    height: 900,
    mediaVariant: 'solar',
  },
  {
    name: 'Principal Automóveis',
    image: '/assets/clientes/principal-automoveis-captura.png',
    width: 364,
    height: 122,
    mediaVariant: 'principal',
  },
  {
    name: 'Hotel Palace',
    image: '/assets/clientes/hotel-palace-captura.png',
    width: 525,
    height: 532,
    mediaVariant: 'hotel',
  },
  {
    name: 'FPVieira',
    image: '/assets/clientes/fpvieira-marca.webp',
    width: 900,
    height: 675,
  },
  {
    name: 'ClickParts Brasil',
    image: '/assets/clientes/clickparts-captura.png',
    width: 500,
    height: 357,
  },
]

const copy: Record<Locale, SectionCopy> = {
  pt: {
    casesEyebrow: 'Projetos e relações reais',
    casesTitle: 'Empresas e operações com projetos Arkai',
    ownTitle: 'Operações próprias: onde a Arkai testa primeiro',
    ownDescription: 'Negócios dos sócios da Arkai que rodam com os nossos agentes antes de levarmos a solução aos clientes.',
    ownOperations: [
      { name: 'Casaê Temporada', segment: 'Aluguel de temporada', what: 'Agente de IA que atende hóspedes no WhatsApp, consulta datas livres e vende hospedagem, além de ofertas enviadas com áudio' },
      { name: 'Hostel do Matuto', segment: 'Hospedagem', what: 'Agente de IA que atende hóspedes e faz reservas pelo WhatsApp' },
      { name: 'CM Fretes', segment: 'Fretes', what: 'WhatsApp integrado e atendimento organizado a partir da análise das conversas, para responder orçamento mais rápido' },
    ],
    casesDescription:
      'Estas empresas já receberam serviços com agentes de IA da Arkai. Projetos e resultados específicos são apresentados somente quando aprovados para divulgação.',
    carouselLabel: 'Empresas e operações com projetos Arkai',
    carouselRole: 'carrossel',
    slideRole: 'slide',
    positionOf: 'de',
    previous: 'Mostrar empresa anterior',
    next: 'Mostrar próxima empresa',
    chooseCompany: 'Escolher empresa',
    showCompany: 'Mostrar',
    play: 'Reproduzir',
    pause: 'Pausar',
    imageNote: '',
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Respostas claras antes de começar',
    companies: [
      {
        segment: 'Energia solar',
        relationship: 'Agentes de IA no atendimento e na qualificação de contatos',
        imageAlt: 'Símbolo de sol e ondas com o nome Futuro Solar',
      },
      {
        segment: 'Agência de carros',
        relationship: 'Atendimento automatizado com agentes da Arkai',
        imageAlt: 'Logo da Principal Automóveis enviada como referência',
      },
      {
        segment: 'Hotelaria / turismo',
        relationship: 'Agente de IA no atendimento pelo WhatsApp',
        imageAlt: 'Captura enviada da marca Hotel Palace',
      },
      {
        segment: 'Manutenção predial',
        relationship: 'Agentes de IA na operação de ordens de serviço',
        imageAlt: 'Marca FPVieira sobre fundo escuro',
      },
      {
        segment: 'Autopeças',
        relationship: 'Agentes de IA no atendimento e na qualificação pelo WhatsApp',
        imageAlt: 'Marca ClickParts Brasil',
      },
    ],
    faqItems: [
      {
        question: 'O que são os seis agentes de IA?',
        answer:
          'São seis frentes de trabalho: Atendimento, Qualificação, Marketing e tráfego, Gestão comercial, Leitura de números e Acompanhamento. A configuração de cada agente depende do diagnóstico da operação.',
      },
      {
        question: 'A Arkai também cria sites e plataformas?',
        answer:
          'Sim. Também desenvolvemos sites, softwares e plataformas. Eles podem complementar os agentes de IA ou atender a uma necessidade específica do projeto.',
      },
      {
        question: 'Vocês atendem minha área de atuação?',
        answer:
          'Trabalhamos com necessidades de saúde e bem-estar, imobiliária, varejo, viagens e turismo, entre outras áreas. Conversamos sobre cada operação para definir o que faz sentido implementar.',
      },
      {
        question: 'Como começa um projeto?',
        answer:
          'Primeiro entendemos a operação e suas prioridades. Em seguida, apresentamos uma proposta com escopo, integrações e etapas de implantação para avaliação antes do início.',
      },
      {
        question: 'Quem controla os dados da minha empresa?',
        answer:
          'Antes da implantação, definimos por escrito onde os dados ficam, quem pode acessá-los e como solicitar exportação ou exclusão, conforme o contrato e a Política de Privacidade.',
      },
      {
        question: 'Posso acompanhar as conversas dos agentes?',
        answer:
          'O acesso aos registros e ao acompanhamento é configurado conforme a operação e as permissões acordadas. Na proposta, mostramos o que sua equipe poderá visualizar e ajustar.',
      },
      {
        question: 'E se eu quiser encerrar o serviço?',
        answer:
          'As condições de cancelamento, entrega dos dados e revogação de acessos são apresentadas antes da contratação e formalizadas no contrato.',
      },
      {
        question: 'Preciso trocar meu sistema atual?',
        answer:
          'Não necessariamente. Mapeamos as ferramentas que você já usa e avaliamos as integrações possíveis. Se alguma conexão não for viável, explicamos as alternativas antes de implementar.',
      },
      {
        question: 'Quanto custa um agente de IA para minha empresa?',
        answer:
          'Na Arkai, a implantação custa R$ 2.470 (pagamento único) e a operação dos seis agentes custa R$ 2.470 por mês, com acompanhamento incluso. O escopo exato é confirmado no diagnóstico.',
      },
      {
        question: 'Agente de IA substitui o atendente?',
        answer:
          'Ele assume o primeiro atendimento, a qualificação e o follow-up, 24 horas por dia. Sua equipe recebe o cliente pronto e cuida do que exige gente: negociação, exceções e relacionamento.',
      },
      {
        question: 'Funciona no WhatsApp que eu já uso?',
        answer:
          'Sim. Os agentes atendem no número que seus clientes já conhecem. O canal e a forma de conexão são definidos no diagnóstico.',
      },
      {
        question: 'Qual a diferença entre chatbot e agente de IA?',
        answer:
          'O chatbot segue um roteiro fixo de botões e trava quando a conversa foge do script. O agente de IA entende texto e áudio livres, consulta seus dados e executa a ação: responde, qualifica, agenda e registra no CRM.',
      },
      {
        question: 'Quanto tempo leva para implantar?',
        answer:
          'Em até 30 dias do diagnóstico ao go-live: configuração, treinamento com seu conteúdo e testes acompanhados antes de liberar.',
      },
    ],
  },
  en: {
    casesEyebrow: 'Real projects and relationships',
    casesTitle: 'Companies and operations connected to Arkai projects',
    ownTitle: 'Own operations: where Arkai tests first',
    ownDescription: 'Businesses owned by Arkai partners that run on our agents before we bring the solution to clients.',
    ownOperations: [
      { name: 'Casaê Temporada', segment: 'Vacation rentals', what: 'AI agent that serves guests on WhatsApp, checks open dates and sells stays, plus offers sent with audio' },
      { name: 'Hostel do Matuto', segment: 'Hospitality', what: 'AI agent that serves guests and takes bookings on WhatsApp' },
      { name: 'CM Fretes', segment: 'Freight', what: 'Integrated WhatsApp and customer service reorganized from a conversation analysis, to answer quotes faster' },
    ],
    casesDescription:
      'These companies have received Arkai AI agent services. Specific projects and results are shared only when approved for publication.',
    carouselLabel: 'Companies and operations connected to Arkai projects',
    carouselRole: 'carousel',
    slideRole: 'slide',
    positionOf: 'of',
    previous: 'Show previous company',
    next: 'Show next company',
    chooseCompany: 'Choose a company',
    showCompany: 'Show',
    play: 'Play',
    pause: 'Pause',
    imageNote: '',
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Clear answers before we begin',
    companies: [
      {
        segment: 'Solar energy',
        relationship: 'AI agents for customer service and lead qualification',
        imageAlt: 'Sun and waves symbol with the Futuro Solar name',
      },
      {
        segment: 'Car dealership',
        relationship: 'Automated customer service with Arkai agents',
        imageAlt: 'Principal Automóveis logo supplied as a reference',
      },
      {
        segment: 'Hospitality / travel',
        relationship: 'AI agent for WhatsApp customer service',
        imageAlt: 'Supplied capture of the Hotel Palace brand',
      },
      {
        segment: 'Building maintenance',
        relationship: 'AI agents in the service-order operation',
        imageAlt: 'FPVieira brand on a dark background',
      },
      {
        segment: 'Auto parts',
        relationship: 'AI agents for customer service and lead qualification on WhatsApp',
        imageAlt: 'ClickParts Brasil brand',
      },
    ],
    faqItems: [
      {
        question: 'What are the six AI agents?',
        answer:
          'They cover six areas: Customer service, Qualification, Marketing and traffic, Sales management, Performance insights, and Follow-up. Each agent is configured after reviewing the operation.',
      },
      {
        question: 'Does Arkai also build websites and platforms?',
        answer:
          'Yes. We also develop websites, software, and platforms. They can complement the AI agents or address a specific project need.',
      },
      {
        question: 'Do you work in my industry?',
        answer:
          'We work with needs in health and wellness, real estate, retail, travel and tourism, and other sectors. We review each operation to decide what makes sense to implement.',
      },
      {
        question: 'How does a project start?',
        answer:
          'We first learn about the operation and its priorities. Then we present a proposal covering scope, integrations, and implementation stages for review before work begins.',
      },
      {
        question: 'Who controls my company’s data?',
        answer:
          'Before implementation, we define in writing where data is stored, who can access it, and how to request export or deletion, according to the contract and Privacy Policy.',
      },
      {
        question: 'Can I review the agents’ conversations?',
        answer:
          'Access to records and monitoring is configured for the operation and the agreed permissions. The proposal explains what your team will be able to view and adjust.',
      },
      {
        question: 'What if I want to end the service?',
        answer:
          'Cancellation terms, data handover, and access revocation are presented before contracting and formalized in the agreement.',
      },
      {
        question: 'Do I need to replace my current system?',
        answer:
          'Not necessarily. We review the tools you already use and assess possible integrations. If a connection is not feasible, we explain the alternatives before implementation.',
      },
      {
        question: 'How much does an AI agent cost for my company?',
        answer:
          'At Arkai, implementation costs R$ 2,470 (one-time payment) and the operation of the six agents costs R$ 2,470 per month, with ongoing follow-up included. The exact scope is confirmed in the diagnosis.',
      },
      {
        question: 'Does an AI agent replace my support staff?',
        answer:
          'It takes over first response, qualification and follow-up, 24 hours a day. Your team receives customers ready to buy and handles what needs people: negotiation, exceptions and relationships.',
      },
      {
        question: 'Does it work on the WhatsApp number I already use?',
        answer:
          'Yes. The agents reply on the number your customers already know. The channel and connection method are defined in the diagnosis.',
      },
      {
        question: 'What is the difference between a chatbot and an AI agent?',
        answer:
          'A chatbot follows a fixed script of buttons and gets stuck when the conversation leaves the script. An AI agent understands free text and voice notes, checks your data and takes action: it replies, qualifies, books and logs in the CRM.',
      },
      {
        question: 'How long does implementation take?',
        answer:
          'Up to 30 days from diagnosis to go-live: configuration, training with your content and supervised tests before release.',
      },
    ],
  },
  es: {
    casesEyebrow: 'Proyectos y relaciones reales',
    casesTitle: 'Empresas y operaciones vinculadas a proyectos Arkai',
    ownTitle: 'Operaciones propias: donde Arkai prueba primero',
    ownDescription: 'Negocios de los socios de Arkai que funcionan con nuestros agentes antes de llevar la solución a los clientes.',
    ownOperations: [
      { name: 'Casaê Temporada', segment: 'Alquiler de temporada', what: 'Agente de IA que atiende a huéspedes por WhatsApp, consulta fechas libres y vende estadías, además de ofertas enviadas con audio' },
      { name: 'Hostel do Matuto', segment: 'Hospedaje', what: 'Agente de IA que atiende a huéspedes y hace reservas por WhatsApp' },
      { name: 'CM Fretes', segment: 'Fletes', what: 'WhatsApp integrado y atención organizada a partir del análisis de las conversaciones, para responder presupuestos más rápido' },
    ],
    casesDescription:
      'Estas empresas ya recibieron servicios con agentes de IA de Arkai. Los proyectos y resultados específicos se comparten solo cuando se aprueba su publicación.',
    carouselLabel: 'Empresas y operaciones vinculadas a proyectos Arkai',
    carouselRole: 'carrusel',
    slideRole: 'diapositiva',
    positionOf: 'de',
    previous: 'Mostrar empresa anterior',
    next: 'Mostrar siguiente empresa',
    chooseCompany: 'Elegir empresa',
    showCompany: 'Mostrar',
    play: 'Reproducir',
    pause: 'Pausar',
    imageNote: '',
    faqEyebrow: 'Preguntas frecuentes',
    faqTitle: 'Respuestas claras antes de comenzar',
    companies: [
      {
        segment: 'Energía solar',
        relationship: 'Agentes de IA en la atención y calificación de contactos',
        imageAlt: 'Símbolo de sol y ondas con el nombre Futuro Solar',
      },
      {
        segment: 'Agencia de autos',
        relationship: 'Atención automatizada con agentes de Arkai',
        imageAlt: 'Logotipo de Principal Automóveis proporcionado como referencia',
      },
      {
        segment: 'Hotelería / turismo',
        relationship: 'Agente de IA en la atención por WhatsApp',
        imageAlt: 'Captura proporcionada de la marca Hotel Palace',
      },
      {
        segment: 'Mantenimiento de edificios',
        relationship: 'Agentes de IA en la operación de órdenes de servicio',
        imageAlt: 'Marca FPVieira sobre fondo oscuro',
      },
      {
        segment: 'Autopartes',
        relationship: 'Agentes de IA en la atención y calificación por WhatsApp',
        imageAlt: 'Marca ClickParts Brasil',
      },
    ],
    faqItems: [
      {
        question: '¿Qué son los seis agentes de IA?',
        answer:
          'Son seis áreas de trabajo: Atención, Calificación, Marketing y tráfico, Gestión comercial, Análisis de resultados y Seguimiento. Cada agente se configura después de analizar la operación.',
      },
      {
        question: '¿Arkai también crea sitios y plataformas?',
        answer:
          'Sí. También desarrollamos sitios web, software y plataformas. Pueden complementar a los agentes de IA o responder a una necesidad específica del proyecto.',
      },
      {
        question: '¿Trabajan en mi sector?',
        answer:
          'Trabajamos con necesidades de salud y bienestar, inmobiliarias, comercio, viajes y turismo, entre otros sectores. Evaluamos cada operación para definir qué conviene implementar.',
      },
      {
        question: '¿Cómo comienza un proyecto?',
        answer:
          'Primero conocemos la operación y sus prioridades. Después presentamos una propuesta con alcance, integraciones y etapas de implementación para su evaluación antes de comenzar.',
      },
      {
        question: '¿Quién controla los datos de mi empresa?',
        answer:
          'Antes de la implementación, definimos por escrito dónde se almacenan los datos, quién puede acceder a ellos y cómo solicitar su exportación o eliminación, según el contrato y la Política de Privacidad.',
      },
      {
        question: '¿Puedo revisar las conversaciones de los agentes?',
        answer:
          'El acceso a los registros y al seguimiento se configura según la operación y los permisos acordados. La propuesta explica qué podrá ver y ajustar su equipo.',
      },
      {
        question: '¿Qué pasa si quiero cancelar el servicio?',
        answer:
          'Las condiciones de cancelación, entrega de datos y revocación de accesos se presentan antes de contratar y se formalizan en el contrato.',
      },
      {
        question: '¿Necesito cambiar mi sistema actual?',
        answer:
          'No necesariamente. Revisamos las herramientas que ya utiliza y evaluamos las integraciones posibles. Si alguna conexión no es viable, explicamos las alternativas antes de implementar.',
      },
      {
        question: '¿Cuánto cuesta un agente de IA para mi empresa?',
        answer:
          'En Arkai, la implementación cuesta R$ 2.470 (pago único) y la operación de los seis agentes cuesta R$ 2.470 por mes, con acompañamiento incluido. El alcance exacto se confirma en el diagnóstico.',
      },
      {
        question: '¿El agente de IA reemplaza al personal de atención?',
        answer:
          'Asume la primera respuesta, la calificación y el seguimiento, 24 horas al día. Tu equipo recibe al cliente listo y se ocupa de lo que necesita personas: negociación, excepciones y relación.',
      },
      {
        question: '¿Funciona en el WhatsApp que ya uso?',
        answer:
          'Sí. Los agentes responden en el número que tus clientes ya conocen. El canal y la forma de conexión se definen en el diagnóstico.',
      },
      {
        question: '¿Cuál es la diferencia entre un chatbot y un agente de IA?',
        answer:
          'El chatbot sigue un guion fijo de botones y se traba cuando la conversación sale del guion. El agente de IA entiende texto y audio libres, consulta tus datos y ejecuta la acción: responde, califica, agenda y registra en el CRM.',
      },
      {
        question: '¿Cuánto tarda la implementación?',
        answer:
          'Hasta 30 días del diagnóstico al go-live: configuración, entrenamiento con tu contenido y pruebas acompañadas antes de liberar.',
      },
    ],
  },
}

/** Itens do FAQ por idioma, usados pelo pré-render para o JSON-LD FAQPage. */
// eslint-disable-next-line react-refresh/only-export-components -- consumido só pelo entry-server no build
export function getArkaiFaqItems(locale: Locale): ArkaiFaqItem[] {
  return copy[locale].faqItems
}

function localeFor(language: string): Locale {
  if (language.startsWith('en')) return 'en'
  if (language.startsWith('es')) return 'es'
  return 'pt'
}

function getPosition(index: number, activeIndex: number): 'before' | 'active' | 'after' | 'back' {
  const distance = (index - activeIndex + companies.length) % companies.length
  if (distance === 0) return 'active'
  if (distance === 1) return 'after'
  if (distance === companies.length - 1) return 'before'
  return 'back'
}

export function ArkaiCases() {
  const { i18n } = useTranslation()
  const text = copy[localeFor(i18n.resolvedLanguage || i18n.language)]
  const [activeIndex, setActiveIndex] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window),
  )
  const [pageVisible, setPageVisible] = useState(true)
  const sectionRef = useRef<HTMLElement>(null)
  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null)
  const titleId = useId()

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReducedMotion(motionPreference.matches)
    updateMotion()
    motionPreference.addEventListener('change', updateMotion)
    return () => motionPreference.removeEventListener('change', updateMotion)
  }, [])

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === 'visible')
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    const element = sectionRef.current
    if (!element) return
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const autoplaying = visible && pageVisible && !reducedMotion && !dragging

  useEffect(() => {
    if (!autoplaying) return
    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % companies.length)
    }, 3200)
    return () => window.clearTimeout(timeout)
  }, [activeIndex, autoplaying])

  const showPrevious = () =>
    setActiveIndex((current) => (current - 1 + companies.length) % companies.length)
  const showNext = () => setActiveIndex((current) => (current + 1) % companies.length)

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      showPrevious()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      showNext()
    } else if (event.key === 'Home') {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setActiveIndex(companies.length - 1)
    }
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointerStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
    setDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current
    if (!start || start.id !== event.pointerId) return
    const offset = Math.max(-220, Math.min(220, event.clientX - start.x))
    event.currentTarget.style.setProperty('--arkai-case-drag-x', `${offset}px`)
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current
    if (!start || start.id !== event.pointerId) return
    pointerStart.current = null
    event.currentTarget.style.removeProperty('--arkai-case-drag-x')
    setDragging(false)
    const deltaX = event.clientX - start.x
    const deltaY = event.clientY - start.y
    if (Math.abs(deltaX) < 35 || Math.abs(deltaX) <= Math.abs(deltaY)) return
    if (deltaX > 0) showPrevious()
    else showNext()
  }

  const handlePointerCancel = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current?.id !== event.pointerId) return
    pointerStart.current = null
    event.currentTarget.style.removeProperty('--arkai-case-drag-x')
    setDragging(false)
  }

  return (
    <section id="cases" ref={sectionRef} className="arkai-cases" aria-labelledby={titleId}>
      <div className="container-content">
        <div className="arkai-cases__heading">
          <span className="arkai-proof__eyebrow">{text.casesEyebrow}</span>
          <h2 id={titleId}>{text.casesTitle}</h2>
          <p>{text.casesDescription}</p>
        </div>

        <div
          className={`arkai-cases__stage${dragging ? ' arkai-cases__stage--dragging' : ''}`}
          role="region"
          aria-roledescription={text.carouselRole}
          aria-label={text.carouselLabel}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
        >
          <div className="arkai-cases__slides">
            {companies.map((company, index) => {
              const meta = text.companies[index]
              const position = getPosition(index, activeIndex)
              return (
                <article
                  key={company.name}
                  className={`arkai-cases__card arkai-cases__card--${position}`}
                  role="group"
                  aria-roledescription={text.slideRole}
                  aria-label={`${index + 1} ${text.positionOf} ${companies.length}: ${company.name}`}
                  aria-current={position === 'active' ? 'true' : undefined}
                >
                  <div className={`arkai-cases__media${company.mediaVariant ? ` arkai-cases__media--${company.mediaVariant}` : ''}`}>
                    <img
                      src={company.image}
                      alt={meta.imageAlt}
                      width={company.width}
                      height={company.height}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                </article>
              )
            })}
          </div>

        </div>
        <div className="arkai-cases__details" aria-live={autoplaying ? 'off' : 'polite'} aria-atomic="true">
          <span className="arkai-cases__count">{String(activeIndex + 1).padStart(2, '0')} / {String(companies.length).padStart(2, '0')}</span>
          <h3>{companies[activeIndex].name}</h3>
          <p className="arkai-cases__segment">{text.companies[activeIndex].segment}</p>
          <p className="arkai-cases__relationship">{text.companies[activeIndex].relationship}</p>
        </div>
        <ul className="arkai-cases__list">
          {companies.map((company, index) => (
            <li key={company.name}>
              <strong>{company.name}</strong> · {text.companies[index].segment} · {text.companies[index].relationship}
            </li>
          ))}
        </ul>
        <div className="arkai-cases__own">
          <h3>{text.ownTitle}</h3>
          <p>{text.ownDescription}</p>
          <ul className="arkai-cases__list">
            {text.ownOperations.map((op) => (
              <li key={op.name}>
                <strong>{op.name}</strong> · {op.segment} · {op.what}
              </li>
            ))}
          </ul>
        </div>
        {text.imageNote && <p className="arkai-cases__note">{text.imageNote}</p>}
      </div>
    </section>
  )
}

export function ArkaiFAQ({ items }: { items?: ArkaiFaqItem[] }) {
  const { i18n } = useTranslation()
  const text = copy[localeFor(i18n.resolvedLanguage || i18n.language)]
  const faqItems = items ?? text.faqItems
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const titleId = useId()
  const baseId = useId().replaceAll(':', '')

  return (
    <section id="faq" className="arkai-faq" aria-labelledby={titleId}>
      <div className="container-content">
        <div className="arkai-faq__heading">
          <span className="arkai-proof__eyebrow">{text.faqEyebrow}</span>
          <h2 id={titleId}>{text.faqTitle}</h2>
        </div>
        <div className="arkai-faq__grid">
          {faqItems.map((item, index) => {
            const open = openIndex === index
            const panelId = `arkai-faq-panel-${baseId}-${index}`
            return (
              <article key={item.question} className={`arkai-faq__item${open ? ' arkai-faq__item--open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="arkai-faq__toggle" aria-hidden="true">{open ? '−' : '+'}</span>
                  </button>
                </h3>
                <div id={panelId} className="arkai-faq__answer" hidden={!open}>
                  <p>{item.answer}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function ArkaiProofFaq() {
  return (
    <>
      <ArkaiCases />
      <ArkaiFAQ />
    </>
  )
}
