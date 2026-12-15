# Continuidade — site Arkai Solutions

Atualizado em 09/12/2026 (America/Sao_Paulo). Este arquivo é um resumo operacional, não uma transcrição de conversas. Antes de agir, confira o código, `git status`, o último commit e o ambiente publicado.

## Onde estamos

## Assunto concluído em 11/12/2026: SEO fase 1 (diagnóstico de 09/12)

- Pedido em 09/12/2026: o usuário trouxe o documento "Site Arkai: oferta + SEO — diagnóstico e plano" (09/12). Este branch `seo-fase-1` executa os itens da "semana 1" que não dependem de decisão do dono.
- Fatos verificados antes de editar: `$997` e `socialClients` nos locales eram **código morto** (a página renderiza `ArkaiFAQ`/`ArkaiCases`, sem $997); a única presença da ClickParts no ar era o carrossel de cases.
- Feito neste branch: ClickParts removida do carrossel (`ArkaiProofFaq.tsx`, 3 idiomas) por fim da relação em 18/10 (relato do documento); limpeza do código morto ($997 e ClickParts em pt/en/es); título/descrição da home com palavra-chave ("Agentes de IA para atendimento e vendas no WhatsApp") no `index.html` e em `oferta.metaTitle/metaDesc`; `taxID` (CNPJ) no schema Organization; `vercel.json` com rewrites explícitos (URL inexistente agora responde 404) + `public/404.html`; sitemap com /privacidade e /termos.
- Não feito de propósito (decisão do dono, ver docs/reescrita e o documento de 09/12): reposicionamento da oferta e preço (implantação R$ 2.000–2.500, fim do setup grátis), nomes Hotel Palace/Futuro Solar/Principal (exigem autorização por escrito documentada; imagens foram enviadas pelo usuário em outubro), pré-render/Astro, páginas de serviço/nicho, hreflang EN/ES, qual Instagram é o oficial.
- Também a pedido do usuário (09/12): removidos TODOS os travessões (— e –) dos textos visíveis nos 3 idiomas (120 substituições, reescritas com vírgula, dois pontos ou ponto; faixas numéricas viraram "a"/"to"). Hífens de palavras compostas (follow-up, e-mail) preservados.
- Briefing executivo de 09/12 aplicado no mesmo branch, com as decisões do dono:
  - Oferta: implantação R$ 2.500 (pagamento único) + R$ 2.500/mês; removidos setup grátis, contador de vagas e "10 vagas"; CTAs "Quero meu diagnóstico"; zero preço em dólar (planos da /agencia em "Sob consulta"; faixas EN/ES do formulário em R$); tabela fecha em custo por hora coberta (R$ 14,20 × R$ 3,47) e cabeçalho sem "salário mínimo"; público "a partir de 10 funcionários ou R$ 50 mil/mês"; subtítulo do preço sem âncora de salário mínimo.
  - Clientes autorizados no carrossel, nesta ordem: Futuro Solar, Principal Automóveis, Hotel Palace, FPVieira (marca própria gerada em public/assets/clientes/fpvieira-marca.png); nota "arte recriada" removida.
  - FAQ ganhou 5 perguntas de busca real (custo com preços verdadeiros, substitui atendente, WhatsApp atual, chatbot × agente, prazo) nos 3 idiomas.
  - SEO visível: parágrafo com palavras-chave sob o H1; title/description do briefing; JSON-LD Organization completo (telefone, e-mail, logo.png) + Service (ofertas em BRL) + FAQPage (injetado no pré-render da home).
  - Técnico: idioma passa a vir da URL (/ = pt, /en, /es; fallback pt; botão do menu navega entre URLs; link interno segue o idioma via interceptador de clique); **pré-render (SSG)** de /, /en, /es, /agencia, /diagnostico, /privacidade e /termos via `scripts/prerender.mjs` (entra na cadeia `npm run build`, roda na Vercel); hreflang recíproco na home (HTML e sitemap); vercel.json com destinos explícitos por rota e 404 real; hidratação com `data-ssr-path` (rotas não pré-renderizadas seguem como SPA).
