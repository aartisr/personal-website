import type { Data } from '@puckeditor/core';
import { PAGE_DEFINITIONS } from './pageDefinitions';
import type { PuckPageId, StoredPuckPages } from './types';
import { sectionDefaults } from './sections';

export const PUCK_STORAGE_KEY = 'aarti-puck-pages-v1';
const PORTFOLIO_LAYOUT_VERSION = 'cognitive-v1';
const CURATED_PORTFOLIO_BLOCKS = new Set(['HeroSection', 'FeaturedResearchSection', 'MethodologySection', 'ResearchPortfolioOverview', 'PortfolioFooter', 'EditableTextSection']);

export function defaultPuckData(page: PuckPageId): Data {
  const root = page === 'portfolio' ? { layoutVersion: PORTFOLIO_LAYOUT_VERSION } as unknown as Data['root'] : {};
  return { content: PAGE_DEFINITIONS[page].blocks.map((type, index) => ({ type, props: { id: `${page}-${type}-${index}`, ...sectionDefaults(type.replace(/([A-Z])/g, ' $1').trim()) } })), root };
}

function readRawPages(): StoredPuckPages {
  try {
    const raw = localStorage.getItem(PUCK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function migratePageData(page: PuckPageId, data: Data): Data {
  const content = Array.isArray(data.content) ? data.content : [];
  const existingTypes = new Set(content.map((block) => block.type));
  const missingBlocks = PAGE_DEFINITIONS[page].blocks.filter((type) => !existingTypes.has(type)).map((type, index) => ({ type, props: { id: `${page}-${type}-migrated-${index}`, ...sectionDefaults(type.replace(/([A-Z])/g, ' $1').trim()) } }));
  const root = data.root as unknown as Record<string, unknown>;
  const isLegacyPortfolio = page === 'portfolio' && root.layoutVersion !== PORTFOLIO_LAYOUT_VERSION;
  const curatedContent = isLegacyPortfolio
    ? content.map((block) => CURATED_PORTFOLIO_BLOCKS.has(block.type) ? block : { ...block, props: { ...block.props, visible: false } })
    : content;
  const nextData = missingBlocks.length ? { ...data, content: [...curatedContent, ...missingBlocks] } : { ...data, content: curatedContent };
  return page === 'portfolio' ? { ...nextData, root: { ...root, layoutVersion: PORTFOLIO_LAYOUT_VERSION } as unknown as Data['root'] } : nextData;
}

export function loadPageData(page: PuckPageId): Data {
  const saved = readRawPages()[page];
  return migratePageData(page, saved ?? defaultPuckData(page));
}

export function loadAllPages(): StoredPuckPages {
  const saved = readRawPages();
  return Object.fromEntries((Object.keys(PAGE_DEFINITIONS) as PuckPageId[]).map((page) => [page, migratePageData(page, saved[page] ?? defaultPuckData(page))]));
}

export function savePageData(page: PuckPageId, data: Data) {
  const pages = readRawPages();
  localStorage.setItem(PUCK_STORAGE_KEY, JSON.stringify({ ...pages, [page]: data }));
}
