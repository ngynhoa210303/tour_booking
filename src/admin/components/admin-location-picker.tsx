"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { LocationRow } from "@/lib/api-types";
import {
  resolveAdminPlace,
  suggestAdminPlaces,
  type PlaceSuggestion,
} from "@/lib/admin-api";

type Props = {
  label: string;
  value: string;
  locations: LocationRow[];
  onChange: (locationId: string) => void;
  onLocationAdded: (loc: LocationRow) => void;
  error?: string;
};

export function AdminLocationPicker({
  label,
  value,
  locations,
  onChange,
  onLocationAdded,
  error,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PlaceSuggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const [resolving, setResolving] = useState(false);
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

  async function handleSelectSuggestion(s: PlaceSuggestion) {
    if (s.locationId) {
      onChange(String(s.locationId));
      setQuery("");
      setResults([]);
      setOpen(false);
      return;
    }

    setResolving(true);
    const res = await resolveAdminPlace({
      name: s.name,
      provinceName: s.provinceName,
      regionName: s.regionName,
      latitude: s.latitude,
      longitude: s.longitude,
    });
    setResolving(false);

    if (res.ok) {
      onLocationAdded(res.data);
      onChange(String(res.data.id));
      setQuery("");
      setResults([]);
      setOpen(false);
    }
  }

  const selectedName =
    locations.find((l) => String(l.id) === String(value))?.name ??
    (value ? `Địa điểm #${value}` : "Chọn địa điểm...");

  return (
    <div
      ref={wrapRef}
      className="relative"
      data-field-error={error ? "true" : undefined}
    >
      <label className="mb-1.5 block text-sm text-slate-600">{label}</label>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setQuery("");
        }}
        className={`flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2.5 text-left text-sm text-slate-900 transition hover:border-sky-400 ${
          error ? "border-red-400" : "border-slate-200"
        }`}
      >
        <span className="truncate">{selectedName}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {error ? (
        <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
      ) : null}

      {open ? (
        <div className="absolute left-0 right-0 z-40 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              disabled={resolving}
              placeholder="Tìm địa điểm có sẵn hoặc thêm qua bản đồ..."
              className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="max-h-60 overflow-y-auto p-1">
            {filteredLocal.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  onChange(String(l.id));
                  setOpen(false);
                  setQuery("");
                }}
                className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition hover:bg-sky-50 ${
                  String(l.id) === String(value)
                    ? "bg-sky-50 font-semibold text-sky-700"
                    : "text-slate-700"
                }`}
              >
                <span>{l.name ?? `#${l.id}`}</span>
                <span className="text-[10px] text-slate-400">#{l.id}</span>
              </button>
            ))}

            {query.trim().length >= 2 ? (
              <div className="mt-1 border-t border-slate-100 pt-1">
                <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Kết quả mở rộng (OpenStreetMap)
                </p>
                {searching || resolving ? (
                  <p className="px-2.5 py-2 text-xs text-slate-500">
                    {resolving ? "Đang lưu địa điểm..." : "Đang tìm trên bản đồ..."}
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
                      onClick={() => void handleSelectSuggestion(s)}
                      className="flex w-full flex-col rounded-md px-2.5 py-1.5 text-left text-xs hover:bg-teal-50"
                    >
                      <span className="font-medium text-slate-800">
                        {s.name}{" "}
                        {s.locationId ? (
                          <span className="text-[10px] text-teal-600">
                            (Đã có trong DB)
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-600">
                            (+ Thêm mới)
                          </span>
                        )}
                      </span>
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
