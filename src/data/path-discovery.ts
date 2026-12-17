/**
 * Scene of the "Federated path discovery" artefact.
 *
 * The use case of the site after the third step of section 7, in a federation
 * with more domains. The client of A presents its certificate to receiver B,
 * whose floor is tau = (hybrid, 0). A has given Intermediate A and Issuing A
 * new hybrid keys, and its root is still traditional. From Intermediate A'
 * three candidates lead to B: a traditional bridge, which the floor prunes;
 * the post-quantum domain C, admissible but with two crossings; and the cross-certificate that
 * Intermediate B issued to Intermediate A', admissible with one crossing,
 * which the receiver prefers because it costs less. Crossings always link
 * intermediate CAs, so the root of A stays off the path.
 */

export type Zone = 'origin' | 'transit' | 'rp';
export type Side = 'left' | 'right';

export interface SceneNode {
  id: string;
  x: number;
  y: number;
  zone: Zone;
  side: Side;
  title: string;
  domain: string;
  role: string;
  alg: string;
  /** Status line typed once the node is reached. */
  status: string;
  kind: 'ca' | 'root' | 'ee';
  /** Shown but never reached by the discovery. */
  offPath?: boolean;
  rejected?: boolean;
  /** Admissible, but on the path the receiver does not prefer. */
  alternative?: boolean;
}

export const sceneNodes: SceneNode[] = [
  {
    id: 'ee',
    x: 96,
    y: 120,
    zone: 'origin',
    side: 'right',
    kind: 'ee',
    title: 'Client of A',
    domain: 'A',
    role: 'erp.ops.altair.example',
    alg: 'P-384 + ML-DSA-65',
    status: '',
  },
  {
    id: 'issuing',
    x: 318,
    y: 58,
    zone: 'origin',
    side: 'right',
    kind: 'ca',
    title: 'Issuing A′',
    domain: 'A',
    role: 'Client issuance',
    alg: 'P-384 + ML-DSA-65',
    status: '✓ (hybrid, 3) ⪰ τ',
  },
  {
    id: 'intA',
    x: 300,
    y: 132,
    zone: 'origin',
    side: 'left',
    kind: 'ca',
    title: 'Intermediate A′',
    domain: 'A',
    role: 'New hybrid key',
    alg: 'P-384 + ML-DSA-65',
    status: '✓ (hybrid, 3) ⪰ τ',
  },
  {
    id: 'rootA',
    x: 470,
    y: 154,
    zone: 'origin',
    side: 'right',
    kind: 'root',
    title: 'Root A',
    domain: 'A',
    role: 'Root, not migrated',
    alg: 'ECDSA P-384',
    status: 'not on the path',
    offPath: true,
  },
  {
    id: 'intC',
    x: 300,
    y: 324,
    zone: 'transit',
    side: 'left',
    kind: 'ca',
    title: 'Intermediate C',
    domain: 'C',
    role: 'Cross-certified by B',
    alg: 'ML-DSA-65',
    status: '✓ (post_quantum, 3) ⪰ τ',
    alternative: true,
  },
  {
    id: 'bridge',
    x: 500,
    y: 334,
    zone: 'transit',
    side: 'right',
    kind: 'ca',
    title: 'Bridge CA',
    domain: 'federation bridge',
    role: 'Bridges A′ and B',
    alg: 'ECDSA P-384',
    status: '✕ traditional, below τ',
    rejected: true,
  },
  {
    id: 'intB',
    x: 452,
    y: 498,
    zone: 'rp',
    side: 'right',
    kind: 'ca',
    title: 'Intermediate B',
    domain: 'B',
    role: 'Issues the cross-certificates',
    alg: 'P-384 + ML-DSA-65',
    status: '✓ (hybrid, 3) ⪰ τ',
  },
  {
    id: 'rootB',
    x: 230,
    y: 538,
    zone: 'rp',
    side: 'left',
    kind: 'root',
    title: 'Root B',
    domain: 'B',
    role: 'Trust anchor',
    alg: 'P-384 + ML-DSA-65',
    status: '✓ anchor of B',
  },
];

