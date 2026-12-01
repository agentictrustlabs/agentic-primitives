// Everything this app knows about the world, in one module. Hostnames live here, never in
// packages/* (ADR-0021).

import baseSepolia from '@agenticprimitives/contracts/deployments-json/base-sepolia';
import faithchain from '@agenticprimitives/contracts/deployments-json/faithchain';
import hopechain from '@agenticprimitives/contracts/deployments-json/hopechain';
import type { Address } from '@agenticprimitives/types';
import { createHomeConnect, type HomeConnect } from '@starter/home-connect';
import { createInteractionsClient, type InteractionsClient } from '@starter/interactions-client';

import catalog from '../../../../catalog/contracts.json';

const networks = [
  { network: 'base-sepolia', deployments: baseSepolia },
  { network: 'faithchain', deployments: faithchain },
  { network: 'hopechain', deployments: hopechain },
].map(({ network, deployments }) => {
  const { chainId, delegationManager, agentNameRegistry } = deployments;
  const addresses: Record<string, unknown> = deployments;
  const contracts: Record<string, string> = {};
  for (const record of catalog.contracts) {
    const address = addresses[record.logicalName];
    if (record.chain === `eip155:${chainId}` && typeof address === 'string') {
      contracts[record.logicalName] = address;
    }
  }
  const records = catalog.contracts.filter((record) => record.chain === `eip155:${chainId}`);
  return { chainId, network, contracts, records, delegationManager, agentNameRegistry };
});

export function chainFor(chainId: string) {
  const chain = networks.find((entry) => entry.chainId === Number(chainId));
  if (!chain) throw new ConfigError('CHAIN_ID must select a network in the release catalog');
  return chain;
}

export interface Env {
  ASSETS: Fetcher;

  CLIENT_ID: string;
  REDIRECT_URI: string;
  HOME_ORIGIN: string;
  HOME_ZONE: string;
  DELEGATE: string;
  A2A_BASE: string;
  CHAIN_ID: string;

  /** Encrypts the session cookie. `wrangler secret put SESSION_SECRET`. */
  SESSION_SECRET?: string;

  /**
   * Optional Cloudflare service binding to the A2A Worker.
   * Same-account `*.workers.dev` fetches fail with error 1042 — bind instead.
   */
  A2A?: Fetcher;
}

export interface AppConfig {
  clientId: string;
  redirectUri: string;
  homeOrigin: string;
  a2aBase: string;
  chain: ReturnType<typeof chainFor>;
  connect: HomeConnect;
  interactions: InteractionsClient;
  sessionSecret: string;
}

export class ConfigError extends Error {}

export function buildConfig(env: Env): AppConfig {
  if (!env.SESSION_SECRET || env.SESSION_SECRET.length < 16) {
    throw new ConfigError(
      'SESSION_SECRET is unset or too short. Local: copy .dev.vars.example to .dev.vars. ' +
        'Deployed: wrangler secret put SESSION_SECRET',
    );
  }
  if (!env.CLIENT_ID || !env.REDIRECT_URI) {
    throw new ConfigError('CLIENT_ID and REDIRECT_URI are required — see docs/register-your-app.md');
  }

  const connect = createHomeConnect({
    clientId: env.CLIENT_ID,
    redirectUri: env.REDIRECT_URI,
    delegate: env.DELEGATE as Address,
    homeOrigin: env.HOME_ORIGIN,
    homeZone: env.HOME_ZONE,
  });

  const interactions = createInteractionsClient({
    a2aBase: env.A2A_BASE,
    ...(env.A2A ? { fetch: env.A2A.fetch.bind(env.A2A) } : {}),
  });

  return {
    clientId: env.CLIENT_ID,
    redirectUri: env.REDIRECT_URI,
    homeOrigin: env.HOME_ORIGIN,
    a2aBase: env.A2A_BASE,
    chain: chainFor(env.CHAIN_ID),
    connect,
    interactions,
    sessionSecret: env.SESSION_SECRET,
  };
}

export const homeCeremonyUrls = (
  homeOrigin: string,
  ctx: { returnTo?: string; org?: string; app?: string; homeSession?: string } = {},
) => {
  const handoff = ctx.homeSession ? `#session=${encodeURIComponent(ctx.homeSession)}` : '';
  const withCtx = (path: string): string => {
    const u = new URL(path, homeOrigin);
    if (ctx.returnTo) u.searchParams.set('return', ctx.returnTo);
    if (ctx.org) u.searchParams.set('org', ctx.org);
    if (ctx.app) u.searchParams.set('app', ctx.app);
    return u.toString() + handoff;
  };
  return {
    enableStorage: withCtx('/enable-messaging'),
    approveMessaging: `${homeOrigin}/messages${handoff}`,
    organizations: `${homeOrigin}/organizations${handoff}`,
    connectedApps: `${homeOrigin}/apps${handoff}`,
    inviteToOrg: (org: string): string => withCtx(`/org/${org.toLowerCase()}/members`),
  };
};
