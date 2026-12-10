# ⚡ PulseTech — Plataforma Inteligente de Monitoramento e Automação de TI

[![HTML5](https://img.shields.io/badge/HTML5-Sem%C3%A2ntico-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Design%20System-1572B6?style=for-the-badge&logo=css&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![Acessibilidade](https://img.shields.io/badge/A11y-ARIA%20%26%20Teclado-10B981?style=for-the-badge)](https://www.w3.org/WAI/)
[![Demo Online](https://img.shields.io/badge/Demo-Ao%20Vivo-6366F1?style=for-the-badge&logo=githubpages&logoColor=white)](https://rafel057.github.io/pulse-tech-landing/)

Landing Page SaaS de alta conversão desenvolvida para a **PulseTech**, uma plataforma fictícia de observabilidade em tempo real, detecção preditiva com Inteligência Artificial e automação autônoma (*Auto-Heal*) de infraestrutura de TI.

🔗 **Acesse a demonstração ao vivo:** [https://rafel057.github.io/pulse-tech-landing/](https://rafel057.github.io/pulse-tech-landing/)

---

## ✨ Destaques de Design & Engenharia

- **Estética Dark Editorial Premium:** Fundo em carvão profundo (`#05070B`) com grade arquitetônica sutil, brilhos atmosféricos animados em esmeralda (`#10B981`) e índigo elétrico (`#6366F1`) e superfícies *glassmorphic*.
- **Tipografia de Alta Legibilidade:** Combinação intencional de **Space Grotesk** (títulos de impacto), **Plus Jakarta Sans** (interface e narrativa) e **JetBrains Mono** (telemetria, badges e trechos de API).
- **Dashboard de Telemetria Vivo (Zero Imagens Externas):** Prévia interativa construída 100% em HTML/CSS/SVG com atualização em tempo real de latência P95, requisições/segundo, gráfico vetorial dinâmico, alternador de regiões (*BR-São Paulo*, *US-East*, *EU-West*) e feed de eventos de automação.
- **Microinterações Refinadas:** Efeito *spotlight* que acompanha o cursor nos cards do Bento Grid, animações de entrada com `IntersectionObserver` e respeito à preferência `prefers-reduced-motion`.
- **100% Responsivo & Acessível:** Layout fluido para mobile, tablet e desktop, navegação por teclado, atributo `aria-expanded` no FAQ, `aria-modal` no diálogo e contraste validado.

---

## 🧩 Visão Geral das Seções

1. **Navbar Sticky com Vidro Fosco:** Navegação fixa com rolagem suave, destaque ao rolar e menu *drawer* responsivo para dispositivos móveis.
2. **Hero + Painel de Telemetria ao Vivo:** Proposta de valor direta, CTAs de conversão e dashboard interativo que simula monitoramento multi-região ao vivo.
3. **Faixa de Prova Social:** Logotipos vetoriais de empresas de engenharia que operam com a plataforma.
4. **Bento Grid de Recursos (6 Cards):**
   - Monitoramento 24/7 Multi-Região
   - Alertas com IA Preditiva
   - Automação de Rotinas (*Auto-Heal*)
   - Dashboards BI & SLA em Tempo Real
   - Segurança Zero-Trust (SOC2 & LGPD)
   - API Aberta & SDKs
5. **Métricas Animadas & Depoimentos:** Contadores numéricos animados ao entrar em tela (`IntersectionObserver`) seguidos por relatos de líderes de engenharia e SRE.
6. **Planos Interativos (Mensal / Anual):** Alternador animado que recalcula automaticamente o desconto de **20%** nos planos **Starter**, **Pro (Destaque)** e **Enterprise**.
7. **FAQ Acordeão:** 5 perguntas reais de times técnicos com transições suaves de altura e semântica ARIA completa.
8. **Modal de Solicitação de Demonstração:** Formulário com pré-seleção do plano clicado, validação em tempo real de campos e tela de confirmação imediata com número de protocolo.

---

## 📁 Estrutura do Projeto

```text
pulse-tech-landing/
├── index.html      # Estrutura semântica HTML5, SVGs inline e acessibilidade ARIA
├── styles.css      # Design system, Bento Grid, animações e responsividade
├── script.js       # Telemetria ao vivo, contadores, toggle de planos, FAQ e modal
├── .gitignore      # Padrões ignorados no versionamento Git
└── README.md       # Documentação do projeto
```

---

## 🚀 Como Executar Localmente

O projeto utiliza apenas **HTML, CSS e JavaScript puros** — não requer etapa de build nem instalação de dependências.

### Opção 1 — Abrir diretamente
Clone o repositório e abra o arquivo `index.html` no seu navegador favorito:

```bash
git clone https://github.com/rafel057/pulse-tech-landing.git
cd pulse-tech-landing
```

### Opção 2 — Servidor local (recomendado)
Execute um servidor estático com Python ou Node.js:

```bash
# Com Python 3
python -m http.server 8080

# Ou com Node.js (npx)
npx serve .
```

Em seguida, acesse `http://localhost:8080` no navegador.

---

## 📄 Licença

Projeto desenvolvido para fins de portfólio e demonstração de design e engenharia front-end.
