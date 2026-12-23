import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Clock3, Plane, Ticket } from "lucide-react";
import type { TourListItem } from "@/lib/api-types";
import { errorMessage, formatVnd } from "@/lib/format";
import {
  fetchLocations,
  fetchProvinces,
  fetchTours,
  unwrapTourListResponse,
} from "@/lib/server-api";
import { FilterSidebar } from "@/components/filter-sidebar";
import { FavoritesToolbar } from "@/components/favorites-toolbar";
import type { ToolbarSortKey } from "@/components/favorites-toolbar";

type Props = {
  params: Promise<{ provinceId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

type SortKey = ToolbarSortKey;

function budgetMatch(price: number | null | undefined, budget: string): boolean {
  if (!budget) return true;
  if (price == null || !Number.isFinite(price)) return false;
  if (budget === "under_5m") return price < 5_000_000;
  if (budget === "5_10m") return price >= 5_000_000 && price <= 10_000_000;
  if (budget === "10_20m") return price > 10_000_000 && price <= 20_000_000;
  if (budget === "over_20m") return price > 20_000_000;
  return true;
}

function parseSearch(sp: Record<string, string | string[] | undefined>) {
  const get = (k: string) => {
    const v = sp[k];
    if (Array.isArray(v)) return v[0] ?? "";
    return v ?? "";
  };
  const sort = get("sortBy");
  const sortBy: SortKey =
    sort === "price_asc" ||
    sort === "price_desc" ||
    sort === "newest" ||
    sort === "nearest" ||
    sort === "all"
      ? sort
      : "all";
  const pageRaw = Number(get("page") || "1");
  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;
  return {
    budget: get("budget"),
    departureLocationId: get("departureLocationId"),
    departureDate: get("departureDate"),
    tourLine: get("tourLine"),
    transportType: get("transportType"),
    q: get("q").trim(),
    sortBy,
    page,
  };
}

function provinceDescription(name: string): string {
  const n = (name || "").toUpperCase();
  if (n.includes("HÀ NỘI")) {
    return `Khám phá vẻ đẹp Thủ đô ngàn năm văn hiến qua hành trình tour ${name} tham quan Hồ Gươm, Cầu Thê Húc, Lăng Bác, Hoàng thành Thăng Long, và 36 phố phường đặc sắc. Trải nghiệm tour du lịch ${name} cảm nhận sắc thái riêng bốn mùa đầy hoài niệm, thưởng thức hương vị Phở, Chả cá Lã Vọng, bánh tôm Hồ Tây.\nĐăng ký tour ${name} cùng chúng tôi, Quý khách có thể đến khám phá các điểm đến nổi bật sau: Hồ Hoàn Kiếm, Đền Ngọc Sơn, 36 Phố Cổ, Chợ Đồng Xuân, Văn Miếu, Chùa Trần Quốc,... Để hiểu hơn về ${name}, mời Quý khách Kinh nghiệm du lịch ${name}.`;
  }
  if (n.includes("QUẢNG NINH")) {
    return "Nơi đây nổi tiếng với Vịnh Hạ Long, Yên Tử và nhiều điểm tham quan biển đảo đặc sắc. Khám phá các chương trình tour nổi bật để trải nghiệm trọn vẹn Quảng Ninh.";
  }
  return `Khám phá các điểm đến nổi bật tại ${name} với nhiều chương trình tour phù hợp theo ngân sách, thời gian và nhu cầu trải nghiệm của bạn.`;
}

function sortTours(items: TourListItem[], sortBy: SortKey): TourListItem[] {
  const tours = [...items];
  if (sortBy === "price_asc") {
    tours.sort((a, b) => (a.basePrice ?? Number.MAX_SAFE_INTEGER) - (b.basePrice ?? Number.MAX_SAFE_INTEGER));
    return tours;
  }
  if (sortBy === "price_desc") {
    tours.sort((a, b) => (b.basePrice ?? 0) - (a.basePrice ?? 0));
    return tours;
  }
  if (sortBy === "newest") {
    tours.sort((a, b) => b.id - a.id);
    return tours;
  }
  // all | nearest: ổn định theo id
  tours.sort((a, b) => a.id - b.id);
  return tours;
}

function transportLabel(v?: string | null): string {
  if (!v) return "Đang cập nhật";
  if (v === "PLANE" || v === "FLIGHT") return "Máy bay";
  if (v === "BUS" || v === "CAR") return "Xe";
  if (v === "MIXED") return "Kết hợp";
  return v;
}

function tourLineLabel(v?: string | null): string | null {
  if (v === "PREMIUM") return "Cao cấp";
  if (v === "STANDARD") return "Tiêu chuẩn";
  if (v === "ECONOMY") return "Tiết kiệm";
  if (v === "GOOD_VALUE") return "Giá tốt";
  return null;
}

function formatScheduleDate(isoDate: string | null | undefined): string {
  if (!isoDate) return "";
  const d = new Date(isoDate);
  if (isNaN(d.getTime())) return "";
  const day = String(d.getUTCDate()).padStart(2, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  return `${day}/${month}`;
}

export default async function FavoritesProvincePage({ params, searchParams }: Props) {
  const { provinceId } = await params;
  const sp = await searchParams;
  const id = Number(provinceId);
  if (!Number.isFinite(id)) notFound();

  const selected = parseSearch(sp);

  const [locationsRes, provincesRes] = await Promise.all([
    fetchLocations({ next: { revalidate: 300 } }),
    fetchProvinces({ next: { revalidate: 300 } }),
  ]);

  const allProvinces = provincesRes.ok ? provincesRes.data : [];
  const isAllProvinces = id === 0;
  const provinceName = isAllProvinces
    ? "Tất cả điểm đến"
    : (allProvinces.find((p) => p.id === id)?.name ?? null);
  const allLocations = locationsRes.ok ? locationsRes.data : [];
  const locationRows = isAllProvinces
    ? []
    : allLocations.filter((l) => l.provinceId === id && l.isActive !== false);
  const locationIds = locationRows.map((l) => l.id);

  if (!isAllProvinces && locationIds.length === 0) {
    return (
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm hover:bg-stone-50">
            Quay lại
          </Link>
          <h1 className="text-lg font-semibold">{provinceName ?? `Tỉnh #${id}`}</h1>
        </div>
        <p className="mt-6 text-sm text-stone-600">Không có điểm đến (location) nào cho tỉnh này.</p>
      </div>
    );
  }

  const jobs = isAllProvinces
    ? [fetchTours({ isActive: "true", pageSize: "100" }, { next: { revalidate: 60 } })]
    : locationIds.map((locationId) =>
        fetchTours({ isActive: "true", destinationLocationId: String(locationId) }, { next: { revalidate: 60 } }),
      );
  const settled = await Promise.allSettled(jobs);
  const uniq = new Map<number, TourListItem>();
  const errors: string[] = [];

  for (const s of settled) {
    if (s.status === "fulfilled") {
      if (s.value.ok) {
        unwrapTourListResponse(s.value.data).tours.forEach((t) =>
          uniq.set(t.id, t),
        );
      }
      else errors.push(errorMessage(s.value.body));
    } else {
      errors.push(String(s.reason ?? "Lỗi khi gọi API"));
    }
  }

  const allTours = Array.from(uniq.values());
  const nowMs = Date.now();
  const filtered = allTours.filter((t) => {
    if (selected.departureLocationId && String(t.departureLocationId) !== selected.departureLocationId) return false;
    if (!budgetMatch(t.basePrice ?? null, selected.budget)) return false;
    if (selected.tourLine && (t.tourLine ?? "") !== selected.tourLine) return false;
    if (selected.transportType && (t.transportType ?? "") !== selected.transportType) return false;
    if (selected.departureDate) {
      const hasDate = (t.schedules ?? []).some((s) => {
        if (!s.startDate) return false;
        const ts = new Date(s.startDate).getTime();
        if (Number.isNaN(ts) || ts <= nowMs) return false;
        return s.startDate.slice(0, 10) === selected.departureDate;
      });
      if (!hasDate) return false;
    }
    if (selected.q) {
      const q = selected.q.toLowerCase();
      const inName = t.name.toLowerCase().includes(q);
      const inDesc = (t.description ?? "").toLowerCase().includes(q);
      if (!inName && !inDesc) return false;
    }
    return true;
  });
  const tours = sortTours(filtered, selected.sortBy);
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(tours.length / pageSize));
  const currentPage = Math.min(selected.page, totalPages);
  const pagedTours = tours.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );
  const buildPageHref = (p: number) => {
    const qs = new URLSearchParams();
    if (selected.budget) qs.set("budget", selected.budget);
    if (selected.departureLocationId) qs.set("departureLocationId", selected.departureLocationId);
    if (selected.departureDate) qs.set("departureDate", selected.departureDate);
    if (selected.tourLine) qs.set("tourLine", selected.tourLine);
    if (selected.transportType) qs.set("transportType", selected.transportType);
    if (selected.sortBy !== "all") qs.set("sortBy", selected.sortBy);
    if (selected.q) qs.set("q", selected.q);
    if (p > 1) qs.set("page", String(p));
    const qStr = qs.toString();
    return `/favorites/${id}${qStr ? `?${qStr}` : ""}`;
  };
  const provinceLabel = provinceName ?? `Tỉnh #${id}`;

  const departureLocations = allLocations
    .filter((l) => l.isActive !== false && l.name)
    .map((l) => ({ id: l.id, name: l.name! }));

  const provinceOptions = allProvinces
    .filter((p) => (p.name ?? "").trim().length > 0)
    .map((p) => ({ id: p.id, name: p.name! }));

  return (
    <main className="bg-[#efefef] py-8">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <section className="bg-transparent px-2 py-4">
          <h1 className="text-center text-3xl font-extrabold uppercase tracking-wide text-[#0b5ea8] sm:text-4xl">
            {isAllProvinces ? "Tất cả tour du lịch" : `Du lịch ${provinceLabel}`}
          </h1>
          <p className="mx-auto mt-4 max-w-5xl whitespace-pre-line text-left text-[14px] leading-7 text-stone-700">
            {isAllProvinces
              ? "Khám phá tất cả các chương trình tour du lịch hấp dẫn trên toàn quốc theo ngân sách, điểm khởi hành, ngày đi và phương tiện phù hợp với bạn."
              : provinceDescription(provinceLabel)}
          </p>
        </section>

        <section className="mt-4 grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
          <FavoritesToolbar provinceId={id} tourCount={tours.length} sortBy={selected.sortBy} />

          <FilterSidebar
            provinceId={id}
            provinces={provinceOptions}
            departureLocations={departureLocations}
            initial={{
              budget: selected.budget,
              departureLocationId: selected.departureLocationId,
              departureDate: selected.departureDate,
              tourLine: selected.tourLine,
              transportType: selected.transportType,
            }}
          />

          <div>
            {errors.length ? (
              <p className="mt-3 text-sm text-amber-700">{errors[0]}</p>
            ) : null}

            {tours.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-stone-300 bg-white p-8 text-sm text-stone-600">
                Không có tour phù hợp với bộ lọc hiện tại.
              </div>
            ) : (
              <>
              <div className="mt-4 space-y-3">
                {pagedTours.map((t) => {
                  const tourCode = t.slug?.trim()
                    ? t.slug.toUpperCase()
                    : `TB${String(t.id).padStart(5, "0")}`;
                  const upcomingSchedules = (t.schedules ?? [])
                    .filter((s) => {
                      if (!s.startDate) return false;
                      const ts = new Date(s.startDate).getTime();
                      return !Number.isNaN(ts) && ts > nowMs;
                    })
                    .sort(
                      (a, b) =>
                        new Date(a.startDate ?? 0).getTime() -
                        new Date(b.startDate ?? 0).getTime(),
                    );
                  return (
                  <article
                    key={t.id}
                    className="grid gap-0 overflow-hidden border border-[#d9d9d9] bg-white sm:grid-cols-[300px_minmax(0,1fr)]"
                  >
                    <Link href={`/tours/${t.id}`} className="relative block h-[210px] bg-stone-100 sm:h-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={t.thumbnailUrl || "/assets/images/default-tour.jpg"}
                        alt={t.name}
                        className="h-full w-full object-cover"
                      />
                      {tourLineLabel(t.tourLine) ? (
                        <span className="absolute bottom-2 left-2 inline-flex items-center rounded bg-[#ef2f88] px-2 py-1 text-xs font-bold text-white">
                          {tourLineLabel(t.tourLine)}
                        </span>
                      ) : null}
                    </Link>
                    <div className="flex flex-col p-4">
                      <h3 className="line-clamp-2 text-base font-bold leading-snug text-[#1c1c1c] sm:text-lg">
                        <Link href={`/tours/${t.id}`} className="transition-colors hover:text-[#0b5ea8]">
                          {t.name}
                        </Link>
                      </h3>
                      <div className="mt-2 grid gap-x-4 gap-y-1.5 text-[13px] text-stone-700 sm:grid-cols-2">
                        <p className="inline-flex items-center gap-1.5">
                          <Ticket className="h-3.5 w-3.5 text-stone-400" />
                          Mã tour: <strong>{tourCode}</strong>
                        </p>
                        <p className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-stone-400" />
                          Khởi hành:{" "}
                          <strong className="text-[#0b5ea8]">{t.departureLocation?.name ?? "Đang cập nhật"}</strong>
                        </p>
                        <p className="inline-flex items-center gap-1.5">
                          <Clock3 className="h-3.5 w-3.5 text-stone-400" />
                          Thời gian:{" "}
                          <strong>
                            {t.durationDays ? `${t.durationDays}N${Math.max(t.durationDays - 1, 0)}Đ` : "Đang cập nhật"}
                          </strong>
                        </p>
                        <p className="inline-flex items-center gap-1.5">
                          <Plane className="h-3.5 w-3.5 text-stone-400" />
                          Phương tiện: <strong>{transportLabel(t.transportType)}</strong>
                        </p>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-stone-400" />
                        <span className="text-[13px] text-stone-700">Ngày khởi hành:</span>
                        {upcomingSchedules.length > 0 ? (
                          upcomingSchedules.map((s, i) => (
                            <span
                              key={s.id}
                              className={`rounded border px-2 py-0.5 text-xs font-semibold ${
                                i === 0
                                  ? "border-[#0b5ea8] bg-[#0b5ea8] text-white"
                                  : "border-[#ff8f8f] text-[#de3a3a]"
                              }`}
                            >
                              {formatScheduleDate(s.startDate)}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-stone-400">Chưa có lịch</span>
                        )}
                      </div>

                      <div className="mt-3 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-xs text-stone-500">Giá từ:</p>
                          <p className="text-2xl font-extrabold leading-none text-[#d61f1f] sm:text-3xl">
                            {formatVnd(t.basePrice ?? 0)}
                          </p>
                        </div>
                        <Link
                          href={`/tours/${t.id}`}
                          className="inline-flex shrink-0 items-center rounded border border-[#0b5ea8] px-4 py-1.5 text-sm font-semibold text-[#0b5ea8] hover:bg-[#0b5ea8] hover:text-white transition-colors"
                        >
                          Xem chi tiết
                        </Link>
                      </div>
                    </div>
                  </article>
                  );
                })}
              </div>

              {totalPages > 1 ? (
                <nav
                  aria-label="Phân trang tour"
                  className="mt-6 flex flex-wrap items-center justify-center gap-1.5"
                >
                  {currentPage > 1 ? (
                    <Link
                      href={buildPageHref(currentPage - 1)}
                      className="rounded border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-[#0b5ea8] hover:text-[#0b5ea8]"
                    >
                      Trước
                    </Link>
                  ) : (
                    <span className="cursor-not-allowed rounded border border-stone-200 bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-400">
                      Trước
                    </span>
                  )}

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
                    <Link
                      key={p}
                      href={buildPageHref(p)}
                      className={`rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        p === currentPage
                          ? "border-[#0b5ea8] bg-[#0b5ea8] text-white"
                          : "border-stone-300 bg-white text-stone-700 hover:border-[#0b5ea8] hover:text-[#0b5ea8]"
                      }`}
                    >
                      {p}
                    </Link>
                  ))}

                  {currentPage < totalPages ? (
                    <Link
                      href={buildPageHref(currentPage + 1)}
                      className="rounded border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:border-[#0b5ea8] hover:text-[#0b5ea8]"
                    >
                      Sau
                    </Link>
                  ) : (
                    <span className="cursor-not-allowed rounded border border-stone-200 bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-400">
                      Sau
                    </span>
                  )}
                </nav>
              ) : null}
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
