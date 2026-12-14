/**
 * Line diagrams drawn in the site palette. Coordinates are in viewBox units.
 * `mine: true` outlines a node or edge in the accent color: the part Juan Carlos built.
 * `mine: 'partial'` uses a dashed accent outline: shared ownership.
 */
import type { Lang } from '../i18n';

type L = string | Record<Lang, string>;

export interface DNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: L;
  sub?: L;
  mine?: boolean | 'partial';
  actor?: boolean;
}

export interface DEdge {
  from: string;
  to: string;
  label?: L;
  both?: boolean;
  mine?: boolean;
  /** Force direction of the connection. */
  dir?: 'h' | 'v';
}

export interface DGroup {
  x: number;
  y: number;
  w: number;
  h: number;
  label: L;
}

export interface DiagramSpec {
  w: number;
  h: number;
  font: number;
  nodes: DNode[];
  edges: DEdge[];
  groups?: DGroup[];
}

export const diagrams: Record<string, { full: DiagramSpec; card: DiagramSpec }> = {
  'data-spaces': {
    full: {
      w: 960,
      h: 420,
      font: 15,
      groups: [{ x: 320, y: 236, w: 620, h: 160, label: { en: 'Data space', es: 'Espacio de datos' } }],
      nodes: [
        { id: 'user', x: 20, y: 56, w: 180, h: 76, label: { en: 'Data owner', es: 'Dueño del dato' }, sub: { en: 'non-technical user', es: 'usuario no técnico' }, actor: true },
        { id: 'gw', x: 260, y: 56, w: 180, h: 76, label: 'Traefik + Authelia', sub: { en: 'routing · SSO', es: 'enrutado · SSO' } },
        { id: 'ui', x: 500, y: 56, w: 180, h: 76, label: { en: 'Platform UI', es: 'Interfaz' }, sub: 'web app', mine: true },
        { id: 'ms', x: 740, y: 56, w: 200, h: 76, label: { en: 'Microservices', es: 'Microservicios' }, sub: 'REST · Java', mine: true },
        { id: 'edc', x: 740, y: 280, w: 200, h: 76, label: { en: 'Connector', es: 'Conector' }, sub: { en: 'our participant', es: 'nuestro participante' }, mine: 'partial' },
        { id: 'peers', x: 350, y: 280, w: 200, h: 76, label: { en: 'Other participants', es: 'Otros participantes' }, sub: { en: 'their connectors', es: 'sus conectores' } },
      ],
      edges: [
        { from: 'user', to: 'gw' },
        { from: 'gw', to: 'ui' },
        { from: 'ui', to: 'ms', mine: true },
        { from: 'ms', to: 'edc', dir: 'v', mine: true },
        { from: 'edc', to: 'peers', both: true, label: { en: 'contracts · transfer', es: 'contratos · transferencia' } },
      ],
    },
    card: {
      w: 480,
      h: 300,
      font: 19,
      nodes: [
        { id: 'ui', x: 30, y: 40, w: 190, h: 70, label: { en: 'Platform UI', es: 'Interfaz' }, mine: true },
        { id: 'ms', x: 260, y: 40, w: 190, h: 70, label: { en: 'Services', es: 'Servicios' }, mine: true },
        { id: 'edc', x: 260, y: 190, w: 190, h: 70, label: { en: 'Connector', es: 'Conector' }, mine: 'partial' },
        { id: 'peers', x: 30, y: 190, w: 190, h: 70, label: { en: 'Partners', es: 'Socios' } },
      ],
      edges: [
        { from: 'ui', to: 'ms', mine: true },
        { from: 'ms', to: 'edc', dir: 'v', mine: true },
        { from: 'edc', to: 'peers', both: true },
      ],
    },
  },

  'llm-extractor': {
    full: {
      w: 960,
      h: 400,
      font: 15,
      groups: [{ x: 250, y: 36, w: 470, h: 340, label: { en: 'Platform deployment', es: 'Despliegue en la plataforma' } }],
      nodes: [
        { id: 'up', x: 20, y: 90, w: 180, h: 76, label: { en: 'Dataset upload', es: 'Subida de datos' }, sub: { en: 'tables · documents', es: 'tablas · documentos' }, actor: true },
        { id: 'ext', x: 280, y: 90, w: 180, h: 76, label: { en: 'LLM extractor', es: 'Extractor LLM' }, sub: { en: 'proposes metadata', es: 'propone metadatos' } },
        { id: 'rev', x: 510, y: 90, w: 180, h: 76, label: { en: 'Review UI', es: 'Revisión' }, sub: { en: 'accept · correct', es: 'aceptar · corregir' }, mine: true },
        { id: 'cat', x: 770, y: 90, w: 170, h: 76, label: { en: 'Catalog', es: 'Catálogo' }, sub: { en: 'data space', es: 'espacio de datos' } },
        { id: 'model', x: 280, y: 260, w: 180, h: 76, label: { en: 'Fine-tuned LLM', es: 'LLM ajustado' }, sub: { en: 'low latency · multimodal', es: 'baja latencia · multimodal' } },
        { id: 'gw', x: 510, y: 260, w: 180, h: 76, label: 'Traefik + Authelia', sub: { en: 'deploy · SSO', es: 'despliegue · SSO' }, mine: true },
      ],
      edges: [
        { from: 'up', to: 'ext', mine: true, label: { en: 'integration', es: 'integración' } },
        { from: 'ext', to: 'rev', mine: true },
        { from: 'rev', to: 'cat', mine: true, label: { en: 'approved', es: 'aprobado' } },
        { from: 'ext', to: 'model', dir: 'v', both: true },
        { from: 'gw', to: 'rev', dir: 'v' },
      ],
    },
    card: {
      w: 480,
      h: 300,
      font: 18,
      nodes: [
        { id: 'up', x: 20, y: 50, w: 130, h: 66, label: { en: 'Upload', es: 'Subida' } },
        { id: 'ext', x: 175, y: 50, w: 130, h: 66, label: 'LLM' },
        { id: 'rev', x: 330, y: 50, w: 130, h: 66, label: { en: 'Review', es: 'Revisión' }, mine: true },
        { id: 'cat', x: 330, y: 190, w: 130, h: 66, label: { en: 'Catalog', es: 'Catálogo' } },
      ],
      edges: [
        { from: 'up', to: 'ext' },
        { from: 'ext', to: 'rev', mine: true },
        { from: 'rev', to: 'cat', dir: 'v', mine: true },
      ],
    },
  },

  'disaster-recovery': {
    full: {
      w: 960,
      h: 400,
      font: 15,
      groups: [
        { x: 20, y: 36, w: 360, h: 340, label: 'On-premise' },
        { x: 580, y: 36, w: 360, h: 340, label: 'AWS' },
      ],
      nodes: [
        { id: 'svc', x: 60, y: 96, w: 280, h: 80, label: { en: 'Platform services', es: 'Servicios' }, sub: { en: 'UI · APIs · connectors', es: 'interfaz · APIs · conectores' } },
        { id: 'data', x: 60, y: 252, w: 280, h: 80, label: { en: 'Data stores', es: 'Almacenamiento' }, sub: { en: 'databases · files', es: 'bases de datos · ficheros' } },
        { id: 'dr', x: 620, y: 96, w: 280, h: 80, label: { en: 'Recovery environment', es: 'Entorno de recuperación' }, sub: { en: 'can take over', es: 'puede tomar el relevo' }, mine: true },
        { id: 'bk', x: 620, y: 252, w: 280, h: 80, label: { en: 'Backups', es: 'Copias de seguridad' }, sub: { en: 'off-site copy', es: 'copia externa' }, mine: true },
      ],
      edges: [
        { from: 'svc', to: 'dr', both: true, mine: true, label: { en: 'secure tunnel', es: 'túnel seguro' } },
        { from: 'data', to: 'bk', mine: true, label: { en: 'backups', es: 'copias' } },
        { from: 'dr', to: 'bk', dir: 'v' },
        { from: 'svc', to: 'data', dir: 'v' },
      ],
    },
    card: {
      w: 480,
      h: 300,
      font: 19,
      nodes: [
        { id: 'op', x: 20, y: 110, w: 160, h: 80, label: 'On-prem' },
        { id: 'aws', x: 300, y: 110, w: 160, h: 80, label: 'AWS', mine: true },
      ],
      edges: [{ from: 'op', to: 'aws', both: true, mine: true, label: { en: 'tunnel', es: 'túnel' } }],
    },
  },

  titan: {
    full: {
      w: 960,
      h: 420,
      font: 15,
      groups: [{ x: 230, y: 36, w: 490, h: 360, label: 'TITAN' }],
      nodes: [
        { id: 'user', x: 20, y: 90, w: 180, h: 76, label: { en: 'Researcher', es: 'Investigador' }, sub: { en: 'no data engineering', es: 'sin ingeniería de datos' }, actor: true },
        { id: 'ui', x: 260, y: 90, w: 200, h: 76, label: { en: 'Workflow editor', es: 'Editor de flujos' }, sub: { en: 'improved with the team', es: 'mejorado con el equipo' }, mine: 'partial' },
        { id: 'comps', x: 260, y: 280, w: 200, h: 76, label: { en: 'Components', es: 'Componentes' }, sub: { en: 'BIGOWL · optimized', es: 'BIGOWL · optimizados' }, mine: true },
        { id: 'orch', x: 500, y: 90, w: 190, h: 76, label: 'DRAMA', sub: { en: 'orchestrator', es: 'orquestador' } },
        { id: 'spark', x: 500, y: 280, w: 190, h: 76, label: 'Apache Spark', sub: { en: 'Big Data cluster', es: 'clúster Big Data' } },
        { id: 'ds', x: 770, y: 185, w: 170, h: 76, label: { en: 'Data space', es: 'Espacio de datos' }, sub: { en: 'our platform', es: 'nuestra plataforma' } },
      ],
      edges: [
        { from: 'user', to: 'ui' },
        { from: 'ui', to: 'comps', dir: 'v', both: true },
        { from: 'ui', to: 'orch', label: { en: 'run', es: 'ejecutar' } },
        { from: 'orch', to: 'spark', dir: 'v' },
        { from: 'orch', to: 'ds', both: true, mine: true, dir: 'h', label: { en: 'interop', es: 'interop.' } },
      ],
    },
    card: {
      w: 480,
      h: 300,
      font: 18,
      nodes: [
        { id: 'ui', x: 30, y: 50, w: 190, h: 66, label: 'Editor', mine: 'partial' },
        { id: 'orch', x: 260, y: 50, w: 190, h: 66, label: 'DRAMA' },
        { id: 'comps', x: 30, y: 190, w: 190, h: 66, label: { en: 'Components', es: 'Componentes' }, mine: true },
        { id: 'ds', x: 260, y: 190, w: 190, h: 66, label: { en: 'Data space', es: 'Esp. de datos' }, mine: true },
      ],
      edges: [
        { from: 'ui', to: 'orch' },
        { from: 'ui', to: 'comps', dir: 'v', both: true },
        { from: 'orch', to: 'ds', dir: 'v', both: true, mine: true },
      ],
    },
  },
};
