export type HarnessCategory = 'terminal-cli' | 'ide-native' | 'multi-agent-cloud';
export type ModelTier = 'budget' | 'balanced' | 'frontier';

export interface HarnessPillars {
  contextManagement: number; // 1–5 verified architecture tier (weight 30%)
  sandboxSafety: number;     // 1–5 verified architecture tier (weight 25%)
  modelPortability: number;  // 1–5 verified architecture tier (weight 25%)
  costPredictability: number; // 1–5 verified architecture tier (weight 20%)
}

export interface HarnessFaq {
  q: string;
  a: string;
}

export interface AgentHarness {
  slug: string;
  name: string;
  shortName: string;
  maker: string;
  category: HarnessCategory;
  categoryLabel: string;
  openSource: boolean;
  license: string;
  modelLock: string;
  modelPortabilityLabel: 'High (BYOK)' | 'Medium (Multi-Model)' | 'Locked (Single Vendor)';
  sandboxType: string;
  pricingModel: string;
  baseMonthlyUsd: number;
  apiMultiplier: number; // Relative token burn multiplier for multi-turn agentic loops
  byokSupported: boolean;
  pillars: HarnessPillars;
  // Architectural indices (0–100) used by the interactive Priority Sliders
  autonomyIndex: number;
  speedIndex: number;
  costControlIndex: number;
  summary: string;
  uniqueIntro: string;
  architectureNotes: string[];
  strengths: string[];
  tradeoffs: string[];
  bestFor: string;
  skipWhen: string;
  recommendedPartnerSlug: 'anthropic-claude' | 'openrouter-api' | 'e2b-sandboxes' | 'daytona-dev' | 'modal-compute';
  peerLinks: string[];
  faqs: HarnessFaq[];
  seoTitle: string; // Strictly <= 58 chars
}