/** The selected path, drawn segment by segment from the certificate up. */
export const pathEdges: [string, string][] = [
  ['ee', 'issuing'],
  ['issuing', 'intA'],
  ['intA', 'intB'],
  ['intB', 'rootB'],
];

/** An admissible path the receiver does not prefer: it crosses one boundary more. */
export const altEdges: [string, string][] = [
  ['intA', 'intC'],
  ['intC', 'intB'],
];

/** The candidates in the order the discovery finds them, drawn thin; once
 *  both admissible paths are known, the preferred one is drawn over them. */
export const candEdges: [string, string][] = [
  ['ee', 'issuing'],
  ['issuing', 'intA'],
  ['intA', 'intC'],
  ['intC', 'intB'],
  ['intA', 'intB'],
  ['intB', 'rootB'],
];

/** Every certificate relation in the scene, drawn faintly from the start. */
export const latentEdges: [string, string][] = [
  ['ee', 'issuing'],
  ['issuing', 'intA'],
  ['intA', 'rootA'],
  ['intA', 'intC'],
  ['intA', 'bridge'],
  ['intA', 'intB'],
  ['bridge', 'intB'],
  ['intC', 'intB'],
  ['intB', 'rootB'],
];

/** The candidate that the floor drops. */
export const rejectedEdge: [string, string] = ['intA', 'bridge'];

/** Which edges cross a domain boundary: they are cross-certificates. */
export const crossEdges: [string, string][] = [
  ['intA', 'intB'],
  ['intA', 'intC'],
  ['intC', 'intB'],
  ['intA', 'bridge'],
  ['bridge', 'intB'],
];

/** The stage of each domain, as in Table 7: A traditional, B hybrid, C post-quantum. */
export type Stage = 'traditional' | 'hybrid' | 'post_quantum';

export const zones: { id: Zone; y: number; h: number; title: string; sub: string; stage: Stage }[] = [
  {
    id: 'origin',
    y: 16,
    h: 214,
    title: 'DOMAIN A · altair.example',
    sub: 'Migrating · root still traditional',
    stage: 'traditional',
  },
  {
    id: 'transit',
    y: 246,
    h: 176,
    title: 'OTHER DOMAINS · C ‥',
    sub: 'C post-quantum · more of the federation',
    stage: 'post_quantum',
  },
  {
    id: 'rp',
    y: 438,
    h: 186,
    title: 'RECEIVER · DOMAIN B',
    sub: 'Floor τ = (hybrid, 0) · validator',
    stage: 'hybrid',
  },
];

/* ── Narrow scene, for phones ──────────────────────────────────────────
   Same nodes and edges, laid out in 360 units. Labels keep the title, the
   algorithm and the status; the zones already say the domain. */

export type Place = 'left' | 'right' | 'below' | 'above';

export const narrowLayout: Record<string, { x: number; y: number; place: Place; status?: string }> = {
  ee: { x: 84, y: 100, place: 'below' },
  issuing: { x: 200, y: 70, place: 'right' },
  intA: { x: 200, y: 150, place: 'left' },
  rootA: { x: 320, y: 140, place: 'below' },
  intC: { x: 160, y: 300, place: 'left', status: '✓ (post_quantum, 3)' },
  bridge: { x: 306, y: 298, place: 'below' },
  intB: { x: 200, y: 474, place: 'left' },
  rootB: { x: 300, y: 544, place: 'below' },
};

/** Latent edges left out of the narrow scene, where they would cross labels. */
export const narrowSkip: [string, string][] = [['bridge', 'intB']];

export const narrowZones: { id: Zone; y: number; h: number; title: string; sub: string; stage: Stage }[] = [
  { id: 'origin', y: 8, h: 214, title: 'DOMAIN A', sub: 'migrating · root traditional', stage: 'traditional' },
  { id: 'transit', y: 230, h: 164, title: 'OTHER DOMAINS', sub: 'C post-quantum ‥', stage: 'post_quantum' },
  { id: 'rp', y: 402, h: 214, title: 'RECEIVER B', sub: 'τ = (hybrid, 0)', stage: 'hybrid' },
];
