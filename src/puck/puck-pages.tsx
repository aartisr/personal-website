import React, { useMemo, useState } from 'react';
import { Puck, Render, type Data } from '@puckeditor/core';
import '@puckeditor/core/puck.css';
import { createPuckConfig } from './registry';
import { loadAllPages, loadPageData, savePageData, defaultPuckData } from './storage';
import { PAGE_DEFINITIONS, PUCK_PAGE_IDS } from './pageDefinitions';
import type { PuckPageId, PuckRuntime } from './types';

export type { PuckPageId, PuckRuntime } from './types';
export { defaultPuckData } from './storage';

export function PuckPageRenderer({ page, data, runtime }: { page: PuckPageId; data: Data; runtime: PuckRuntime }) {
  const config = useMemo(() => createPuckConfig(runtime), [runtime]);
  return <Render config={config} data={data} />;
}

export function PuckEditorPage({ runtime, onExit }: { runtime: PuckRuntime; onExit: () => void }) {
  const [page, setPage] = useState<PuckPageId>('portfolio');
  const [savedPages, setSavedPages] = useState(() => loadAllPages());
  const config = useMemo(() => createPuckConfig(runtime), [runtime]);
  const data = savedPages[page] ?? loadPageData(page) ?? defaultPuckData(page);

  const save = (next: Data) => {
    setSavedPages((current) => ({ ...current, [page]: next }));
    savePageData(page, next);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white">
      <div className="flex h-12 items-center gap-3 border-b border-slate-200 bg-slate-950 px-4 text-white">
        <strong className="text-sm">Puck editor</strong>
        <label htmlFor="puck-page-selector" className="sr-only">Choose page to edit</label>
        <select id="puck-page-selector" value={page} onChange={(event) => setPage(event.target.value as PuckPageId)} className="rounded bg-white px-2 py-1 text-xs text-slate-900">
          {PUCK_PAGE_IDS.map((pageId) => <option key={pageId} value={pageId}>{PAGE_DEFINITIONS[pageId].label}</option>)}
        </select>
        <span className="hidden text-[10px] text-slate-300 sm:inline">Drag to reorder · hide, duplicate, or add editable content</span>
        <button type="button" onClick={onExit} className="ml-auto rounded border border-white/30 px-3 py-1 text-xs font-semibold hover:bg-white/10">Exit editor</button>
      </div>
      <div className="h-[calc(100%-3rem)]">
        <Puck key={page} config={config} data={data} onPublish={save} />
      </div>
    </div>
  );
}
