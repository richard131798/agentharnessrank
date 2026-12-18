export interface BenchmarkSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BenchmarkTableRow {
  criterion: string;
  colA: string;
  colB: string;
  winner?: string;
}

export interface BenchmarkGuide {
  slug: string;
  title: string;
  seoTitle: string; // Strictly <= 58 chars
  description: string;
  category: 'Head-to-Head' | 'Architecture Guide' | 'Cost Analysis' | 'Category Roundup';
  readTime: string;
  updatedAt: string;
  verdict: string;
  compareModeUrl: string; // Deep-link into /#leaderboard?mode=...&compare=...
  featuredHarnesses: string[];
  recommendedPartnerSlug: 'anthropic-claude' | 'openrouter-api' | 'e2b-sandboxes' | 'daytona-dev' | 'modal-compute';
  tableHeaders: [string, string, string];
  tableRows: BenchmarkTableRow[];
  sections: BenchmarkSection[];
  skipWhen: string[];
  faqs: { q: string; a: string }[];
}

export const BENCHMARK_GUIDES: BenchmarkGuide[] = [
  {
    slug: 'claude-code-vs-codex-cli',
    title: 'Claude Code vs OpenAI Codex CLI (2026)',
    seoTitle: 'Claude Code vs Codex CLI (2026) | AgentHarnessRank',
    description: 'Architectural comparison of Claude Code and OpenAI Codex CLI: OS sandboxing, prompt caching, subagents, licensing, and real monthly cost.',
    category: 'Head-to-Head',
    readTime: '6 min read',
    updatedAt: '2026-04-12',
    verdict: 'Pick Claude Code if your priority is autonomous multi-file refactoring accuracy, subagent research, and aggressive prompt caching. Pick OpenAI Codex CLI if you need Apache-2.0 open-source auditability and kernel-level OS sandboxing (Seatbelt/Landlock) out of the box.',
    compareModeUrl: '/#leaderboard?mode=terminal-cli&compare=claude-code,openai-codex-cli',
    featuredHarnesses: ['claude-code', 'openai-codex-cli', 'aider'],
    recommendedPartnerSlug: 'anthropic-claude',
    tableHeaders: ['Architecture Dimension', 'Claude Code', 'OpenAI Codex CLI'],
    tableRows: [
      { criterion: 'License & Auditability', colA: 'Proprietary CLI', colB: 'Apache-2.0 Open-Source (Rust)', winner: 'Codex CLI' },
      { criterion: 'Default Local Sandbox', colA: 'Interactive allowlist prompts', colB: 'macOS Seatbelt / Linux Landlock', winner: 'Codex CLI' },
      { criterion: 'Context Strategy', colA: 'Lazy ripgrep + subagents + auto-compact', colB: 'Local search + AGENTS.md hierarchy', winner: 'Claude Code' },
      { criterion: 'Model Portability', colA: 'Claude only (API, Bedrock, Vertex)', colB: 'OpenAI + OpenAI-compatible URLs', winner: 'Codex CLI' },
      { criterion: 'Entry Pricing', colA: '$20 Pro / $100+ Max or API', colB: '$20 Plus / Pro or OpenAI API', winner: 'Tie' },
    ],
    sections: [
      {
        heading: '1. Execution Safety & Local Sandboxing',
        paragraphs: [
          'The sharpest engineering split between these two terminal harnesses sits at the operating-system boundary. OpenAI Codex CLI compiles to a native Rust binary that wraps shell commands inside macOS Seatbelt profiles and Linux Landlock/seccomp rules by default. Even in Full Auto mode, a runaway command cannot write outside the project directory or exfiltrate environment variables over the network.',
          'Claude Code takes a permission-prompt and allowlist approach on the local host. That keeps developer ergonomics smooth when calling Docker, git push, or local databases, but teams running untrusted repositories or unattended overnight loops must wrap Claude Code inside a DevContainer, Docker image, or remote E2B microVM.',
        ],
      },
      {
        heading: '2. Context Management & Subagent Depth',
        paragraphs: [
          'Both tools reject remote vector databases in favor of deterministic local search (ripgrep, glob, direct file reads). Where Claude Code pulls ahead is subagent isolation: it can spawn a read-only research subagent to scan 40 files and return a 300-word summary without polluting the main coding thread.',
          'Codex CLI keeps a leaner single-thread loop anchored by hierarchical AGENTS.md files. On focused single-module bugs or greenfield scripts, Codex CLI feels crisp and fast; on sprawling 30-file migrations, Claude Code loses context far less often.',
        ],
      },
      {
        heading: '3. Monthly Spend & Rate-Limit Reality',
        paragraphs: [
          'Both harnesses now allow authentication through $20/mo consumer plans for light daily usage, plus direct API billing for heavy engineering workloads. Under API billing, Anthropic prompt caching aggressively discounts repeated system and file tokens, whereas Codex CLI lets you drop down to cheaper reasoning tiers or route compatible endpoints for routine tests.',
        ],
        bullets: [
          'Light solo usage (15 sessions/week): $20/mo flat subscription covers most needs on either tool.',
          'Heavy full-time API usage (50+ sessions/week): expect $90–$220/mo depending on how frequently you compact context.',
          'Enterprise compliance: Codex CLI wins when security requires inspecting the CLI source code before approving installation.',
        ],
      },
    ],
    skipWhen: [
      'Skip both terminal CLIs if you rely on visual inline diff gutters and Tab autocomplete inside VS Code—use Cursor Agent or Cline instead.',
      'Skip Claude Code if your security policy forbids proprietary closed-source binaries or mandates multi-vendor LLM fallback.',
      'Skip Codex CLI if your team standardizes exclusively on Anthropic Claude via AWS Bedrock or Google Vertex.',
    ],
    faqs: [
      {
        q: 'Which terminal harness is faster on small bug fixes?',
        a: 'Codex CLI starts faster as a native Rust binary and feels snappy on small single-file patches, while Claude Code shines on multi-file refactors where subagent search pays off.',
      },
      {
        q: 'Can you use AGENTS.md and CLAUDE.md in the same repository?',
        a: 'Yes. Many teams keep canonical repo rules in AGENTS.md and reference it from a two-line CLAUDE.md file so both harnesses share identical build and test instructions.',
      },
    ],
  },
  {
    slug: 'cursor-agent-vs-windsurf-cascade',
    title: 'Cursor Agent vs Windsurf Cascade (2026)',
    seoTitle: 'Cursor Agent vs Windsurf Cascade | AgentHarnessRank',
    description: 'Side-by-side architecture breakdown of Cursor Agent and Windsurf Cascade: Tab speed, Flows state tracking, cloud VMs, and pricing.',
    category: 'Head-to-Head',
    readTime: '6 min read',
    updatedAt: '2026-04-12',
    verdict: 'Choose Cursor Agent for the fastest Tab autocomplete, Background Cloud VMs, and mature multi-file Composer workflows. Choose Windsurf Cascade if you want lower $15/mo entry pricing, built-in localhost DOM selection, and tighter human-plus-agent state sync.',
    compareModeUrl: '/#leaderboard?mode=ide-native&compare=cursor-agent,windsurf-cascade',
    featuredHarnesses: ['cursor-agent', 'windsurf-cascade', 'cline'],
    recommendedPartnerSlug: 'openrouter-api',
    tableHeaders: ['Feature Area', 'Cursor Agent', 'Windsurf Cascade'],
    tableRows: [
      { criterion: 'Base Pro Pricing', colA: '$20/mo Pro (Ultra up to $200)', colB: '$15/mo Pro ($30 Teams)', winner: 'Windsurf' },
      { criterion: 'Inline Tab Autocomplete', colA: 'Custom speculative multi-line Tab', colB: 'Fast Supercomplete predictions', winner: 'Cursor' },
      { criterion: 'Background Cloud VMs', colA: 'Native Background Agents on GitHub', colB: 'Primarily local IDE execution', winner: 'Cursor' },
      { criterion: 'Frontend DOM Inspection', colA: 'Requires MCP or external browser', colB: 'Built-in localhost preview picker', winner: 'Windsurf' },
      { criterion: 'IDE Architecture', colA: 'Proprietary VS Code fork', colB: 'Proprietary VS Code fork', winner: 'Tie' },
    ],
    sections: [
      {
        heading: '1. Why Both Forked VS Code',
        paragraphs: [
          'Standard VS Code extensions cannot paint speculative multi-line ghosts, intercept every keystroke with zero flicker, or build custom inline diff review bars across arbitrary tabs. Both Anysphere and Windsurf forked VS Code to control those rendering primitives directly.',
          'The tradeoff is identical on both sides: you give up first-day upstream VS Code builds and occasionally run into marketplace extension quirks in exchange for much tighter agent UI ergonomics.',
        ],
      },
      {
        heading: '2. Cursor Background Agents vs Windsurf Flows',
        paragraphs: [
          'Cursor Agent has invested heavily in asynchronous execution. Its Background Agents spin up remote cloud VMs linked to your repository so you can kick off three parallel refactors while continuing to code locally.',
          'Windsurf Cascade focuses on real-time synchronous collaboration. Its Flows engine watches every manual edit, terminal command, and file navigation you make between agent turns, so you rarely have to paste error logs or re-explain a manual tweak.',
        ],
      },
      {
        heading: '3. Cost Predictability at Team Scale',
        paragraphs: [
          'Windsurf’s $15/mo Pro tier undercuts Cursor’s $20/mo entry price by 25%, which adds up across a 40-person frontend team. However, heavy users of frontier models (Claude Opus or Max mode) hit usage-based overages on both platforms. Teams needing raw upstream API billing with hard caps should compare Cline or Roo Code.',
        ],
      },
    ],
    skipWhen: [
      'Skip both IDE forks if your company mandates stock Microsoft VS Code, JetBrains IDEs, or Neovim.',
      'Skip Cursor if you only need occasional edits and want the lowest flat monthly seat cost.',
      'Skip Windsurf if you specifically need asynchronous Background Cloud VMs to open PRs while you sleep.',
    ],
    faqs: [
      {
        q: 'Can I import my VS Code extensions and keybindings into Cursor or Windsurf?',
        a: 'Yes. Both forks include a one-click profile import that copies your VS Code settings, themes, keybindings, and compatible OpenVSX extensions.',
      },
      {
        q: 'Which IDE fork handles large TypeScript frontends better?',
        a: 'Cursor leads on rapid Tab refactoring across components; Windsurf’s built-in localhost preview element picker is faster for visual CSS and layout tweaks.',
      },
    ],
  },
  {
    slug: 'cline-vs-roo-code',
    title: 'Cline vs Roo Code: Open-Source VS Code Agents',
    seoTitle: 'Cline vs Roo Code Comparison | AgentHarnessRank',
    description: 'Compare Cline and Roo Code for open-source BYOK coding in VS Code: Plan/Act vs Boomerang modes, token spend, and enterprise fit.',
    category: 'Head-to-Head',
    readTime: '5 min read',
    updatedAt: '2026-04-12',
    verdict: 'Use Cline for a predictable, enterprise-ready Plan/Act workflow inside stock VS Code with clear per-turn dollar tracking. Use Roo Code if you want custom role personas, Boomerang subtask delegation, and per-mode model routing to cut API spend.',
    compareModeUrl: '/#leaderboard?mode=open-source&compare=cline,roo-code',
    featuredHarnesses: ['cline', 'roo-code', 'aider'],
    recommendedPartnerSlug: 'openrouter-api',
    tableHeaders: ['Capability', 'Cline', 'Roo Code'],
    tableRows: [
      { criterion: 'License', colA: 'Apache-2.0 Open-Source', colB: 'Apache-2.0 Open-Source', winner: 'Tie' },
      { criterion: 'Workflow Model', colA: 'Clean 2-stage Plan / Act toggle', colB: 'Custom Roles + Boomerang Orchestrator', winner: 'Roo Code' },
      { criterion: 'Model Routing', colA: 'Separate Plan & Act model profiles', colB: 'Per-mode profiles + regex file locks', winner: 'Roo Code' },
      { criterion: 'Onboarding Simplicity', colA: 'Minimal config, fast team rollout', colB: 'Higher tuning overhead', winner: 'Cline' },
      { criterion: 'Enterprise Auth', colA: 'Bedrock, Vertex, OpenRouter, Ollama', colB: 'Bedrock, Vertex, OpenRouter, Ollama', winner: 'Tie' },
    ],
    sections: [
      {
        heading: '1. Shared Roots, Divergent Design Philosophy',
        paragraphs: [
          'Roo Code began as a community fork of Cline, so both extensions share stock VS Code compatibility, Apache-2.0 licensing, shadow git checkpoints, and direct BYOK billing with zero subscription markup. Their divergence is purely about control versus simplicity.',
          'Cline intentionally keeps its surface area tight: switch to Plan mode to align on architecture, toggle to Act mode to execute edits, and watch exact token costs tick up in real time. Roo Code exposes every knob—letting power users invent specialized modes like Security Reviewer, Test Writer, or Docs Editor, each bound to its own LLM and file-path regex.',
        ],
      },
      {
        heading: '2. Boomerang Subtasks and Context Rot',
        paragraphs: [
          'Long agent threads degrade as stale terminal logs pile up. Roo Code’s Boomerang Orchestrator solves this by delegating individual sub-tasks into clean child contexts and passing only concise completion summaries back to the parent thread.',
          'In Cline, you achieve similar discipline manually by completing one scoped task, verifying the git diff, and starting a fresh thread for the next component.',
        ],
      },
    ],
    skipWhen: [
      'Skip both extensions if you want bundled $20/mo flat-rate pricing—BYOK API bills on long frontier-model loops can exceed $100/mo quickly.',
      'Skip Roo Code if you are onboarding 20 junior engineers who need one uniform, low-config workflow.',
    ],
    faqs: [
      {
        q: 'How do I prevent runaway OpenRouter bills in Cline or Roo Code?',
        a: 'Set a hard monthly spend limit on your OpenRouter API key, enable Anthropic prompt caching, and start a fresh task thread after every merged feature.',
      },
      {
        q: 'Do Cline and Roo Code work over VS Code Remote SSH?',
        a: 'Yes. Because both are native VS Code extensions, they run cleanly inside Remote SSH, WSL, and DevContainer sessions.',
      },
    ],
  },
  {
    slug: 'open-source-agent-harnesses',
    title: 'Best Open-Source AI Agent Harnesses (2026)',
    seoTitle: 'Best Open-Source Agent Harnesses | AgentHarnessRank',
    description: 'Audit of the 7 open-source AI coding harnesses: OpenHands, Aider, Codex CLI, Cline, Roo Code, Goose, and SWE-agent.',
    category: 'Category Roundup',
    readTime: '7 min read',
    updatedAt: '2026-04-12',
    verdict: 'There is no single open-source winner across all environments. Pick Aider for lowest API cost in git CLI workflows, Codex CLI for OS-sandboxed local execution, Cline/Roo Code for stock VS Code, and OpenHands or SWE-agent for containerized autonomous pipelines.',
    compareModeUrl: '/#leaderboard?mode=open-source&compare=openhands,aider',
    featuredHarnesses: ['openhands', 'aider', 'openai-codex-cli', 'cline', 'roo-code', 'goose', 'swe-agent'],
    recommendedPartnerSlug: 'openrouter-api',
    tableHeaders: ['Open-Source Harness', 'License & Surface', 'Best Architectural Fit'],
    tableRows: [
      { criterion: 'Aider', colA: 'Apache-2.0 · Terminal CLI', colB: 'Lowest API cost, tree-sitter maps, atomic git commits' },
      { criterion: 'OpenAI Codex CLI', colA: 'Apache-2.0 · Rust CLI', colB: 'Kernel-level Seatbelt/Landlock local sandboxing' },
      { criterion: 'Cline / Roo Code', colA: 'Apache-2.0 · VS Code Ext', colB: 'Visual BYOK editing in stock VS Code + Bedrock/Vertex' },
      { criterion: 'OpenHands', colA: 'MIT · Cloud/Docker Web+CLI', colB: 'Full sandboxed autonomous engineering + browser' },
      { criterion: 'SWE-agent', colA: 'MIT · Headless Batch', colB: 'Reproducible batch issue resolution & model evals' },
      { criterion: 'Goose', colA: 'Apache-2.0 · CLI/Desktop', colB: 'MCP-first cross-tool engineering recipes' },
    ],
    sections: [
      {
        heading: '1. Why Open-Source Harnesses Matter More Than Open Weights',
        paragraphs: [
          'Enterprise security teams often focus exclusively on model data retention while ignoring the harness executing shell commands on developer laptops. An open-source harness lets you inspect every system prompt, verify zero silent telemetry, pin exact tool schemas, and route traffic through your own VPC gateway.',
        ],
      },
      {
        heading: '2. Choosing by Execution Boundary',
        paragraphs: [
          'Match the harness to the blast radius of your workload. Interactive coding on your own repo works best with Aider, Cline, or Roo Code. Running autonomous fixes on untrusted pull requests demands a real container boundary—making OpenHands on E2B/Daytona or SWE-agent on Modal the right architectural choice.',
        ],
        bullets: [
          'Minimum API spend: Aider + DeepSeek/Sonnet via OpenRouter.',
          'Maximum local safety without Docker: OpenAI Codex CLI.',
          'Maximum autonomous cloud isolation: OpenHands + E2B microVMs.',
        ],
      },
    ],
    skipWhen: [
      'Skip self-hosted open-source harnesses if your team wants sub-second proprietary Tab autocomplete and zero API key administration—Cursor or Windsurf will onboard faster.',
    ],
    faqs: [
      {
        q: 'Are MIT and Apache-2.0 harnesses safe for commercial closed-source repos?',
        a: 'Yes. Both MIT and Apache-2.0 permit commercial internal use without forcing you to open-source your own application code.',
      },
      {
        q: 'Which open-source harness supports local Ollama models best?',
        a: 'Aider and Cline offer the smoothest local Ollama setup, though reliable multi-file diffs still require strong 32B+ parameter coding models.',
      },
    ],
  },
  {
    slug: 'best-terminal-coding-harnesses',
    title: 'Best Terminal CLI Coding Harnesses (2026)',
    seoTitle: 'Best Terminal CLI Coding Harnesses | AgentHarnessRank',
    description: 'Engineering comparison of Claude Code, Codex CLI, Aider, Goose, and Sourcegraph Amp for Vim, tmux, and headless CI workflows.',
    category: 'Category Roundup',
    readTime: '6 min read',
    updatedAt: '2026-04-12',
    verdict: 'Terminal harnesses beat IDE forks whenever you work over SSH, live in Neovim/tmux, or run headless CI jobs. Claude Code leads on complex multi-file autonomy, Codex CLI leads on default OS sandboxing, and Aider leads on token efficiency.',
    compareModeUrl: '/#leaderboard?mode=terminal-cli&compare=claude-code,aider',
    featuredHarnesses: ['claude-code', 'openai-codex-cli', 'aider', 'sourcegraph-amp', 'goose'],
    recommendedPartnerSlug: 'anthropic-claude',
    tableHeaders: ['Terminal Harness', 'Core Strength', 'Primary Tradeoff'],
    tableRows: [
      { criterion: 'Claude Code', colA: 'Subagents + deep repo autonomy', colB: 'Anthropic model lock-in' },
      { criterion: 'OpenAI Codex CLI', colA: 'Native Seatbelt/Landlock sandbox', colB: 'Smaller plugin ecosystem' },
      { criterion: 'Aider', colA: 'Lowest token burn + atomic git', colB: 'Manual file selection, less autonomous' },
      { criterion: 'Sourcegraph Amp', colA: 'Shareable team threads + Oracle', colB: 'No BYOK, usage credit meter' },
      { criterion: 'Goose', colA: 'MCP-first automation recipes', colB: 'Less specialized for giant refactors' },
    ],
    sections: [
      {
        heading: '1. Why Senior Engineers Are Moving Back to the Terminal',
        paragraphs: [
          'Modern coding models spend more time running tests, reading stack traces, checking git diffs, and invoking build tools than typing characters at a cursor. Terminal harnesses expose those Unix primitives directly with zero UI glue, compose cleanly inside tmux panes, and run identically inside GitHub Actions.',
        ],
      },
      {
        heading: '2. Pairing a Terminal Harness with Your Existing Editor',
        paragraphs: [
          'You do not have to choose between an IDE and a CLI. The highest-impact setup for many teams is running Neovim, JetBrains, or stock VS Code for manual reading and review while letting Claude Code or Codex CLI execute test-driven loops in an adjacent terminal pane.',
        ],
      },
    ],
    skipWhen: [
      'Skip terminal-only harnesses if you strongly prefer clicking accept/reject hunks inline inside a graphical diff editor.',
    ],
    faqs: [
      {
        q: 'Can terminal coding harnesses run inside GitHub Actions or GitLab CI?',
        a: 'Yes. Claude Code (-p headless mode), Codex CLI, Aider (--message), and Goose all support non-interactive flags suitable for CI linting, release notes, and automated test fixes.',
      },
    ],
  },
  {
    slug: 'agent-harness-sandboxing-guide',
    title: 'AI Agent Harness Sandboxing Guide (2026)',
    seoTitle: 'AI Agent Harness Sandboxing Guide | AgentHarnessRank',
    description: 'How to isolate AI coding agents: comparing prompt allowlists, Seatbelt/Landlock OS sandboxes, Docker, and Firecracker microVMs.',
    category: 'Architecture Guide',
    readTime: '7 min read',
    updatedAt: '2026-04-12',
    verdict: 'Interactive prompt allowlists are acceptable only for trusted local repos with human review. Any unattended run, untrusted PR review, or multi-agent cloud job requires kernel isolation—ideally Firecracker microVMs (E2B) or ephemeral cloud workspaces (Daytona/Modal).',
    compareModeUrl: '/#leaderboard?mode=multi-agent-cloud&compare=openhands,swe-agent',
    featuredHarnesses: ['openai-codex-cli', 'openhands', 'swe-agent', 'devin'],
    recommendedPartnerSlug: 'e2b-sandboxes',
    tableHeaders: ['Isolation Tier', 'Security Boundary', 'Best Use Case'],
    tableRows: [
      { criterion: 'Tier 1: Prompt Allowlist', colA: 'User confirmation on host OS', colB: 'Trusted solo repos (Claude Code, Cline)' },
      { criterion: 'Tier 2: OS Kernel Sandbox', colA: 'Seatbelt / Landlock + no network', colB: 'Daily local dev with low latency (Codex CLI)' },
      { criterion: 'Tier 3: Docker Container', colA: 'Shared kernel namespaces', colB: 'Reproducible CI builds & local OpenHands' },
      { criterion: 'Tier 4: Firecracker microVM', colA: 'Dedicated kernel per session', colB: 'Untrusted code & multi-tenant cloud (E2B, Modal)' },
    ],
    sections: [
      {
        heading: '1. The Real Threat Model for Coding Agents',
        paragraphs: [
          'Coding agents do not need to be malicious to cause damage. Prompt injection hidden inside a third-party npm README, a careless rm -rf command, or a debug script that prints ~/.aws/credentials into a log file can turn a routine task into an incident.',
          'Good harness architecture assumes the LLM will eventually issue a bad shell command and restricts the blast radius before execution.',
        ],
      },
      {
        heading: '2. Why MicroVMs Beat Local Docker for Autonomous Fleets',
        paragraphs: [
          'Running 10 parallel agents on a developer laptop saturates CPU, collides on localhost ports, and risks shared host mounts. Cloud microVMs like E2B boot in under a second with a dedicated Linux kernel, clean network egress policies, and per-second teardown billing.',
        ],
        bullets: [
          'Never mount ~/.ssh or production .env files into an autonomous agent container.',
          'Block outbound network egress except allowlisted package registries during untrusted PR evaluation.',
          'Use short-lived scoped GitHub tokens that can open draft PRs but never push directly to main.',
        ],
      },
    ],
    skipWhen: [
      'Skip heavy cloud microVM orchestration if you are only editing personal static websites locally with human approval on every command.',
    ],
    faqs: [
      {
        q: 'Is Docker alone enough for untrusted third-party repositories?',
        a: 'Rootless Docker with dropped capabilities and disabled network egress is solid for internal repos, but multi-tenant or untrusted public code should run inside Firecracker microVMs (such as E2B) for kernel-level isolation.',
      },
    ],
  },
  {
    slug: 'coding-harness-cost-breakdown',
    title: 'AI Coding Harness Cost Breakdown: Seat vs BYOK',
    seoTitle: 'AI Coding Harness Cost Breakdown | AgentHarnessRank',
    description: 'Real monthly math comparing $15–$20 flat IDE seats, $100–$200 power plans, and BYOK API token burn across 14 coding harnesses.',
    category: 'Cost Analysis',
    readTime: '6 min read',
    updatedAt: '2026-04-12',
    verdict: 'Below 25 sessions/week, flat subscriptions ($15–$20/mo on Windsurf, Cursor, or Claude Pro) almost always beat raw API billing. Above 50 heavy sessions/week, disciplined BYOK harnesses (Aider or Roo Code with prompt caching and model routing) prevent runaway overage bills.',
    compareModeUrl: '/#leaderboard?mode=all&compare=aider,cursor-agent',
    featuredHarnesses: ['aider', 'cursor-agent', 'claude-code', 'cline', 'devin'],
    recommendedPartnerSlug: 'openrouter-api',
    tableHeaders: ['Usage Profile', 'Flat Subscription Path', 'BYOK API Path (with Caching)'],
    tableRows: [
      { criterion: 'Light (10–15 sessions/wk)', colA: '$15–$20/mo (Windsurf / Cursor)', colB: '$12–$35/mo (Aider / Cline)', winner: 'Flat Sub' },
      { criterion: 'Daily Dev (25–35 sessions/wk)', colA: '$20–$60/mo (with light overage)', colB: '$40–$95/mo (Balanced tier)', winner: 'Flat Sub' },
      { criterion: 'Heavy Refactor (60+ sessions/wk)', colA: '$100–$200/mo (Max / Ultra)', colB: '$65–$160/mo (Routed models)', winner: 'Routed BYOK' },
      { criterion: 'Autonomous Cloud Fleet', colA: '$500+/mo (Devin ACUs)', colB: '$120–$300/mo (OpenHands + E2B)', winner: 'Self-Hosted OSS' },
    ],
    sections: [
      {
        heading: '1. Why Harness Architecture Drives Token Burn More Than Model Price',
        paragraphs: [
          'Two harnesses calling the exact same Claude Sonnet API can produce a 3x difference in monthly spend. Harnesses that resend 80,000 tokens of raw terminal output on every retry burn cash exponentially, while harnesses using tree-sitter maps (Aider), Boomerang subtasks (Roo Code), or automatic compaction (Claude Code) keep input context flat.',
        ],
      },
      {
        heading: '2. Three Proven Ways to Cut Monthly Spend by 50%',
        paragraphs: [
          'Before downgrading your primary model, fix your harness hygiene. Most teams cut their monthly AI coding bill in half without losing code quality by applying three simple rules:',
        ],
        bullets: [
          'Start a new session thread immediately after each merged PR or completed feature.',
          'Route planning and gnarly debugging to frontier models, but execute boilerplate and unit tests on budget models via OpenRouter.',
          'Verify that prompt caching is active on your provider; uncached multi-turn loops pay 5x–10x more on repeated repo context.',
        ],
      },
    ],
    skipWhen: [
      'Skip aggressive token micro-optimization if your team spends under $40/engineer/month—engineering hours cost far more than $20 in saved API tokens.',
    ],
    faqs: [
      {
        q: 'Why do autonomous cloud agents like Devin cost more per task than CLI tools?',
        a: 'Autonomous cloud agents run longer self-correction loops, browser inspections, and hosted Linux VMs, bundling both inference and compute into each Agent Compute Unit.',
      },
    ],
  },
  {
    slug: 'what-is-an-agent-harness',
    title: 'What Is an AI Agent Harness? Architecture Explained',
    seoTitle: 'What Is an AI Agent Harness? | AgentHarnessRank',
    description: 'Clear engineering breakdown of an AI agent harness: context assembly, tool loops, sandboxing, compaction, and why it beats raw chat.',
    category: 'Architecture Guide',
    readTime: '5 min read',
    updatedAt: '2026-04-12',
    verdict: 'An AI agent harness is the deterministic software runtime wrapped around an LLM—managing context retrieval, file diffing, shell/browser tool execution, permission sandboxes, and error recovery loops. The same model performs dramatically better inside a well-engineered harness.',
    compareModeUrl: '/#leaderboard?mode=all&compare=claude-code,openhands',
    featuredHarnesses: ['claude-code', 'openhands', 'swe-agent', 'cursor-agent'],
    recommendedPartnerSlug: 'daytona-dev',
    tableHeaders: ['Harness Layer', 'What It Controls', 'Failure Mode If Weak'],
    tableRows: [
      { criterion: '1. Context Assembly', colA: 'Repo maps, ripgrep, symbol indexes', colB: 'Hallucinated imports & stale APIs' },
      { criterion: '2. Edit & Diff Engine', colA: 'Search/replace patches, AST checks', colB: 'Broken syntax or truncated files' },
      { criterion: '3. Execution Sandbox', colA: 'Seatbelt, Docker, Firecracker VMs', colB: 'Host damage or leaked secrets' },
      { criterion: '4. Loop & Compaction', colA: 'Subagents, test-fix retries, budgets', colB: 'Infinite loops & runaway bills' },
    ],
    sections: [
      {
        heading: '1. Model Weights Are Only Half the Equation',
        paragraphs: [
          'Pasting code into a web chat window gives you raw model weights with zero feedback loop. An agent harness turns that stateless text predictor into an iterative engineering loop: read files, propose a structured patch, run the compiler and test suite, inspect the exact failure line, and retry until green.',
        ],
      },
      {
        heading: '2. The 4-Pillar Evaluation Model Used on AgentHarnessRank',
        paragraphs: [
          'Because vendor-published benchmark decimals shift with every prompt tweak and hidden test split, AgentHarnessRank evaluates harnesses on four durable architectural pillars: Context Management (30%), Tool & Sandbox Safety (25%), Model Portability (25%), and Cost Predictability (20%).',
        ],
      },
    ],
    skipWhen: [
      'Skip complex multi-agent harnesses for one-off SQL queries or isolated regex questions—a standard chat window answers faster with zero setup.',
    ],
    faqs: [
      {
        q: 'Is an agent harness the same thing as an agent framework like LangGraph?',
        a: 'No. Frameworks like LangGraph or CrewAI are libraries for building custom workflows. An agent harness (Claude Code, Cursor, OpenHands, Aider) is a finished execution environment with opinionated file editors, shell tools, and sandboxing ready for software engineering.',
      },
    ],
  },
];

export const BENCHMARK_BY_SLUG: Record<string, BenchmarkGuide> = Object.fromEntries(
  BENCHMARK_GUIDES.map((g) => [g.slug, g]),
);
