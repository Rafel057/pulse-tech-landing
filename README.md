# Pulse — Monitoramento de servidores e rotinas de TI sem ruído

Landing page estática construída com HTML, CSS e JavaScript puros para o **Pulse**, um produto fictício de monitoramento de servidores, endpoints HTTP/TCP e rotinas agendadas voltado para equipes pequenas e médias de TI.

Demonstração publicada: [https://rafel057.github.io/pulse-tech-landing/](https://rafel057.github.io/pulse-tech-landing/)

## Direção visual e arquitetura

O layout segue uma abordagem editorial clara inspirada em sistemas tipográficos suíços:

- **Paleta contida:** fundo off-white (`#FAF9F6`), superfícies em branco (`#FFFFFF`), tipografia em carvão (`#111111`), textos secundários em cinza pedra (`#57534E`), divisórias finas de `1px` (`#E7E5E4`), um único acento em verde-floresta (`#14532D`) e uma faixa de contraste em carvão escuro (`#141413`).
- **Tipografia:** `Plus Jakarta Sans` para títulos e leitura principal, combinada com `IBM Plex Mono` para índices de seção (`01` a `04`), medições de latência, uptime e valores numéricos tabulares.
- **Zero dependências e zero imagens externas:** toda a interface usa apenas HTML semântico, CSS nativo, SVG inline e JavaScript vanilla.

## Seções e funcionalidades

- **Cabeçalho responsivo:** navegação fixa simples com menu móvel acessível (`aria-expanded`, fechamento via `Escape` e clique nos links).
- **Hero com tabela de status:** apresentação direta acompanhada de uma prévia estática de serviços (`api-principal`, `banco-producao`, `fila-pagamentos`, `backup-diario`), histórico de 30 dias e alternador de região (`São Paulo`, `Virgínia`, `Frankfurt`).
- **Recursos (01):** grade editorial 2x3 numerada com bordas de `1px` e ícones lineares discretos.
- **Operação (02):** faixa em contraste escuro explicando o fluxo de implantação, configuração e especificações operacionais.
- **Planos (03):** tabela comparativa em três colunas (`Essencial`, `Equipe`, `Corporativo`) com alternador de cobrança Mensal / Anual (desconto de 20%).
- **Perguntas frequentes (04):** acordeão técnico separado por linhas finas com suporte completo a atributos ARIA.
- **Modal de demonstração:** formulário acessível (`role="dialog"`, `aria-modal="true"`, controle de foco via teclado), pré-seleção do plano escolhido, validação inline e tela de confirmação com número de protocolo.

## Estrutura de arquivos

```text
pulse-tech-landing/
├── index.html      # Estrutura semântica e marcação acessível
├── styles.css      # Sistema visual, grade editorial e responsividade
├── script.js       # Seletor de região, alternador de planos, FAQ, menu móvel e modal
├── .gitignore      # Arquivos ignorados pelo Git
└── README.md       # Documentação do repositório
```

## Como executar localmente

Não há etapa de build ou instalação de pacotes. Basta clonar o repositório e servir a pasta localmente:

```bash
git clone https://github.com/rafel057/pulse-tech-landing.git
cd pulse-tech-landing
```

Com Python 3:

```bash
python -m http.server 8080
```

Ou com Node.js:

```bash
npx serve .
```

Abra `http://localhost:8080` no navegador.

## Licença

Projeto desenvolvido para fins de portfólio e demonstração de front-end sem frameworks.