export const HARNESSES: AgentHarness[] = [
  {
    slug: 'claude-code',
    name: 'Claude Code',
    shortName: 'Claude Code',
    maker: 'Anthropic',
    category: 'terminal-cli',
    categoryLabel: 'Terminal CLI',
    openSource: false,
    license: 'Proprietary CLI',
    modelLock: 'Anthropic Claude (API, Bedrock, Vertex, Pro/Max)',
    modelPortabilityLabel: 'Locked (Single Vendor)',
    sandboxType: 'Local permission prompts + optional Docker / DevContainer',
    pricingModel: 'Anthropic API pay-as-you-go or Claude Pro ($20) / Max ($100–$200/mo)',
    baseMonthlyUsd: 20,
    apiMultiplier: 1.35,
    byokSupported: true,
    pillars: {
      contextManagement: 5,
      sandboxSafety: 4,
      modelPortability: 2,
      costPredictability: 3,
    },
    autonomyIndex: 92,
    speedIndex: 84,
    costControlIndex: 72,
    summary: 'Agentic terminal harness with aggressive prompt caching, subagent spawning, and direct git/shell tool execution.',
    uniqueIntro: 'Claude Code treats the POSIX shell as its primary environment rather than wrapping edits inside an editor sidebar. Its harness pairs ripgrep-based lazy repository search with automatic conversation compaction and Anthropic prompt caching, allowing multi-file refactors without manually pinning files.',
    architectureNotes: [
      'Uses on-demand file reads, globbing, and ripgrep searches instead of maintaining a remote vector index of your repository.',
      'Supports project-scoped CLAUDE.md instruction files, custom slash commands, MCP tool servers, and headless CI runs via -p mode.',
      'Executes shell commands behind an explicit allowlist/denylist permission layer; teams needing hard isolation run it inside Docker or DevContainers.',
    ],
    strengths: [
      'High multi-file edit accuracy on complex TypeScript, Python, and Go repositories with minimal manual context curation.',
      'Native subagent delegation keeps the main context window clean during deep repository research.',
      'Prompt caching significantly cuts repeat input token billing during long debugging sessions.',
    ],
    tradeoffs: [
      'Hard vendor lock-in to Claude models; you cannot route trivial tasks to DeepSeek or Gemini inside the native harness.',
      'Heavy autonomous loops on API billing can burn $15–$40 in a single afternoon if unmonitored without /compact.',
      'No built-in inline visual diff gutter inside an IDE unless paired with the companion extension.',
    ],
    bestFor: 'Senior engineers living in tmux, Neovim, or CI pipelines who want deep autonomous repo refactors.',
    skipWhen: 'You require open-source licensing, strict multi-model routing (OpenAI/Gemini/local weights), or a $0 fixed-budget editor.',
    recommendedPartnerSlug: 'anthropic-claude',
    peerLinks: ['openai-codex-cli', 'aider', 'sourcegraph-amp'],
    faqs: [
      {
        q: 'Does Claude Code require an Anthropic API key or can it run on a flat subscription?',
        a: 'It supports both. Solo developers can authenticate with Claude Pro ($20/mo) or Max ($100–$200/mo) subject to rolling 5-hour rate limits, while teams use direct Anthropic API, AWS Bedrock, or Google Vertex billing.',
      },
      {
        q: 'How does Claude Code isolate shell commands?',
        a: 'By default it runs on your local host with interactive approval prompts and configurable allowlists. For untrusted repositories or autonomous runs, wrap it in a Docker container or E2B/Daytona sandbox.',
      },
    ],
    seoTitle: 'Claude Code Architecture & Cost | AgentHarnessRank',
  },
  {
    slug: 'openai-codex-cli',
    name: 'OpenAI Codex CLI',
    shortName: 'Codex CLI',
    maker: 'OpenAI',
    category: 'terminal-cli',
    categoryLabel: 'Terminal CLI',
    openSource: true,
    license: 'Apache-2.0',
    modelLock: 'OpenAI API + OpenAI-compatible endpoints',
    modelPortabilityLabel: 'Medium (Multi-Model)',
    sandboxType: 'OS-native sandbox (macOS Seatbelt / Linux Landlock & seccomp)',
    pricingModel: 'Open-source CLI + OpenAI API usage or ChatGPT Plus/Pro auth',
    baseMonthlyUsd: 20,
    apiMultiplier: 1.25,
    byokSupported: true,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 5,
      modelPortability: 3,
      costPredictability: 4,
    },
    autonomyIndex: 88,
    speedIndex: 86,
    costControlIndex: 79,
    summary: 'Apache-2.0 terminal coding harness featuring OS-level Seatbelt/Landlock sandboxing and strict approval tiers.',
    uniqueIntro: 'OpenAI Codex CLI differentiates itself at the security boundary. Rather than relying solely on interactive confirmation prompts, the harness enforces kernel-level write and network restrictions via macOS Seatbelt and Linux Landlock before a single shell command executes.',
    architectureNotes: [
      'Three explicit execution modes (Suggest, Auto Edit, Full Auto) govern whether file writes and network-disabled shell commands run automatically.',
      'Rewritten in Rust for low startup latency and single-binary distribution without heavy Node.js or Python runtime dependencies.',
      'Reads AGENTS.md hierarchies across repository directories to enforce repo-specific build and test rules.',
    ],
    strengths: [
      'Best-in-class default local OS sandboxing prevents accidental writes outside the active workspace or silent data exfiltration.',
      'Open-source Apache-2.0 codebase allows enterprise security teams to audit every tool call and prompt template.',
      'Supports custom OpenAI-compatible base URLs, enabling local vLLM or OpenRouter routing with extra configuration.',
    ],
    tradeoffs: [
      'Best tool-calling reliability still depends on OpenAI reasoning models; third-party providers can hit occasional patch-format errors.',
      'Ecosystem of community hooks and multi-agent sub-orchestration is younger than Claude Code or Roo Code.',
      'Heavy reasoning models (o3/codex) add noticeable latency on small one-line fixes.',
    ],
    bestFor: 'Security-conscious terminal developers who want OS-enforced local sandboxing in an auditable open-source binary.',
    skipWhen: 'You prefer visual inline diffs inside VS Code or rely heavily on Anthropic Claude models as your primary driver.',
    recommendedPartnerSlug: 'openrouter-api',
    peerLinks: ['claude-code', 'aider', 'goose'],
    faqs: [
      {
        q: 'How does Codex CLI sandboxing differ from Docker containers?',
        a: 'Codex CLI uses native macOS Seatbelt profiles and Linux Landlock/seccomp rules to restrict filesystem writes and disable network access at the OS level, giving near-zero startup overhead without maintaining Docker images.',
      },
      {
        q: 'Can Codex CLI run non-OpenAI models?',
        a: 'Yes. Because it supports custom OpenAI-compatible endpoints via configuration, you can point it at OpenRouter or local inference servers, though apply-patch formatting works most reliably on OpenAI models.',
      },
    ],
    seoTitle: 'OpenAI Codex CLI Sandbox Review | AgentHarnessRank',
  },
  {
    slug: 'cursor-agent',
    name: 'Cursor Agent',
    shortName: 'Cursor Agent',
    maker: 'Anysphere',
    category: 'ide-native',
    categoryLabel: 'IDE Native',
    openSource: false,
    license: 'Proprietary IDE Fork',
    modelLock: 'Multi-Model (Claude, OpenAI, Gemini, Composer)',
    modelPortabilityLabel: 'Medium (Multi-Model)',
    sandboxType: 'Local VS Code host + optional Background Cloud Agent VMs',
    pricingModel: 'Subscription ($20 Pro / $60–$200 Ultra) + usage overages',
    baseMonthlyUsd: 20,
    apiMultiplier: 1.15,
    byokSupported: true,
    pillars: {
      contextManagement: 5,
      sandboxSafety: 3,
      modelPortability: 4,
      costPredictability: 4,
    },
    autonomyIndex: 86,
    speedIndex: 95,
    costControlIndex: 76,
    summary: 'VS Code fork combining sub-second Tab autocomplete, semantic repo indexing, and parallel Background Cloud Agents.',
    uniqueIntro: 'Cursor Agent wins on interactive developer velocity. By owning the entire VS Code fork rather than living inside extension API constraints, Cursor merges speculative Tab edits, custom fast-apply diff models, semantic Merkle-tree indexing, and background cloud VMs into one surface.',
    architectureNotes: [
      'Maintains an incremental Merkle-tree semantic index of the repository so agent prompts retrieve relevant symbols in milliseconds.',
      'Uses dedicated fast-apply models to merge large file diffs cleanly without forcing frontier models to rewrite untouched lines.',
      'Background Agents spin up isolated remote VMs connected to GitHub branches for asynchronous PR generation.',
    ],
    strengths: [
      'Fastest human-in-the-loop edit cycle across all 14 harnesses thanks to custom Tab and fast-apply models.',
      'Effortless model switching per turn across Claude Sonnet/Opus, OpenAI, and Gemini without managing separate API keys.',
      'Rich inline diff review, checkpoint rollbacks, and terminal error auto-fix inside a familiar VS Code layout.',
    ],
    tradeoffs: [
      'Requires migrating off upstream VS Code into a proprietary fork, which occasionally lags upstream extension compatibility.',
      'Usage-based credit pools on frontier models (Max mode) can escalate quickly beyond the $20 Pro tier.',
      'Local agent mode runs directly on your machine without kernel-level Seatbelt/Landlock isolation by default.',
    ],
    bestFor: 'Product engineers who want maximum interactive coding speed with inline visual diffs and multi-model choice.',
    skipWhen: 'Your organization bans proprietary IDE forks, requires JetBrains/Neovim, or demands pure BYOK open-source tooling.',
    recommendedPartnerSlug: 'anthropic-claude',
    peerLinks: ['windsurf-cascade', 'cline', 'augment-code'],
    faqs: [
      {
        q: 'Is Cursor Agent worth it if I already use Claude Code in the terminal?',
        a: 'Many engineers pair both: Cursor for rapid inline UI/component edits and Tab autocomplete, and Claude Code for long autonomous backend refactors or CI tasks.',
      },
      {
        q: 'Can you use your own API keys in Cursor Agent?',
        a: 'Cursor allows BYOK for standard chat, but its custom Tab autocomplete, semantic indexing, and Background Cloud Agents require an active Cursor subscription.',
      },
    ],
    seoTitle: 'Cursor Agent Review & Cost Breakdown | AgentHarnessRank',
  },
  {
    slug: 'openhands',
    name: 'OpenHands',
    shortName: 'OpenHands',
    maker: 'All Hands AI / OSS',
    category: 'multi-agent-cloud',
    categoryLabel: 'Multi-Agent / Cloud',
    openSource: true,
    license: 'MIT',
    modelLock: 'Multi-Model BYOK (LiteLLM: Claude, OpenAI, Gemini, DeepSeek, Local)',
    modelPortabilityLabel: 'High (BYOK)',
    sandboxType: 'Docker containers, E2B microVMs, Daytona, or Modal remote runtimes',
    pricingModel: 'Free MIT self-hosted + API costs, or OpenHands Cloud credits',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.75,
    byokSupported: true,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 5,
      modelPortability: 5,
      costPredictability: 3,
    },
    autonomyIndex: 94,
    speedIndex: 70,
    costControlIndex: 74,
    summary: 'MIT-licensed autonomous software engineering platform built around isolated container runtimes and full browser/shell control.',
    uniqueIntro: 'OpenHands (formerly OpenDevin) is the flagship open-source harness for fully autonomous, sandboxed engineering tasks. Every session boots inside an isolated runtime container with a real bash shell, headless browser, and file editor so agents can install dependencies, run tests, and verify rendered web UIs safely.',
    architectureNotes: [
      'Event-stream architecture logs every observation, shell output, browser screenshot, and file patch into a replayable state graph.',
      'Pluggable runtime abstraction supports local Docker, E2B Firecracker microVMs, Daytona workspaces, and Modal serverless containers.',
      'Ships with a web workspace, CLI runner, and GitHub issue resolver that opens pull requests automatically.',
    ],
    strengths: [
      'True container isolation makes unattended multi-hour runs and untrusted PR triage safe out of the box.',
      'MIT license and LiteLLM integration let teams swap models freely or run self-hosted open weights.',
      'Includes built-in headless browser verification for frontend and full-stack tasks.',
    ],
    tradeoffs: [
      'Higher token burn per task (often 1.5x–2x a lean CLI) due to verbose environment observations and multi-step planning loops.',
      'Container startup and image caching add setup friction compared to installing a single local CLI binary.',
      'Overkill for quick 30-second inline edits where an IDE agent responds immediately.',
    ],
    bestFor: 'Teams building autonomous issue-to-PR pipelines, security-isolated batch refactors, or self-hosted Devin alternatives.',
    skipWhen: 'You want sub-second inline code edits on your laptop without running Docker or remote sandbox infrastructure.',
    recommendedPartnerSlug: 'e2b-sandboxes',
    peerLinks: ['swe-agent', 'devin', 'claude-code'],
    faqs: [
      {
        q: 'How does OpenHands compare to Devin?',
        a: 'Both provide a sandboxed shell, editor, and browser for autonomous issue resolution. OpenHands is MIT open-source with full BYOK and self-hosting control, while Devin is a managed proprietary SaaS billed in Agent Compute Units.',
      },
      {
        q: 'What is the cheapest way to run OpenHands at scale?',
        a: 'Self-host the orchestrator, pair it with E2B or Modal per-second sandboxes, and route planning turns to frontier models while delegating simple test fixes to budget models via OpenRouter.',
      },
    ],
    seoTitle: 'OpenHands Sandbox & Cost Review | AgentHarnessRank',
  },
  {
    slug: 'aider',
    name: 'Aider',
    shortName: 'Aider',
    maker: 'Paul Gauthier / OSS',
    category: 'terminal-cli',
    categoryLabel: 'Terminal CLI',
    openSource: true,
    license: 'Apache-2.0',
    modelLock: 'Multi-Model BYOK (Claude, OpenAI, DeepSeek, Gemini, Ollama)',
    modelPortabilityLabel: 'High (BYOK)',
    sandboxType: 'Local git workspace (auto-commit per edit, manual shell approval)',
    pricingModel: '100% Free OSS + direct LLM API costs',
    baseMonthlyUsd: 0,
    apiMultiplier: 0.9,
    byokSupported: true,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 3,
      modelPortability: 5,
      costPredictability: 5,
    },
    autonomyIndex: 74,
    speedIndex: 88,
    costControlIndex: 96,
    summary: 'Git-native terminal pair programmer with tree-sitter repo maps, Architect/Editor split mode, and the lowest token overhead.',
    uniqueIntro: 'Aider remains the gold standard for disciplined, token-efficient git workflows. Instead of letting an autonomous loop burn 40 turns exploring your disk, Aider builds a compact tree-sitter symbol map of your repository, edits only explicit files, runs your linter/tests, and creates clean atomic git commits.',
    architectureNotes: [
      'Constructs a tree-sitter AST repository map ranked by graph centrality so the LLM sees class/function signatures without reading entire files.',
      'Architect/Editor mode pairs a strong reasoning model (e.g., o3 or DeepSeek R1) for planning with a fast, cheap model for diff generation.',
      'Automatically creates a git commit for every applied edit, making /undo instant and zero-risk.',
    ],
    strengths: [
      'Lowest API token overhead in our 14-harness index — ideal for cost-conscious developers using OpenRouter or DeepSeek.',
      'Cleanest git hygiene: every change is an atomic, reviewable commit with descriptive messages.',
      'Zero vendor lock-in; works equally well with Anthropic, OpenAI, Gemini, DeepSeek, and local Ollama models.',
    ],
    tradeoffs: [
      'Less autonomous than Claude Code or OpenHands: you explicitly /add files or rely on repo-map discovery rather than multi-agent loops.',
      'No built-in OS or container sandbox; relies on git commits and manual confirmation for shell commands.',
      'Requires Python environment setup (pipx/uv) and comfort with terminal-only diff reviews.',
    ],
    bestFor: 'Budget-minded engineers and open-source maintainers who want maximum model choice, atomic git commits, and predictable API bills.',
    skipWhen: 'You want hands-off multi-hour autonomous exploration across hundreds of unfamiliar files.',
    recommendedPartnerSlug: 'openrouter-api',
    peerLinks: ['claude-code', 'openai-codex-cli', 'cline'],
    faqs: [
      {
        q: 'Why is Aider cheaper to run than autonomous agent harnesses?',
        a: 'Aider avoids repetitive tool-call loops that re-send massive terminal logs on every turn. Its tree-sitter repo map and Architect/Editor split keep context windows lean and predictable.',
      },
      {
        q: 'Can Aider run completely offline with local models?',
        a: 'Yes. Aider connects directly to Ollama, LM Studio, or any OpenAI-compatible local server, though diff-edit accuracy requires strong 32B+ coding weights.',
      },
    ],
    seoTitle: 'Aider Cost & Git Mode Review | AgentHarnessRank',
  },
  {
    slug: 'windsurf-cascade',
    name: 'Windsurf Cascade',
    shortName: 'Windsurf Cascade',
    maker: 'Codeium / Windsurf',
    category: 'ide-native',
    categoryLabel: 'IDE Native',
    openSource: false,
    license: 'Proprietary IDE Fork',
    modelLock: 'Multi-Model (Claude, OpenAI, SWE-1, Gemini)',
    modelPortabilityLabel: 'Medium (Multi-Model)',
    sandboxType: 'Local VS Code fork workspace + terminal command allowlist',
    pricingModel: 'Subscription ($15 Pro / $30–$60 Teams) + prompt credits',
    baseMonthlyUsd: 15,
    apiMultiplier: 1.1,
    byokSupported: false,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 3,
      modelPortability: 4,
      costPredictability: 4,
    },
    autonomyIndex: 82,
    speedIndex: 92,
    costControlIndex: 82,
    summary: 'VS Code fork with real-time editor-state awareness ("Flows"), live browser previews, and lower entry pricing than Cursor.',
    uniqueIntro: 'Windsurf Cascade tracks your live cursor movements, clipboard edits, and terminal outputs in real time so the agent stays synchronized with manual changes you make mid-session. Priced at $15/mo for Pro, it targets teams looking for Cursor-grade IDE integration at a lower per-seat cost.',
    architectureNotes: [
      'Cascade Flows track implicit human edits alongside agent tool calls, preventing the harness from overwriting manual fixes you just typed.',
      'Includes built-in live localhost preview inspection so you can click a DOM element and send its selector directly into the agent prompt.',
      'Uses proprietary SWE-1 and fast-indexing pipelines alongside frontier Claude and OpenAI models.',
    ],
    strengths: [
      'Lower entry subscription ($15/mo) than Cursor Pro while preserving full VS Code fork ergonomics.',
      'Strong implicit context awareness reduces the need to re-explain manual edits made between agent turns.',
      'Built-in UI element picker speeds up frontend CSS and React debugging.',
    ],
    tradeoffs: [
      'No true BYOK API mode for core Cascade flows; you are bound to Windsurf credit accounting.',
      'Less mature background cloud VM orchestration than Cursor Background Agents or OpenHands.',
      'Proprietary IDE fork creates the same extension-sync maintenance overhead as Cursor.',
    ],
    bestFor: 'Full-stack web developers who want an integrated VS Code AI IDE with live DOM previews at a lower monthly seat price.',
    skipWhen: 'You need open-source BYOK billing, JetBrains support, or headless CI/terminal automation.',
    recommendedPartnerSlug: 'openrouter-api',
    peerLinks: ['cursor-agent', 'cline', 'google-antigravity'],
    faqs: [
      {
        q: 'How is Windsurf Cascade different from Cursor Agent?',
        a: 'Windsurf emphasizes real-time human+agent state synchronization (Flows), integrated localhost DOM selection, and a $15/mo entry price. Cursor leads on Tab autocomplete speed and Background Cloud Agents.',
      },
      {
        q: 'Does Windsurf support custom MCP servers?',
        a: 'Yes, Windsurf supports standard Model Context Protocol (MCP) tools inside Cascade for connecting documentation, databases, and internal APIs.',
      },
    ],
    seoTitle: 'Windsurf Cascade Pricing Review | AgentHarnessRank',
  },
  {
    slug: 'cline',
    name: 'Cline',
    shortName: 'Cline',
    maker: 'Cline Bot / OSS',
    category: 'ide-native',
    categoryLabel: 'IDE Native',
    openSource: true,
    license: 'Apache-2.0',
    modelLock: 'Multi-Model BYOK (OpenRouter, Anthropic, Bedrock, Vertex, Ollama)',
    modelPortabilityLabel: 'High (BYOK)',
    sandboxType: 'Local VS Code host + human-in-the-loop approval gates & checkpoints',
    pricingModel: 'Free Apache-2.0 VS Code extension + direct API usage',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.45,
    byokSupported: true,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 4,
      modelPortability: 5,
      costPredictability: 4,
    },
    autonomyIndex: 83,
    speedIndex: 78,
    costControlIndex: 84,
    summary: 'Open-source VS Code agent extension with Plan/Act mode separation, git-backed workspace checkpoints, and full BYOK freedom.',
    uniqueIntro: 'Cline brings full agentic file editing, terminal execution, and headless browser inspection directly into stock VS Code without forcing an IDE fork. Its strict Plan vs. Act mode and live per-turn dollar counter make it a favorite among enterprise engineers running AWS Bedrock or Google Vertex.',
    architectureNotes: [
      'Runs as a standard VS Code extension, preserving 100% compatibility with upstream Microsoft VS Code and Remote SSH workspaces.',
      'Creates lightweight shadow git snapshots at every step so you can compare diffs or restore the workspace before any agent turn.',
      'Displays exact input/output token counts and real-time USD cost inside the chat header on every API call.',
    ],
    strengths: [
      'Zero subscription markup: pay exact upstream API rates via Anthropic, OpenRouter, Bedrock, Vertex, or local models.',
      'Plan Mode lets you inspect and approve architectural steps before spending tokens on multi-file writes.',
      'Built-in headless browser tool captures console logs and screenshots during frontend debugging.',
    ],
    tradeoffs: [
      'Full-file context inclusion on long sessions can push API bills higher than Aider if you do not start fresh tasks frequently.',
      'Lacks custom sub-second Tab autocomplete (must pair with Copilot or another completion extension).',
      'Runs commands on the host shell behind interactive approvals rather than a hardware microVM.',
    ],
    bestFor: 'Enterprise and privacy-first VS Code users who need Apache-2.0 open-source compliance, Bedrock/Vertex auth, and live USD cost visibility.',
    skipWhen: 'You want bundled flat-rate $20/mo pricing or ultra-fast inline Tab autocomplete.',
    recommendedPartnerSlug: 'openrouter-api',
    peerLinks: ['roo-code', 'cursor-agent', 'aider'],
    faqs: [
      {
        q: 'Why does Cline show higher API costs than expected on huge repos?',
        a: 'Cline sends rich system prompts, tool schemas, and file contents each turn. Enabling prompt caching (Anthropic/OpenRouter) and resetting tasks after each feature keeps costs low.',
      },
      {
        q: 'Should I pick Cline or Roo Code?',
        a: 'Pick Cline for a cleaner, unified Plan/Act workflow with strong enterprise stability. Pick Roo Code if you want granular custom personas (Architect, Debug, Orchestrator) and multi-model routing per role.',
      },
    ],
    seoTitle: 'Cline VS Code Agent & API Costs | AgentHarnessRank',
  },
  {
    slug: 'roo-code',
    name: 'Roo Code',
    shortName: 'Roo Code',
    maker: 'Roo Code / OSS',
    category: 'ide-native',
    categoryLabel: 'IDE Native',
    openSource: true,
    license: 'Apache-2.0',
    modelLock: 'Multi-Model BYOK (Per-Mode Model Profiles)',
    modelPortabilityLabel: 'High (BYOK)',
    sandboxType: 'Local VS Code host + per-mode tool & regex file restrictions',
    pricingModel: 'Free Apache-2.0 VS Code extension + direct API usage',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.35,
    byokSupported: true,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 4,
      modelPortability: 5,
      costPredictability: 4,
    },
    autonomyIndex: 87,
    speedIndex: 80,
    costControlIndex: 86,
    summary: 'Power-user open-source VS Code agent with custom role modes (Orchestrator, Architect, Code, Debug) and per-mode model routing.',
    uniqueIntro: 'Forked from Cline and evolved rapidly for power users, Roo Code introduces strict role-based orchestration inside VS Code. You can bind a frontier reasoning model to Architect mode, lock it to read-only Markdown edits, and automatically delegate implementation subtasks to a faster, cheaper Code mode.',
    architectureNotes: [
      'Boomerang / Orchestrator mode breaks large specs into isolated subtasks with clean context windows, returning only concise summaries to the parent.',
      'Each custom mode enforces file-regex edit boundaries (e.g., docs-only or tests-only) and distinct LLM provider profiles.',
      'Fast release cadence ships experimental diff strategies, MCP tool integrations, and auto-approval rules rapidly.',
    ],
    strengths: [
      'Per-mode model routing cuts API spend by keeping expensive frontier models strictly on planning and debugging.',
      'Boomerang subtask isolation prevents context rot during long multi-component features.',
      'Regex file-write guards add practical safety rails even without a container sandbox.',
    ],
    tradeoffs: [
      'Steeper configuration curve than Cline or Cursor; poorly tuned custom modes can loop or over-delegate.',
      'Rapid upstream releases occasionally introduce UI or prompt-format regressions.',
      'No native Tab autocomplete; purely an agentic panel extension inside VS Code.',
    ],
    bestFor: 'Power users who want fine-grained multi-model routing, Boomerang subtask delegation, and custom role guardrails inside VS Code.',
    skipWhen: 'You want a zero-configuration, opinionated tool that works identically out of the box for a whole team.',
    recommendedPartnerSlug: 'openrouter-api',
    peerLinks: ['cline', 'cursor-agent', 'goose'],
    faqs: [
      {
        q: 'How does Roo Code Boomerang orchestration save tokens?',
        a: 'Instead of keeping 100k tokens of earlier debugging noise in one thread, Orchestrator spawns fresh subtasks with narrow file scopes and merges only the final result back.',
      },
      {
        q: 'Can Roo Code restrict an agent from touching production config files?',
        a: 'Yes. Custom modes accept file-path regex restrictions and granular auto-approve toggles for shell commands, file writes, and MCP tool calls.',
      },
    ],
    seoTitle: 'Roo Code Modes & Boomerang Review | AgentHarnessRank',
  },
  {
    slug: 'goose',
    name: 'Goose',
    shortName: 'Goose',
    maker: 'Block / OSS',
    category: 'terminal-cli',
    categoryLabel: 'Terminal CLI',
    openSource: true,
    license: 'Apache-2.0',
    modelLock: 'Multi-Model BYOK (Anthropic, OpenAI, Gemini, Databricks, Ollama)',
    modelPortabilityLabel: 'High (BYOK)',
    sandboxType: 'Local host CLI/Desktop + modular MCP extension permissions',
    pricingModel: 'Free Apache-2.0 + direct LLM API usage',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.25,
    byokSupported: true,
    pillars: {
      contextManagement: 3,
      sandboxSafety: 3,
      modelPortability: 5,
      costPredictability: 4,
    },
    autonomyIndex: 79,
    speedIndex: 82,
    costControlIndex: 85,
    summary: 'Block’s Apache-2.0 MCP-first developer agent available as both a Rust CLI and local desktop app with shareable recipe files.',
    uniqueIntro: 'Built by Block and donated to open source, Goose treats the Model Context Protocol (MCP) as its entire plugin backbone. Rather than hardcoding proprietary integrations, Goose composes coding, Jira, GitHub, database, and browser actions through standardized MCP extensions and reusable YAML recipes.',
    architectureNotes: [
      'MCP-native architecture means every capability—developer shell, filesystem, memory, or third-party SaaS—runs as a swappable MCP server.',
      'Shareable Goose Recipes let teams package repeatable multi-step engineering workflows (migrations, release checklists) into versioned files.',
      'Available as both a lightweight CLI and an Electron desktop app backed by the same local engine.',
    ],
    strengths: [
      'Strongest MCP-first workflow design for teams automating cross-tool engineering tasks beyond pure code editing.',
      'Fully open-source Apache-2.0 with broad enterprise provider support (Bedrock, Vertex, Databricks, Ollama).',
      'Recipes make recurring maintenance scripts reproducible across an engineering org.',
    ],
    tradeoffs: [
      'Raw codebase refactoring depth on huge monorepos trails specialized harnesses like Claude Code or Augment Code.',
      'No built-in OS-level Seatbelt/Landlock sandbox like Codex CLI; relies on tool permissions or external containers.',
      'Context compaction on very long sessions can drop subtle code constraints unless guided.',
    ],
    bestFor: 'Platform and DevOps engineers automating cross-tool MCP workflows (GitHub, CI, docs, code) with open-source BYOK flexibility.',
    skipWhen: 'Your primary bottleneck is deep multi-file refactoring inside a massive monorepo with tight inline diffs.',
    recommendedPartnerSlug: 'openrouter-api',
    peerLinks: ['openai-codex-cli', 'claude-code', 'aider'],
    faqs: [
      {
        q: 'What makes Goose different from Aider or Codex CLI?',
        a: 'Goose is designed around MCP extensions and repeatable YAML Recipes for general engineering automation, whereas Aider optimizes git-native code diffs and Codex CLI focuses on OS-sandboxed coding.',
      },
      {
        q: 'Does Goose require a paid subscription?',
        a: 'No. Goose is Apache-2.0 open source; you only pay for whichever LLM API provider you configure, or $0 with local Ollama models.',
      },
    ],
    seoTitle: 'Goose Agent Harness MCP Review | AgentHarnessRank',
  },
  {
    slug: 'swe-agent',
    name: 'SWE-agent',
    shortName: 'SWE-agent',
    maker: 'Princeton NLP / OSS',
    category: 'multi-agent-cloud',
    categoryLabel: 'Multi-Agent / Cloud',
    openSource: true,
    license: 'MIT',
    modelLock: 'Multi-Model BYOK (Claude, OpenAI, Gemini, Open Weights)',
    modelPortabilityLabel: 'High (BYOK)',
    sandboxType: 'Docker / Modal isolated Linux containers per issue',
    pricingModel: 'Free MIT OSS + API + container compute costs',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.6,
    byokSupported: true,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 5,
      modelPortability: 5,
      costPredictability: 4,
    },
    autonomyIndex: 90,
    speedIndex: 68,
    costControlIndex: 80,
    summary: 'Research-proven MIT harness pioneering Agent-Computer Interfaces (ACI) for headless GitHub issue resolution and batch evals.',
    uniqueIntro: 'Created by the Princeton NLP group behind SWE-bench, SWE-agent proved that harness design (the Agent-Computer Interface) matters as much as raw model weights. It exposes clean, windowed file-viewing, search, and linter-guarded edit commands inside isolated Docker or Modal containers.',
    architectureNotes: [
      'Custom Agent-Computer Interface (ACI) caps file viewer windows (e.g., 100 lines at a time) and validates syntax before committing edits.',
      'Built for headless batch execution: run 50 GitHub issues in parallel across Modal serverless containers with reproducible JSON trajectories.',
      'YAML-configurable tool bundles and prompt templates make it the reference harness for benchmarking new models.',
    ],
    strengths: [
      'Unmatched reproducibility and trajectory logging for teams benchmarking LLMs on internal bug backlogs.',
      'Native Modal and Docker integration scales horizontally for unattended batch runs.',
      'Clean, minimal Python codebase is easy for ML engineers to fork and customize.',
    ],
    tradeoffs: [
      'Not built for interactive human pair-programming; no live IDE diff view or real-time chat steering.',
      'Requires configuring reproducible Docker environments for private repositories with complex build chains.',
      'Lacks built-in browser inspection for visual frontend bugs unless extended manually.',
    ],
    bestFor: 'AI engineering teams running headless batch issue resolution, automated regression fixes, or internal model evaluations.',
    skipWhen: 'You want an interactive daily coding assistant inside your editor or terminal.',
    recommendedPartnerSlug: 'modal-compute',
    peerLinks: ['openhands', 'devin', 'claude-code'],
    faqs: [
      {
        q: 'What is an Agent-Computer Interface (ACI) in SWE-agent?',
        a: 'ACI refers to the custom shell and file-editing commands designed specifically for LLMs—such as bounded line-window viewers and automatic syntax checks—that reduce hallucinated edits compared to raw bash.',
      },
      {
        q: 'Can SWE-agent run on private company repositories?',
        a: 'Yes. You supply a private container image or repo checkout config and run it locally in Docker or on isolated Modal/E2B cloud containers.',
      },
    ],
    seoTitle: 'SWE-agent Harness Review & ACI Design | AgentHarnessRank',
  },
  {
    slug: 'devin',
    name: 'Devin',
    shortName: 'Devin',
    maker: 'Cognition',
    category: 'multi-agent-cloud',
    categoryLabel: 'Multi-Agent / Cloud',
    openSource: false,
    license: 'Proprietary Managed SaaS',
    modelLock: 'Vendor-Managed Model Stack',
    modelPortabilityLabel: 'Locked (Single Vendor)',
    sandboxType: 'Managed Cloud VM with persistent shell, IDE, and browser',
    pricingModel: 'Core pay-as-you-go ($20+ ACUs) / Team ($500+/mo)',
    baseMonthlyUsd: 20,
    apiMultiplier: 2.1,
    byokSupported: false,
    pillars: {
      contextManagement: 4,
      sandboxSafety: 5,
      modelPortability: 1,
      costPredictability: 2,
    },
    autonomyIndex: 95,
    speedIndex: 66,
    costControlIndex: 52,
    summary: 'Turnkey cloud-hosted autonomous software engineer with Slack/Linear triggers, persistent VM snapshots, and interactive browser.',
    uniqueIntro: 'Devin eliminates all local setup by hosting an entire cloud VM—terminal, code editor, browser, and knowledge wiki—behind a Slack and GitHub workflow. Teams assign well-scoped backlog tickets, migrations, or test-coverage tasks and review the resulting pull requests asynchronously.',
    architectureNotes: [
      'Combines DeepWiki repository indexing, persistent playbooks, and a stateful cloud Linux VM per session.',
      'Integrates natively with Slack, Linear, Jira, and GitHub PR review comments so engineers steer runs without opening a terminal.',
      'Bills in Agent Compute Units (ACUs) that bundle inference tokens and cloud VM runtime into one opaque meter.',
    ],
    strengths: [
      'Zero infrastructure maintenance: non-DevOps teams can delegate migrations and flaky-test fixes from Slack in minutes.',
      'Full cloud VM isolation keeps local developer laptops completely untouched.',
      'Interactive session replay lets reviewers step through every shell command and browser state.',
    ],
    tradeoffs: [
      'Highest effective cost per completed task; complex ambiguous tickets can burn ACUs rapidly without guaranteeing a clean PR.',
      'Zero model portability or BYOK—everything runs through Cognition’s proprietary stack.',
      'Slower feedback loop than local IDE or CLI harnesses for exploratory architecture work.',
    ],
    bestFor: 'Funded engineering teams delegating well-defined migrations, dependency upgrades, and repeatable ticket queues asynchronously.',
    skipWhen: 'You want tight cost control, open-source self-hosting, or fast interactive pair programming.',
    recommendedPartnerSlug: 'daytona-dev',
    peerLinks: ['openhands', 'swe-agent', 'cursor-agent'],
    faqs: [
      {
        q: 'What is an ACU in Devin pricing?',
        a: 'An Agent Compute Unit (ACU) is Cognition’s bundled billing metric covering LLM inference, VM compute, and orchestration time—roughly equivalent to ~15 minutes of active autonomous work, though burn rate varies by task complexity.',
      },
      {
        q: 'What is the closest open-source alternative to Devin?',
        a: 'OpenHands paired with E2B or Daytona cloud sandboxes provides the closest self-hosted equivalent with full BYOK model freedom.',
      },
    ],
    seoTitle: 'Devin Agent ACU Cost & Review | AgentHarnessRank',
  },
  {
    slug: 'augment-code',
    name: 'Augment Code',
    shortName: 'Augment Code',
    maker: 'Augment',
    category: 'ide-native',
    categoryLabel: 'IDE Native',
    openSource: false,
    license: 'Proprietary Extension',
    modelLock: 'Vendor-Orchestrated Frontier Models',
    modelPortabilityLabel: 'Locked (Single Vendor)',
    sandboxType: 'Local VS Code / JetBrains host + encrypted remote context engine',
    pricingModel: 'Subscription ($50 Developer / $100+ Pro / Enterprise)',
    baseMonthlyUsd: 50,
    apiMultiplier: 1.2,
    byokSupported: false,
    pillars: {
      contextManagement: 5,
      sandboxSafety: 3,
      modelPortability: 2,
      costPredictability: 3,
    },
    autonomyIndex: 85,
    speedIndex: 87,
    costControlIndex: 64,
    summary: 'Enterprise context-engine agent built for massive multi-million-line monorepos across both VS Code and JetBrains IDEs.',
    uniqueIntro: 'Augment Code focuses relentlessly on the hardest failure mode in enterprise AI coding: massive, sprawling monorepos. Its dedicated real-time context engine indexes cross-repo dependencies, commit history, and symbol graphs inside both VS Code and JetBrains without forcing an IDE fork.',
    architectureNotes: [
      'Real-time remote context engine tracks cross-file references and architectural patterns across repositories exceeding millions of lines.',
      'Ships as a native extension for VS Code, JetBrains IDEs (IntelliJ, PyCharm, WebStorm), and Vim/Neovim.',
      'Includes Next Edit guidance alongside autonomous agent execution and Memories that persist team conventions.',
    ],
    strengths: [
      'Best-in-class retrieval accuracy on huge, legacy enterprise monorepos where local grep-only agents lose track of cross-module contracts.',
      'First-class JetBrains support makes it a top pick for Java, Kotlin, and C# teams.',
      'Works inside stock IDEs without forcing a proprietary fork.',
    ],
    tradeoffs: [
      'Higher starting subscription ($50/mo) than Cursor ($20) or Windsurf ($15), making it expensive for solo side projects.',
      'Requires syncing repository indices to Augment’s encrypted cloud infrastructure (SOC2/enterprise focus, not air-gapped local).',
      'No BYOK model switching; Augment controls the underlying model routing.',
    ],
    bestFor: 'Staff and enterprise engineers working daily inside multi-million-line monorepos or JetBrains IDEs.',
    skipWhen: 'You build small-to-medium repos solo, require air-gapped local indexing, or want $0–$20/mo tooling.',
    recommendedPartnerSlug: 'daytona-dev',
    peerLinks: ['cursor-agent', 'sourcegraph-amp', 'claude-code'],
    faqs: [
      {
        q: 'Why pick Augment Code over Cursor for a large monorepo?',
        a: 'Augment’s specialized context retrieval engine and native JetBrains extension avoid IDE-fork friction and excel when a single feature spans dozens of internal packages.',
      },
      {
        q: 'Does Augment Code offer a BYOK option?',
        a: 'No. Augment bundles its proprietary retrieval engine and model routing under per-seat message/credit subscriptions.',
      },
    ],
    seoTitle: 'Augment Code Review: Monorepo Context Engine | AgentHarnessRank',
  },
  {
    slug: 'sourcegraph-amp',
    name: 'Sourcegraph Amp',
    shortName: 'Sourcegraph Amp',
    maker: 'Sourcegraph',
    category: 'terminal-cli',
    categoryLabel: 'Terminal CLI',
    openSource: false,
    license: 'Proprietary CLI & Extension',
    modelLock: 'Vendor-Curated Multi-Model (Claude + OpenAI Oracle)',
    modelPortabilityLabel: 'Medium (Multi-Model)',
    sandboxType: 'Local CLI/IDE host + configurable tool permissions',
    pricingModel: 'Usage-based team credits (unconstrained token loops)',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.5,
    byokSupported: false,
    pillars: {
      contextManagement: 5,
      sandboxSafety: 3,
      modelPortability: 3,
      costPredictability: 3,
    },
    autonomyIndex: 89,
    speedIndex: 85,
    costControlIndex: 66,
    summary: 'Opinionated CLI & VS Code agent with shareable team threads, Oracle reasoning escalation, and unconstrained context depth.',
    uniqueIntro: 'Sourcegraph Amp abandons manual model-picker knobs in favor of an opinionated, high-agency harness. It pairs fast agentic editing with an "Oracle" escalation tool for hard architectural diagnosis and makes every agent thread shareable across teammates like a pull request.',
    architectureNotes: [
      'Replaces manual model selection with automated routing: primary coding loop plus an Oracle reasoning tool for gnarly debugging.',
      'Shareable thread URLs let engineering teams inspect, fork, and audit how an agent arrived at a specific diff.',
      'Ships as both a fast terminal CLI and a VS Code extension sharing identical configuration and MCP support.',
    ],
    strengths: [
      'Shareable agent threads turn solo AI sessions into reviewable team artifacts.',
      'Oracle escalation prevents agents from thrashing on subtle race conditions or type-system bugs.',
      'No artificial context throttling—Amp prioritizes task completion quality over aggressive prompt truncation.',
    ],
    tradeoffs: [
      'Usage-based billing with unconstrained loops can surprise teams that do not set workspace credit alerts.',
      'Opinionated model routing removes manual BYOK or budget-model overrides.',
      'Local execution lacks built-in kernel-level Seatbelt/Landlock sandboxing.',
    ],
    bestFor: 'Collaborative product engineering teams that value shareable agent threads and hands-off model orchestration.',
    skipWhen: 'You need strict per-seat flat pricing, open-source self-hosting, or manual BYOK routing to local/cheap models.',
    recommendedPartnerSlug: 'anthropic-claude',
    peerLinks: ['claude-code', 'augment-code', 'openai-codex-cli'],
    faqs: [
      {
        q: 'What is the Oracle tool inside Sourcegraph Amp?',
        a: 'Oracle is a specialized high-reasoning sub-tool that Amp invokes when the primary coding loop hits a complex architectural question, deadlock, or multi-file design tradeoff.',
      },
      {
        q: 'Can you run Sourcegraph Amp in the terminal without VS Code?',
        a: 'Yes. Amp provides a first-class terminal CLI alongside its VS Code extension, both reading standard AGENTS.md instructions.',
      },
    ],
    seoTitle: 'Sourcegraph Amp Review & Team Threads | AgentHarnessRank',
  },
  {
    slug: 'google-antigravity',
    name: 'Google Antigravity',
    shortName: 'Antigravity',
    maker: 'Google DeepMind',
    category: 'ide-native',
    categoryLabel: 'IDE Native',
    openSource: false,
    license: 'Proprietary Agentic IDE',
    modelLock: 'Gemini + Multi-Model Selection',
    modelPortabilityLabel: 'Medium (Multi-Model)',
    sandboxType: 'Local IDE + managed Browser Subagent & terminal approval policies',
    pricingModel: 'Free preview tier + Google Workspace / AI plans',
    baseMonthlyUsd: 0,
    apiMultiplier: 1.15,
    byokSupported: false,
    pillars: {
      contextManagement: 5,
      sandboxSafety: 4,
      modelPortability: 3,
      costPredictability: 5,
    },
    autonomyIndex: 91,
    speedIndex: 88,
    costControlIndex: 90,
    summary: 'Agent-first IDE combining multi-agent task orchestration, long-context Gemini models, and built-in visual browser verification.',
    uniqueIntro: 'Google Antigravity reimagines the IDE around asynchronous agent orchestration rather than single-threaded chat. It combines structured implementation plans, parallel subagents, and an integrated browser subagent that clicks through live localhost builds and verifies visual layouts automatically.',
    architectureNotes: [
      'Artifact-driven workflow produces inspectable implementation plans, task lists, and verification walkthroughs before and after edits.',
      'Built-in browser subagent navigates live apps, tests interactive controls, and captures visual evidence without external Playwright boilerplate.',
      'Supports parallel agent delegation and multi-model selection anchored by long-context Gemini models.',
    ],
    strengths: [
      'End-to-end visual verification catches CSS, layout, and runtime DOM bugs that terminal-only harnesses miss.',
      'Generous entry pricing and long native context windows handle full-stack web apps smoothly.',
      'Structured artifact reviews give developers clear checkpoints before broad refactors land.',
    ],
    tradeoffs: [
      'Proprietary IDE environment—cannot be dropped into Neovim or headless Linux CI runners like Codex CLI or Aider.',
      'No open-source license or direct self-hosted BYOK API proxy for air-gapped enterprise networks.',
      'Heavy multi-agent + browser workflows consume more local RAM than a lean terminal CLI.',
    ],
    bestFor: 'Full-stack builders who want autonomous coding paired with automated visual browser QA inside one IDE.',
    skipWhen: 'You require a headless Linux CI binary, open-source MIT/Apache licensing, or pure Neovim/tmux workflows.',
    recommendedPartnerSlug: 'e2b-sandboxes',
    peerLinks: ['cursor-agent', 'windsurf-cascade', 'claude-code'],
    faqs: [
      {
        q: 'How does Google Antigravity verify frontend changes?',
        a: 'It includes a native browser subagent that opens your local dev server, clicks buttons, fills forms, inspects console errors, and captures screenshots to confirm fixes visually.',
      },
      {
        q: 'Can Google Antigravity run in headless CI?',
        a: 'Antigravity is built as an interactive agent-first IDE. For headless CI pipelines, pair it with a CLI or container harness like Claude Code, Codex CLI, or OpenHands.',
      },
    ],
    seoTitle: 'Google Antigravity IDE Review & Specs | AgentHarnessRank',
  },
];