- Verificações: `npm run lint` e `npm run build` limpos; HTML das 7 rotas conferido (título, H1, FAQ e JSON-LD presentes sem JS; /en e /es com lang e canonical próprios); hidratação sem erro de console no build servido localmente; botão de idioma navegando / → /en com conteúdo em inglês. NÃO verificado ainda: comportamento do rewrite/404 na Vercel (depende do deploy) e recebimento de eventos após as mudanças.
- Revisão externa de 09/12 aplicada: `audiences.subtitle` agora traz o público novo (o "R$ 300 mil a 1 milhão" tinha sobrado ali; o hero da /agencia voltou ao texto original), badge da oferta virou "Agentes de IA para empresas" (3 idiomas), /agencia perdeu a âncora de salário mínimo e os 3 planos "Sob consulta" viraram a oferta única (implantação R$ 2.500 + R$ 2.500/mês, card único em destaque), e a Offer "Mensalidade" do JSON-LD ganhou UnitPriceSpecification com unitCode MON.
- Política de privacidade completada para campanhas (11/12, pedido do usuário): seção "Medição e anúncios (Meta e Google)" descrevendo Pixel/GTM/GA4/conversões do Ads, eventos enviados, remarketing, cookies (_fbp, _ga), transferência internacional e revogação pelo botão de preferência; campos de rascunho preenchidos com o fluxo real (CNPJ, Vercel, infra própria, retenção, direitos LGPD); aviso amarelo de rascunho e noindex removidos (páginas legais indexáveis, com "Última atualização"). A revisão jurídica formal segue pendente do usuário; o comportamento de consentimento NÃO foi alterado.
- Avisos: o formulário de diagnóstico NÃO foi alterado (item 8 do briefing fica para a fase 2, para não arriscar o fluxo GTM/webhook validado); o teste local de /en serve o arquivo via /en/index.html (o vite preview não resolve diretório, a Vercel resolve e há rewrite explícito de garantia). Branch aguardando aprovação do dono para merge.
- Pós-publicação (11/12, noite): PageSpeed móvel deu 62 de desempenho com TBT de 18 s (SEO 100, Práticas 100, Acessibilidade 95). Correções aplicadas: shader Aurora (WebGL) desligado em celular/CPU fraca/economia de dados via useSyncExternalStore (gradiente estático permanece; era o grosso do trabalho da thread principal), fonte movida do @import no CSS para preconnect+link no index.html (fila bloqueante de ~880 ms), marcas do carrossel convertidas para WebP (382 KB → 53 KB) com width/height explícitos e lazy fora do primeiro slide, imagens mortas removidas (fachada 494 KB e captura da ClickParts). Pendente de nova medição no PageSpeed após o deploy; acessibilidade 95 (ordem de títulos e contraste) fica para a próxima rodada.
- CONCLUSÃO (11/12): merge bb3843d na main, deploy de produção confirmado (success). Provas colhidas por HTTP na produção: título com palavra-chave em /, /en e /es com lang e title próprios, H1 e FAQ presentes no HTML sem JavaScript, FAQPage no JSON-LD, URL inventada respondendo 404, seção de campanhas da política no ar. Também nesta leva: seção de termos de busca na home guiada por volume real do Keyword Planner (chatbot whatsapp ~15 mil/mês, crm whatsapp ~4 mil, automação whatsapp ~3,5 mil; agendamento automático caiu por ter 40/mês) e remoção do componente morto Agents (último 14 agentes do repositório). Pendências que seguem com o dono: Search Console + Perfil da Empresa + Bing (docs/seo-e-marca.md), autorizações por escrito dos 4 clientes, revisão jurídica formal da política. Próxima fase sugerida (30 dias do diagnóstico): páginas dedicadas por termo (chatbot whatsapp, crm whatsapp, automação whatsapp) e filtro de porte no formulário.
- Branches relacionados: `reescrita-briefing` (institucional + /vagas de 23/09, não mergeado — textos reaproveitáveis), `backup/cases-faq-og`.

## Assunto em andamento: SEO fase 2 — conteúdos para ser citado pelas IAs (15/12/2026)

