"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { LocationRow } from "@/lib/api-types";
import { suggestAdminPlaces, type PlaceSuggestion } from "@/lib/admin-api";

type Props = {
  label: string;
  value: string;
  locations: LocationRow[];
  onChange: (name: string) => void;
  placeholder?: string;
};

export function LocationNameCombobox({
  label,
  value,
  locations,
  onChange,
  placeholder = "Tìm hoặc nhập tên địa điểm...",
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceSuggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const filteredLocal = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter((l) =>
      (l.name ?? `#${l.id}`).toLowerCase().includes(q),
    );
  }, [locations, query]);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      const res = await suggestAdminPlaces(q);
      if (res.ok) {
        setResults(res.data);
      }
      setSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div ref={wrapRef} className="relative">
      <label className="mb-1 block text-xs text-slate-600">{label}</label>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setQuery(value);
        }}
        className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-900 transition hover:border-sky-400"
      >
        <span className={`truncate ${value ? "text-slate-900" : "text-slate-400"}`}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open ? (
        <div className="absolute left-0 right-0 z-50 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                onChange(e.target.value);
              }}
              placeholder={placeholder}
              className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="max-h-56 overflow-y-auto p-1">
            {query.trim() ? (
              <button
                type="button"
                onClick={() => {
                  onChange(query.trim());
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-medium text-sky-700 hover:bg-sky-50"
              >
                <span>Dùng tên: &quot;{query.trim()}&quot;</span>
              </button>
            ) : null}

            {filteredLocal.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  const name = l.name ?? `#${l.id}`;
                  onChange(name);
                  setQuery(name);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition hover:bg-sky-50 ${
                  value === l.name
                    ? "bg-sky-50 font-semibold text-sky-700"
                    : "text-slate-700"
                }`}
              >
                <span>{l.name ?? `#${l.id}`}</span>
              </button>
            ))}

            {query.trim().length >= 2 ? (
              <div className="mt-1 border-t border-slate-100 pt-1">
                <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Gợi ý mở rộng (OpenStreetMap)
                </p>
                {searching ? (
                  <p className="px-2.5 py-2 text-xs text-slate-500">
                    Đang tìm trên bản đồ...
                  </p>
                ) : results.length === 0 ? (
                  <p className="px-2.5 py-2 text-xs text-slate-400">
                    Không có gợi ý thêm.
                  </p>
                ) : (
                  results.map((s, idx) => (
                    <button
                      key={`${s.name}-${idx}`}
                      type="button"
                      onClick={() => {
                        onChange(s.name);
                        setQuery(s.name);
                        setOpen(false);
                      }}
                      className="flex w-full flex-col rounded-md px-2.5 py-1.5 text-left text-xs hover:bg-teal-50"
                    >
                      <span className="font-medium text-slate-800">{s.name}</span>
                      <span className="line-clamp-1 text-[11px] text-slate-500">
                        {s.displayName}
                      </span>
                    </button>
                  ))
                )}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