export const HARNESS_BY_SLUG: Record<string, AgentHarness> = Object.fromEntries(
  HARNESSES.map((h) => [h.slug, h]),
);

// Per-session base API token cost estimates (USD) for a typical 12-turn coding session
export const MODEL_TIER_SESSION_USD: Record<ModelTier, { label: string; perSessionUsd: number; desc: string }> = {
  budget: {
    label: 'Budget (Haiku / GPT-4o-mini / DeepSeek)',
    perSessionUsd: 0.14,
    desc: 'Fast, low-cost models for targeted edits and boilerplate.',
  },
  balanced: {
    label: 'Balanced (Claude Sonnet / GPT-4.1 / Gemini Pro)',
    perSessionUsd: 0.65,
    desc: 'Default daily-driver coding tier with prompt caching.',
  },
  frontier: {
    label: 'Frontier (Claude Opus / o3 / Heavy Reasoning)',
    perSessionUsd: 2.1,
    desc: 'Deep architectural planning and complex multi-file debugging.',
  },
};

export function computeFitScore(
  harness: AgentHarness,
  weights: { autonomy: number; speed: number; cost: number },
): number {
  const total = Math.max(1, weights.autonomy + weights.speed + weights.cost);
  const score =
    (harness.autonomyIndex * weights.autonomy +
      harness.speedIndex * weights.speed +
      harness.costControlIndex * weights.cost) /
    total;
  return Math.round(score);
}