- Pedido do dono: publicar páginas que respondem às perguntas que empresários fazem às IAs (ChatGPT, Claude, Gemini, Perplexity). Base: medição F0 de 15/12 (Claude com busca: Arkai citada em 0 de 21 perguntas; homônimos arkai.app e ARKai satélite aparecem no lugar).
- Branch `conteudo-fase2` (não mergeado). Fonte do conteúdo: `content/conhecimento/*.md` (YAML + Markdown); `scripts/build-knowledge.mjs` gera `src/content/knowledge.generated.ts` e a seção "Conteúdos" de `public/llms.txt` (roda no `npm run build`). Campos internos (status, fonte, pendente) não vão ao site.
- Novas rotas (só PT, pré-renderizadas, JSON-LD Article + BreadcrumbList): `/conhecimento` (índice), 10 × `/conhecimento/<slug>`, `/segmentos/manutencao-predial`, `/segmentos/energia-solar`. Rewrites na `vercel.json`, URLs no `sitemap.xml`, link "Conteúdos" no rodapé.
- Home: lista visível com os 4 clientes (nome · segmento · o que o agente faz) abaixo do carrossel — antes só a Futuro Solar tinha texto no HTML. Tabela CLT × Arkai: treinamento "7 dias" → "14 dias" (bate com o cronograma dias 8–21), nos 3 idiomas.
- robots.txt lista explicitamente robôs de busca/IA (GPTBot segue liberado só pelo `*`; decisão do dono).
- Decisões do dono 15/12: sem cidade-alvo; plano com acompanhamento remoto R$ 2.500 + R$ 2.500/mês; presencial em qualquer lugar (Brasil e exterior) com valor definido no diagnóstico; os 4 clientes autorizaram citar o nome.
- Verificado localmente: `npm run lint` e `npm run build` (20 rotas pré-renderizadas). Pendente: conferir preview da Vercel no navegador e OK do dono para merge na `main`.
- Em aberto (não afirmado nas páginas): se o diagnóstico é gratuito, se o formulário tem 4 perguntas, se o WhatsApp é API oficial.

## Assunto em andamento: Google Tag Manager e Google Ads

- Pedido em 05/10/2026: preparar o rastreamento de contatos via formulário e WhatsApp antes de iniciar tráfego no Google Ads.
- Conta e contêiner GTM criados e verificados no navegador: `Arkai Solutions - GTM` / `Arkai Solutions - Web`, ID público `GTM-5SNX33LF`. Os termos foram aceitos após autorização explícita do usuário.
- Estado inicial deste checkout: clone limpo de `main`, com consentimento, Meta Pixel e eventos locais já implementados. Google Ads e GA4 ainda não configurados/validados neste trabalho.
- Integração concluída no código: GTM condicionado ao aceite; eventos de medição bloqueados antes do aceite/recusa; `whatsapp_click` sem número/mensagem e com `after_form`; envio do formulário aguarda callback/timeout do GTM antes da navegação. Preservado o Meta Pixel.
- Verificações locais aprovadas: `npm run build`, `npm run lint`, `node scripts/test-google-tracking.cjs` (ausência/recusa de consentimento, carga única, clique pós-formulário, callback e fallback). Não enviado lead de teste à produção.
- Publicação: push de `d511b81` em `main` confirmado. Foram incorporadas as atualizações concorrentes do outro chat, preservando o Meta Pixel `1573100370780259`. O push aciona Vercel; a inspeção imediatamente após o push ainda não confirmou o novo bundle no site. Deploy e recebimento de conversões seguem pendentes.
- Atualização em 05/10/2026: deploy do GTM confirmado no navegador público. GA4 criado após aceite explícito dos termos: conta `410806797`, propriedade `557501577` (Arkai Solutions - Web), fluxo `16049074361`, ID `G-XYYQ783TDS`, fuso São Paulo e BRL. Medição otimizada desativada para evitar envio automático de URLs WhatsApp com mensagens e duplicação de formulários.
- GTM versão 2 publicada e confirmada ativa: tag Google GA4 base em Initialization - All Pages; `generate_lead` no evento local `lead_submitted`; `whatsapp_click` quando `after_form=false`; `whatsapp_after_form` quando `after_form=true`. Variável DLV `after_form` e acionadores criados. Formulário e WhatsApp direto marcados como eventos principais no GA4, sem valor monetário padrão; WhatsApp contado uma vez por sessão.
- GA4 vinculado à conta Ads `647-148-7586`, codificação automática ativada, publicidade personalizada e acesso de edição via Ads desativados. Criadas ações GA4 importadas: `generate_lead` (categoria envio de formulário, ID Ads `7823387018`) e `whatsapp_click` (Contato, ID `7823387021`). Ambas secundárias. Ajustadas para apenas uma conversão por interação e sem valor monetário fictício; persistência do WhatsApp verificada após recarregar. Os nomes apresentados continuam sendo os nomes GA4 originais.
- Teste público: após alterar a preferência pela página de privacidade e aceitar medição, DOM carregou `gtm.js?id=GTM-5SNX33LF` e `gtag/js?id=G-XYYQ783TDS`. Relatório GA4 em tempo real confirmou 1 usuário ativo, `page_view` e 1 `whatsapp_click`. Não enviada mensagem no WhatsApp nem lead fictício ao webhook. Tag Assistant não conectou; recebimento foi confirmado diretamente no GA4.
- Pendências concretas: Google Ads redireciona inclusive o link de edição da conversão ao cadastro inicial/criação da primeira campanha. Portanto ainda não foi possível tornar formulário uma ação primária para lances. Concluir cadastro sem ativar campanha/gastos inadvertidamente; depois ajustar metas de lances e validar um envio combinado do formulário. Medir reunião realizada exige integração CRM/agenda, não somente clique. Página de privacidade pública ainda contém campos de rascunho; Consent Mode explícito e gbraid/wbraid também seguem para revisão futura.

