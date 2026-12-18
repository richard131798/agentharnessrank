import type { McpToolDef } from '@mf/core/mcp';
import {
  HARNESSES,
  HARNESS_BY_SLUG,
  computeFourPillarScore,
  estimateMonthlyCost,
  type ModelTier,
} from '../data/harnesses';
import { SITE } from '../config/site';

export const SITE_MCP_QUERIES: string[] = [
  `Compare Claude Code vs OpenAI Codex CLI on ${SITE.name}`,
  `Estimate monthly coding harness cost for 30 sessions per week on ${SITE.name}`,
  `Look up sandbox isolation and model portability for OpenHands, Cursor Agent, or Aider`,
];

function findHarness(query: string) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return null;
  if (HARNESS_BY_SLUG[q]) return HARNESS_BY_SLUG[q];
  return (
    HARNESSES.find(
      (h) =>
        h.slug === q ||
        h.name.toLowerCase() === q ||
        h.shortName.toLowerCase() === q ||
        h.name.toLowerCase().includes(q),
    ) || null
  );
}

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'lookup_agent_harness',
    description:
      'Look up verified architectural specs, sandbox isolation, license, model portability, pricing model, strengths, and skip conditions for any of the 14 AI coding & agent harnesses.',
    inputSchema: {
      type: 'object',
      properties: {
        harness: {
          type: 'string',
          description:
            'Harness slug or name (e.g., "claude-code", "openai-codex-cli", "cursor-agent", "openhands", "aider", "windsurf-cascade", "cline", "roo-code", "goose", "swe-agent", "devin", "augment-code", "sourcegraph-amp", "google-antigravity").',
        },
      },
      required: ['harness'],
    },
    handler: async (args) => {
      const h = findHarness(String(args?.harness || ''));
      if (!h) {
        return {
          error: 'Harness not found',
          availableSlugs: HARNESSES.map((item) => item.slug),
        };
      }
      return {
        slug: h.slug,
        name: h.name,
        maker: h.maker,
        category: h.categoryLabel,
        openSource: h.openSource,
        license: h.license,
        modelLock: h.modelLock,
        modelPortability: h.modelPortabilityLabel,
        sandboxType: h.sandboxType,
        pricingModel: h.pricingModel,
        fourPillarScore: computeFourPillarScore(h.pillars),
        pillars: h.pillars,
        strengths: h.strengths,
        tradeoffs: h.tradeoffs,
        bestFor: h.bestFor,
        skipWhen: h.skipWhen,
        url: `${SITE.url}/harnesses/${h.slug}/`,
      };
    },
  },
  {
    name: 'compare_two_harnesses',
    description:
      'Compare two AI coding & agent harnesses side-by-side on category, license, sandbox boundary, model portability, 4-pillar architectural ratings, and tradeoffs.',
    inputSchema: {
      type: 'object',
      properties: {
        harnessA: { type: 'string', description: 'First harness slug or name (e.g., "claude-code").' },
        harnessB: { type: 'string', description: 'Second harness slug or name (e.g., "openai-codex-cli").' },
      },
      required: ['harnessA', 'harnessB'],
    },
    handler: async (args) => {
      const a = findHarness(String(args?.harnessA || ''));
      const b = findHarness(String(args?.harnessB || ''));
      if (!a || !b) {
        return {
          error: 'One or both harnesses not found',
          availableSlugs: HARNESSES.map((item) => item.slug),
        };
      }
      return {
        compareUrl: `${SITE.url}/#leaderboard?compare=${encodeURIComponent(a.slug)},${encodeURIComponent(b.slug)}`,
        harnessA: {
          name: a.name,
          category: a.categoryLabel,
          license: a.license,
          sandboxType: a.sandboxType,
          modelPortability: a.modelPortabilityLabel,
          fourPillarScore: computeFourPillarScore(a.pillars),
          pillars: a.pillars,
          bestFor: a.bestFor,
          skipWhen: a.skipWhen,
        },
        harnessB: {
          name: b.name,
          category: b.categoryLabel,
          license: b.license,
          sandboxType: b.sandboxType,
          modelPortability: b.modelPortabilityLabel,
          fourPillarScore: computeFourPillarScore(b.pillars),
          pillars: b.pillars,
          bestFor: b.bestFor,
          skipWhen: b.skipWhen,
        },
      };
    },
  },
  {
    name: 'estimate_harness_cost',
    description:
      'Estimate monthly fixed seat cost plus variable API token spend for an AI coding harness given weekly session count and model tier.',
    inputSchema: {
      type: 'object',
      properties: {
        harness: { type: 'string', description: 'Harness slug or name (e.g., "aider", "cursor-agent", "openhands").' },
        sessionsPerWeek: { type: 'number', description: 'Number of coding sessions per week (5 to 100).' },
        modelTier: {
          type: 'string',
          enum: ['budget', 'balanced', 'frontier'],
          description: 'Model cost tier: budget, balanced, or frontier.',
        },
      },
      required: ['harness'],
    },
    handler: async (args) => {
      const h = findHarness(String(args?.harness || ''));
      if (!h) {
        return {
          error: 'Harness not found',
          availableSlugs: HARNESSES.map((item) => item.slug),
        };
      }
      const spw = Math.max(5, Math.min(100, Number(args?.sessionsPerWeek || 25)));
      const rawTier = String(args?.modelTier || 'balanced');
      const tier: ModelTier = rawTier === 'budget' || rawTier === 'frontier' ? rawTier : 'balanced';
      const cost = estimateMonthlyCost(h, spw, tier);
      return {
        harness: h.name,
        slug: h.slug,
        sessionsPerWeek: spw,
        modelTier: tier,
        pricingModel: h.pricingModel,
        estimatedMonthlyFixedUsd: cost.fixedUsd,
        estimatedMonthlyApiUsd: cost.variableUsd,
        estimatedMonthlyTotalUsd: cost.totalUsd,
        methodologyNote: 'Estimates assume ~12 agent turns per session with prompt caching enabled where supported.',
        simulatorUrl: `${SITE.url}/#leaderboard?spw=${spw}&tier=${tier}`,
      };
    },
  },
];