export function computeFourPillarScore(pillars: HarnessPillars): number {
  // Context 30%, Sandbox 25%, Portability 25%, Cost Predictability 20% -> scaled to 100
  const raw =
    pillars.contextManagement * 0.3 +
    pillars.sandboxSafety * 0.25 +
    pillars.modelPortability * 0.25 +
    pillars.costPredictability * 0.2;
  return Math.round((raw / 5) * 100);
}

export function estimateMonthlyCost(
  harness: AgentHarness,
  sessionsPerWeek: number,
  tier: ModelTier,
): { fixedUsd: number; variableUsd: number; totalUsd: number } {
  const monthlySessions = Math.max(1, sessionsPerWeek) * 4.33;
  const sessionRate = MODEL_TIER_SESSION_USD[tier].perSessionUsd;
  const fixedUsd = harness.baseMonthlyUsd;
  // Subscription-first harnesses absorb ~45% of baseline sessions into seat allowance before overage
  const effectiveApiFactor = harness.byokSupported && fixedUsd === 0 ? 1.0 : fixedUsd >= 50 ? 0.35 : 0.55;
  const variableUsd = Math.round(monthlySessions * sessionRate * harness.apiMultiplier * effectiveApiFactor);
  return {
    fixedUsd,
    variableUsd,
    totalUsd: fixedUsd + variableUsd,
  };
}

export { BENCHMARK_GUIDES, BENCHMARK_BY_SLUG, type BenchmarkGuide } from './benchmarks';