- Repositório: `Arkaisolutions/Arkai_Site`, branch `main`. O push em `main` aciona o deploy automático na Vercel. Site público: `https://www.arkaisolutions.com.br/`; o domínio sem `www` também serviu o mesmo bundle na última verificação.
- Aplicação Vite/React/TypeScript. `npm run build` valida TypeScript e gera a versão de produção. O `README.md` descreve a base, mas contém informações antigas sobre conteúdo e implantação; trate o código como fonte primária.
- O usuário quer manter este handoff atualizado **ao iniciar e concluir cada novo assunto**, para que outro agente continue de onde o trabalho parou. As instruções persistentes estão em `AGENTS.md` e `.cursor/rules/continuidade.mdc`.

## Último assunto concluído: Meta Pixel e consentimento

- ID público configurado em `src/config.ts`: `1448481406600125`.
- Commits de implantação: `bdfab18` (ID) e `45f5db1` (inicialização antecipada para quem já aceitou). Foi verificado que o bundle público continha o ID e que, após recarregar a página com consentimento aceito, o navegador carregava `fbevents.js` e o script de configuração desse ID. O usuário depois confirmou que o Pixel apareceu como ativo na sua extensão.
- O Pixel **não** é carregado antes da escolha nem após `Recusar`. `src/lib/consent.ts` guarda a opção no navegador; `src/main.tsx` inicializa cedo quando já existe aceite e `src/components/CookieConsent.tsx` inicia após novo aceite. `src/lib/metaPixel.ts` envia `PageView` ao iniciar e mapeia `offer_view` para `ViewContent` e `lead_submitted` para `Lead`.
- O usuário perguntou se o Gerenciador de Eventos poderia fazer o Pixel rastrear só pela entrada, mesmo após recusa. Foi explicado que não: o bloqueio decorre da escolha implementada no site, não de uma opção faltante na Meta. **Não foi alterado o comportamento de recusa.** Não tornar o botão `Recusar` fictício nem usar a API de Conversões como contorno dessa escolha. Para medir visitas não consentidas, discutir separadamente estatísticas agregadas sem identificação ou envio à Meta, com revisão de privacidade.
- Ainda não houve verificação de recebimento de `PageView`/`Lead` dentro do Gerenciador de Eventos da conta Meta. A presença do script e da extensão não comprova, sozinha, cada conversão recebida. Não enviar lead fictício ao fluxo de produção sem combinar o teste com o usuário.

