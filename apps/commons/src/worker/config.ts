// Everything this app knows about the world, in one module (the ADR-0021 shape: hostnames and
// deployment specifics live at the app layer, never inside a reusable package).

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
  return { chainId, network, contracts, delegationManager, agentNameRegistry };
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
   *
   * On Cloudflare, a Worker cannot fetch a sibling `*.workers.dev` URL on the same account over
   * the public internet (error 1042). If you deploy alongside the rails, bind them instead:
   *
   *   [[services]]
   *   binding = "A2A"
   *   service = "imb-runtime"
   *
   * Cross-account deploys use the public URL and need nothing here.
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
  // Fail LOUDLY and once, at the top, rather than letting an unsealed cookie or an unregistered
  // client_id surface as a confusing 401 later. A missing secret is a deploy step, not a runtime
  // condition to degrade around.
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
    // A service binding when one is configured; the public URL otherwise. Selected here, once,
    // rather than tried-then-fallen-back-from at each call site.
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

/**
 * Where a person goes to complete each ceremony this app cannot perform.
 *
 * These are not interchangeable, and getting them wrong sends somebody to a page that cannot fix
 * what they are looking at — which is worse than showing no link at all.
 *
 * `enableStorage` → `/enable-messaging`, despite the name. That page force-provisions the two
 * grants the vault path needs — the interactions grant and the inbox-delivery grant — for the
 * person AND every organization they steward. It takes `?return=` (must be a registered relying
 * origin) and `?org=` to include a specific organization. It is the answer to
 * `no interactions grant`.
 *
 * `approveMessaging` → `/approve-messaging?to=<address>`. The outbound messaging WIRE is a
 * different artifact, and its ceremony is per-counterparty: the person approves a named
 * recipient, once, with a credential that does not exist on this origin. Home runs that
 * signature and returns here — not the inbox.
 */
export const homeCeremonyUrls = (
  homeOrigin: string,
  ctx: { returnTo?: string; org?: string; app?: string; homeSession?: string; recipient?: string; recipientName?: string } = {},
) => {
  /**
   * The `#session=` handoff the Home accepts (`src/context/session.tsx`).
   *
   * A FRAGMENT, not a query parameter — it never reaches a server, a referrer, or an access log.
   * Appended only when this app actually holds a Home session for the person, which today means
   * they signed in through the shared test identities; every other route leaves them signed in at
   * their Home already.
   */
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
    approveMessaging: (() => {
      const u = new URL('/approve-messaging', homeOrigin);
      if (ctx.recipient) u.searchParams.set('to', ctx.recipient);
      if (ctx.recipientName) u.searchParams.set('n', ctx.recipientName);
      if (ctx.returnTo) u.searchParams.set('return', ctx.returnTo);
      return u.toString() + handoff;
    })(),
    organizations: `${homeOrigin}/organizations${handoff}`,
    connectedApps: `${homeOrigin}/apps${handoff}`,
    /** Let this app read the person's inbox — a scoped, read-only grant, not the connect itself. */
    approveInboxRead: (() => {
      const u = new URL('/approve-inbox-read', homeOrigin);
      u.searchParams.set('app', ctx.app ?? 'commons-app');
      if (ctx.returnTo) u.searchParams.set('return', ctx.returnTo);
      return u.toString() + handoff;
    })(),
    /**
     * Where an invitation is actually issued.
     *
     * An invite must carry a member-access grant signed by the ORGANIZATION, or the invitee gets a
     * home the org then refuses to admit. Producing that signature takes the org's custody, reached
     * through the steward's credential — a Home session. A relying app authenticates AS the person
     * and holds no custody, so it cannot mint one and should not pretend to.
     */
    // Members is the live invite surface. `/invite` 308'd there and dropped `return`/`app`,
    // so the invitee joined the org and stayed on Home. This path keeps those params.
    inviteToOrg: (org: string): string => withCtx(`/org/${org.toLowerCase()}/members`),
    /** End the Home session (and, from there, this app's cookie) then return here. */
    logout: withCtx('/logout'),
  };
};