## Outros contextos úteis

- O formulário de diagnóstico usa o webhook configurado em `src/config.ts`; sua ligação ao n8n foi publicada no commit `262c3e0`. O usuário relatou que um teste anterior apareceu na planilha. Consulte `docs/lead-webhook.md` e verifique o estado atual antes de mexer no fluxo.
- Na última inspeção local havia edições **não publicadas** em `src/locales/en.json`, `src/locales/es.json`, `src/locales/pt.json` e `src/pages/DiagnosticoPage.tsx`, além de arquivos novos sob `n8n/`. Elas não fazem parte deste handoff e devem ser preservadas; confira `git status` novamente, pois podem mudar.
- A página `src/pages/LegalPage.tsx` ainda se identifica como rascunho jurídico. Não apresentar seu texto como revisão jurídica final.

## Como continuar

1. Ler este arquivo e os arquivos diretamente relacionados ao pedido; confirmar branch, status e último commit.
2. Ao iniciar outro assunto, substituir/atualizar esta seção de assunto em andamento com objetivo, estado inicial e decisões relevantes. Registrar somente contexto necessário para continuidade.
3. Ao concluir, registrar o que mudou, como foi verificado, o que não foi verificado e pendências. Atualizar a data e publicar o Markdown no GitHub conforme `AGENTS.md`.
4. Se houver divergência entre este resumo, código e produção, investigar e corrigir o resumo. Não assumir que uma alteração local ou um push equivale a deploy confirmado.

## Atualização deste documento

- Pedido: deixar no GitHub o contexto recente e uma regra para próximos agentes atualizarem este arquivo ao iniciar e concluir um assunto.
- Entrega: este resumo, `AGENTS.md`, `.cursor/rules/continuidade.mdc` e correção de `docs/tracking.md`. São apenas documentos e regras; não há alteração no funcionamento do site nesta entrega.
- Validação: revisar o diff desses quatro arquivos, executar `git diff --check`, confirmar que nenhum trabalho local não relacionado entrou no commit e verificar o push em `main`. O identificador do commit desta entrega está no histórico Git do arquivo.
- Pendência anterior: testar o recebimento efetivo dos eventos na conta Meta, se o usuário solicitar.

## Assunto em andamento: acesso ao Chatwoot

- Em 05/10/2026, o usuário mostrou uma tela com `Finish Setup`, nome, empresa, e-mail e senha, além de erro de validação de senha/confirmação. A tela corresponde ao **onboarding inicial do Chatwoot**, não ao login nem a uma página deste repositório Arkai.
- Pedido: simplificar o acesso para e-mail e senha, com opção de entrar pelo Google. A busca no projeto Arkai não encontrou implementação de autenticação ou dessa tela; nenhuma mudança no site foi feita. O Chatwoot já dispõe de login por e-mail/senha e opção Google OAuth quando configurada na instância.
- Bloqueio: falta o URL exato da tela e a identificação da instalação/hospedagem ou do repositório Chatwoot controlado pelo usuário. Sem isso, não alterar o código do site Arkai nem prometer que uma mudança nele consertará o Chatwoot. Não pedir nem publicar senhas, client secrets ou outros tokens.
- Próximo passo: confirmar com o usuário a URL e onde o Chatwoot está hospedado/gerenciado; depois diagnosticar a falha de senha, completar o primeiro administrador sem contornar a validação e configurar o Google OAuth na instalação apropriada, se houver acesso e autorização.


### Ajuste após atualização paralela

- Bundle público apresentou nova proteção de consentimento em trackEvent e alterações relacionadas a GTM. Preservadas. Como eventos pré-aceite não ficam mais no dataLayer, ajuste de ViewContent foi refinado em `379bee1ea7a56b66e355785b753723152a15c522`: visualização atual das rotas de oferta após aceite, sem depender de histórico. Teste isolado confirmou dataLayer vazio e ausência de duplicação; recusa e escolha indefinida continuam bloqueadas.
- Usuário informou que abrirá n8n no navegador para configurar CAPI. Token e fluxo ainda não inspecionados/configurados. Deploy do último ajuste precisa ser confirmado.
