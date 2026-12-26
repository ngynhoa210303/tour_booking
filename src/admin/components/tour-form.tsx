"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AdminLocationPicker } from "@/components/admin-location-picker";
import { AdminConfirmModal } from "@/components/admin-confirm-modal";
import { useAdminToast } from "@/components/admin-toast";
import { FormattedPriceInput } from "@/components/formatted-price-input";
import { LocationNameCombobox } from "@/components/location-name-combobox";
import type {
  CreateTourInput,
  CreateTourItineraryInput,
  CreateTourScheduleInput,
  LocationRow,
  Supplier,
  TourAccommodation,
  TourDetail,
  TourImage,
  TourItinerary,
  TourMeal,
  TourSchedule,
  TourTransport,
  TourLine,
  TransportType,
  VehicleType,
  MealType,
  TourTagRow,
  UpdateTourInput,
} from "@/lib/api-types";
import {
  addItineraryAccommodation,
  addItineraryMeal,
  addTourImage,
  addTourItinerary,
  addTourSchedule,
  addTourTransport,
  createTour,
  fetchSuppliers,
  fetchTourTags,
  removeItineraryAccommodation,
  removeItineraryMeal,
  removeTourImage,
  removeTourItinerary,
  removeTourSchedule,
  removeTourTransport,
  updateItineraryAccommodation,
  updateItineraryMeal,
  updateTourItinerary,
  updateTourSchedule,
  updateTourTransport,
  updateTour,
  uploadAdminImage,
} from "@/lib/admin-api";
import { errorMessage, formatDateTimeVi } from "@/lib/format";
import { TourImage as TourImagePreview } from "@/components/tour-image";

type Fields = {
  name: string;
  slug: string;
  description: string;
  departureLocationId: string;
  destinationLocationId: string;
  durationDays: string;
  basePrice: string;
  discountPercent: string;
  singleRoomSupplement: string;
  maxPeople: string;
  thumbnailUrl: string;
  tourLine: string;
  transportType: string;
  isActive: boolean;
  isFeatured: boolean;
  inclusions: string;
  exclusions: string;
  cancellationPolicy: string;
};

type TransportDraft = {
  supplierId: string;
  legOrder: string;
  vehicleType: VehicleType;
  vehicleDetail: string;
  seatClass: string;
  departurePoint: string;
  arrivalPoint: string;
  estimatedHours: string;
  notes: string;
};

type AccommodationDraft = {
  supplierId: string;
  hotelName: string;
  starRating: string;
  roomType: string;
  checkInNote: string;
  checkOutNote: string;
  address: string;
  mapUrl: string;
};

type MealDraft = {
  supplierId: string;
  mealType: MealType;
  restaurantName: string;
  menuStyle: string;
  dietaryNotes: string;
};

const VEHICLE_TYPE_LABELS: Record<VehicleType, string> = {
  CAR_4: "Xe 4 chỗ",
  CAR_7: "Xe 7 chỗ",
  BUS_16: "Xe 16 chỗ",
  BUS_29: "Xe 29 chỗ",
  BUS_45: "Xe 45 chỗ",
  FLIGHT: "Máy bay",
  TRAIN: "Tàu hỏa",
  BOAT: "Tàu/Thuyền",
  CABLE_CAR: "Cáp treo",
};

const MEAL_TYPE_LABELS: Record<MealType, string> = {
  BREAKFAST: "Bữa sáng",
  LUNCH: "Bữa trưa",
  DINNER: "Bữa tối",
  SNACK: "Ăn vặt/Snack",
};

type ScheduleDraft = {
  startDate: string; // datetime-local
  endDate: string; // datetime-local
  availableSeats: string;
  bookedSeats: string;
  priceOverride: string;
  status: string;
};

type ItineraryDraft = {
  dayNumber: string;
  title: string;
  description: string;
};

function isEmptyScheduleDraft(d: ScheduleDraft) {
  return (
    !d.startDate &&
    !d.endDate &&
    !d.availableSeats &&
    !d.bookedSeats &&
    !d.priceOverride &&
    !d.status
  );
}

function isEmptyItineraryDraft(d: ItineraryDraft) {
  return !d.dayNumber && !d.title && !d.description;
}

function parseOptionalNumberInt(
  raw: string,
): { ok: true; value?: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: true, value: undefined };
  const n = Number(t);
  if (!Number.isFinite(n) || Math.floor(n) !== n) {
    return { ok: false, error: "Giá trị phải là số nguyên." };
  }
  return { ok: true, value: n };
}

function parseOptionalNumberFloat(
  raw: string,
): { ok: true; value?: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: true, value: undefined };
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { ok: false, error: "Giá trị không hợp lệ." };
  }
  return { ok: true, value: n };
}

function isoToDatetimeLocal(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
}

function buildInitialFields(
  initial: TourDetail | null,
  locations: LocationRow[],
): Fields {
  const l0 = String(locations[0]?.id ?? "");
  const l1 = String(locations[1]?.id ?? l0);
  if (!initial) {
    return {
      name: "",
      slug: "",
      description: "",
      departureLocationId: l0,
      destinationLocationId: l1,
      durationDays: "",
      basePrice: "",
      discountPercent: "",
      singleRoomSupplement: "",
      maxPeople: "",
      thumbnailUrl: "",
      tourLine: "STANDARD",
      transportType: "BUS",
      isActive: true,
      isFeatured: false,
      inclusions: "",
      exclusions: "",
      cancellationPolicy: "",
    };
  }
  return {
    name: initial.name,
    slug: initial.slug ?? "",
    description: initial.description ?? "",
    departureLocationId: String(initial.departureLocationId),
    destinationLocationId: String(initial.destinationLocationId),
    durationDays:
      initial.durationDays != null ? String(initial.durationDays) : "",
    basePrice: initial.basePrice != null ? String(initial.basePrice) : "",
    discountPercent:
      initial.discountPercent != null && initial.discountPercent > 0
        ? String(initial.discountPercent)
        : "",
    singleRoomSupplement:
      initial.singleRoomSupplement != null
        ? String(initial.singleRoomSupplement)
        : "",
    maxPeople: initial.maxPeople != null ? String(initial.maxPeople) : "",
    thumbnailUrl: initial.thumbnailUrl ?? "",
    tourLine: initial.tourLine ?? "STANDARD",
    transportType: initial.transportType ?? "BUS",
    isActive: initial.isActive ?? true,
    isFeatured: initial.isFeatured ?? false,
    inclusions: initial.inclusions ?? "",
    exclusions: initial.exclusions ?? "",
    cancellationPolicy: initial.cancellationPolicy ?? "",
  };
}

function emptyScheduleDraft(): ScheduleDraft {
  return {
    startDate: "",
    endDate: "",
    availableSeats: "",
    bookedSeats: "0",
    priceOverride: "",
    status: "OPEN",
  };
}

function emptyTransportDraft(legOrder = 1): TransportDraft {
  return {
    supplierId: "",
    legOrder: String(legOrder),
    vehicleType: "BUS_45",
    vehicleDetail: "",
    seatClass: "",
    departurePoint: "",
    arrivalPoint: "",
    estimatedHours: "",
    notes: "",
  };
}

function emptyAccommodationDraft(): AccommodationDraft {
  return {
    supplierId: "",
    hotelName: "",
    starRating: "",
    roomType: "",
    checkInNote: "",
    checkOutNote: "",
    address: "",
    mapUrl: "",
  };
}

function emptyMealDraft(): MealDraft {
  return {
    supplierId: "",
    mealType: "BREAKFAST",
    restaurantName: "",
    menuStyle: "",
    dietaryNotes: "",
  };
}

type TourFormProps = {
  mode: "create" | "edit";
  tourId?: number;
  initialDetail: TourDetail | null;
  locations: LocationRow[];
  /** Nhúng trong drawer danh sách: sau khi lưu gọi thay vì chuyển trang */
  onSavedToList?: () => void;
};

export function TourForm({
  mode,
  tourId,
  initialDetail,
  locations,
  onSavedToList,
}: TourFormProps) {
  const router = useRouter();
  const [locationList, setLocationList] = useState<LocationRow[]>(locations);
  const [allTags, setAllTags] = useState<TourTagRow[]>([]);
  const [selectedTagIds, setSelectedTagIds] = useState<number[]>(
    () => initialDetail?.tags?.map((t) => t.id) ?? [],
  );
  useEffect(() => {
    setLocationList(locations);
  }, [locations]);
  useEffect(() => {
    setSelectedTagIds(initialDetail?.tags?.map((t) => t.id) ?? []);
  }, [initialDetail]);
  useEffect(() => {
    let cancelled = false;
    void fetchTourTags().then((res) => {
      if (!cancelled && res.ok) setAllTags(res.data);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const { toastSuccess, toastError } = useAdminToast();
  const [pendingConfirm, setPendingConfirm] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    variant: "danger" | "primary";
    onConfirm: () => Promise<void>;
  } | null>(null);
  const [scheduleModalErr, setScheduleModalErr] = useState<string | null>(null);
  const [addScheduleOpen, setAddScheduleOpen] = useState(false);
  const [addScheduleDraft, setAddScheduleDraft] = useState<ScheduleDraft>(() => emptyScheduleDraft());
  const [addScheduleErr, setAddScheduleErr] = useState<string | null>(null);
  const [addItineraryOpen, setAddItineraryOpen] = useState(false);
  const [addItineraryDraft, setAddItineraryDraft] = useState<ItineraryDraft>({ dayNumber: "1", title: "", description: "" });
  const [addItineraryErr, setAddItineraryErr] = useState<string | null>(null);
  const [addTransportOpen, setAddTransportOpen] = useState(false);
  const [addTransportDraft, setAddTransportDraft] = useState<TransportDraft>(() => emptyTransportDraft(1));
  const [addTransportErr, setAddTransportErr] = useState<string | null>(null);
  const [fields, setFields] = useState<Fields>(() =>
    buildInitialFields(initialDetail, locations),
  );
  const [err, setErr] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [scheduleDrafts, setScheduleDrafts] = useState<ScheduleDraft[]>([]);
  const [itineraryDrafts, setItineraryDrafts] = useState<ItineraryDraft[]>([]);
  const [mutating, setMutating] = useState(false);
  const [savingNewSchedules, setSavingNewSchedules] = useState(false);
  const [savingNewItineraries, setSavingNewItineraries] = useState(false);

  const thumbInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  /** Tạo tour: ảnh phụ trước khi POST /tours */
  const [pendingGallery, setPendingGallery] = useState<
    { id: string; imageUrl: string }[]
  >([]);
  /** Sửa tour: ảnh phụ đồng bộ API */
  const [localImages, setLocalImages] = useState<TourImage[]>([]);

  // Dữ liệu schedule/itinerary hiện có (chỉ dùng cho UI edit/xóa inline)
  const [localSchedules, setLocalSchedules] = useState<TourSchedule[]>([]);
  const [localItineraries, setLocalItineraries] = useState<TourItinerary[]>([]);

  const [editingScheduleId, setEditingScheduleId] = useState<number | null>(
    null,
  );
  const [scheduleEditDraft, setScheduleEditDraft] = useState<ScheduleDraft>({
    startDate: "",
    endDate: "",
    availableSeats: "",
    bookedSeats: "",
    priceOverride: "",
    status: "",
  });

  const [editingItineraryId, setEditingItineraryId] = useState<number | null>(
    null,
  );
  const [itineraryEditDraft, setItineraryEditDraft] = useState<ItineraryDraft>(
    { dayNumber: "", title: "", description: "" },
  );

  // Transports
  const [localTransports, setLocalTransports] = useState<TourTransport[]>([]);
  const [transportFilterQuery, setTransportFilterQuery] = useState("");
  const [transportFilterVehicle, setTransportFilterVehicle] = useState("");
  const [scheduleFilterQuery, setScheduleFilterQuery] = useState("");
  const [scheduleFilterStatus, setScheduleFilterStatus] = useState("");
  const [schedulePage, setSchedulePage] = useState(1);
  const [itineraryFilterQuery, setItineraryFilterQuery] = useState("");
  const [itineraryPage, setItineraryPage] = useState(1);
  const [transportDrafts, setTransportDrafts] = useState<TransportDraft[]>([]);
  const [editingTransportId, setEditingTransportId] = useState<number | null>(null);
  const [transportEditDraft, setTransportEditDraft] = useState<TransportDraft>(emptyTransportDraft());
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);

  // Accommodation + Meal đang thêm mới (theo itineraryId)
  const [addingAccomForItinerary, setAddingAccomForItinerary] = useState<number | null>(null);
  const [accomDraft, setAccomDraft] = useState<AccommodationDraft>(emptyAccommodationDraft());
  const [addingMealForItinerary, setAddingMealForItinerary] = useState<number | null>(null);
  const [mealDraft, setMealDraft] = useState<MealDraft>(emptyMealDraft());

  useEffect(() => {
    setFields(buildInitialFields(initialDetail, locations));
    setScheduleDrafts([]);
    setItineraryDrafts([]);
    setLocalSchedules(initialDetail?.schedules ?? []);
    setLocalItineraries(initialDetail?.itineraries ?? []);
    setLocalTransports(initialDetail?.transports ?? []);
    setLocalImages(initialDetail?.images ?? []);
    setPendingGallery([]);
    setTransportDrafts([]);
    setEditingScheduleId(null);
    setEditingItineraryId(null);
    setEditingTransportId(null);
  }, [initialDetail, locations]);

  // Load suppliers once in edit mode
  useEffect(() => {
    if (mode !== "edit") return;
    fetchSuppliers().then((res) => {
      if (!res.ok) return;
      const d = res.data;
      setSuppliers(Array.isArray(d) ? d : d.items);
    });
  }, [mode]);

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validateScheduleDuration(
    start: Date,
    end: Date,
    durationDaysStr: string,
  ): string | null {
    const dur = Number(durationDaysStr);
    if (!durationDaysStr.trim() || !Number.isFinite(dur) || dur < 1) return null;
    const sDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
    const eDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());
    const spanDays = Math.round((eDay.getTime() - sDay.getTime()) / 86400000) + 1;
    if (spanDays !== Math.floor(dur)) {
      return `Lịch khởi hành kéo dài ${spanDays} ngày, không khớp với Số ngày của tour (${Math.floor(dur)} ngày).`;
    }
    return null;
  }

  async function onThumbFile(file: File | undefined) {
    if (!file) return;
    setUploadingThumb(true);
    setErr(null);
    const res = await uploadAdminImage(file);
    setUploadingThumb(false);
    if (!res.ok) {
      setErr(errorMessage(res.body, res.status));
      return;
    }
    set("thumbnailUrl", res.data.url);
  }

  async function onGalleryFile(file: File | undefined) {
    if (!file) return;
    setUploadingGallery(true);
    setErr(null);
    const res = await uploadAdminImage(file);
    if (!res.ok) {
      setUploadingGallery(false);
      setErr(errorMessage(res.body, res.status));
      return;
    }
    if (mode === "create") {
      setUploadingGallery(false);
      setPendingGallery((g) => [
        ...g,
        { id: `${Date.now()}-${g.length}`, imageUrl: res.data.url },
      ]);
      return;
    }
    if (tourId == null) {
      setUploadingGallery(false);
      return;
    }
    const r = await addTourImage(tourId, { imageUrl: res.data.url });
    setUploadingGallery(false);
    if (!r.ok) {
      setErr(errorMessage(r.body, r.status));
      return;
    }
    setLocalImages((prev) => [...prev, r.data]);
  }

  async function removeGalleryRow(img: TourImage) {
    if (mode !== "edit" || tourId == null) return;
    setMutating(true);
    setErr(null);
    const r = await removeTourImage(tourId, img.id);
    setMutating(false);
    if (!r.ok) {
      setErr(errorMessage(r.body, r.status));
      return;
    }
    setLocalImages((prev) => prev.filter((i) => i.id !== img.id));
  }

  function removePendingRow(id: string) {
    setPendingGallery((g) => g.filter((x) => x.id !== id));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const nextFieldErrors: Record<string, string> = {};
    const dep = Number(fields.departureLocationId);
    const dest = Number(fields.destinationLocationId);
    if (!fields.name.trim()) {
      nextFieldErrors.name = "Tên tour không được bỏ trống.";
    }
    if (!dep) {
      nextFieldErrors.departureLocationId = "Vui lòng chọn điểm khởi hành.";
    }
    if (!dest) {
      nextFieldErrors.destinationLocationId = "Vui lòng chọn điểm đến.";
    }
    if (!fields.durationDays.trim()) {
      nextFieldErrors.durationDays = "Số ngày không được bỏ trống.";
    } else {
      const dur = Number(fields.durationDays);
      if (!Number.isFinite(dur) || Math.floor(dur) !== dur || dur < 1) {
        nextFieldErrors.durationDays = "Số ngày phải là số nguyên >= 1.";
      }
    }
    if (!fields.basePrice.trim()) {
      nextFieldErrors.basePrice = "Giá cơ bản không được bỏ trống.";
    } else {
      const bp = Number(fields.basePrice);
      if (!Number.isFinite(bp) || bp < 0) {
        nextFieldErrors.basePrice = "Giá cơ bản không được âm.";
      }
    }
    if (fields.singleRoomSupplement.trim()) {
      const sr = Number(fields.singleRoomSupplement);
      if (!Number.isFinite(sr) || sr < 0) {
        nextFieldErrors.singleRoomSupplement = "Phụ thu phòng đơn không được âm.";
      }
    }
    if (fields.discountPercent.trim()) {
      const dp = Number(fields.discountPercent);
      if (!Number.isFinite(dp) || dp < 0 || dp > 99) {
        nextFieldErrors.discountPercent = "Giảm giá tour (%) phải từ 0 đến 99.";
      }
    }
    if (fields.maxPeople.trim()) {
      const mp = Number(fields.maxPeople);
      if (!Number.isFinite(mp) || Math.floor(mp) !== mp || mp < 1) {
        nextFieldErrors.maxPeople = "Số khách tối đa phải là số nguyên >= 1.";
      }
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setErr("Vui lòng kiểm tra lại các trường được đánh dấu đỏ ở trên.");
      toastError(Object.values(nextFieldErrors)[0]);
      if (typeof window !== "undefined") {
        requestAnimationFrame(() => {
          document
            .querySelector('[data-field-error="true"]')
            ?.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
      return;
    }
    setFieldErrors({});

    const schedulesToCreate: CreateTourScheduleInput[] = [];
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    for (const d of scheduleDrafts) {
      if (isEmptyScheduleDraft(d)) continue;
      if (!d.startDate || !d.endDate) {
        setErr("Lịch khởi hành: cần chọn cả ngày bắt đầu và ngày kết thúc.");
        return;
      }
      const start = new Date(d.startDate);
      const end = new Date(d.endDate);
      if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
        setErr("Lịch khởi hành: ngày không hợp lệ.");
        return;
      }
      if (start.getTime() < todayStart.getTime()) {
        setErr("Lịch khởi hành mới: ngày bắt đầu không được ở quá khứ.");
        return;
      }
      if (end.getTime() < start.getTime()) {
        setErr("Lịch khởi hành: ngày kết thúc phải sau hoặc bằng ngày bắt đầu.");
        return;
      }
      const durErr = validateScheduleDuration(start, end, fields.durationDays);
      if (durErr) {
        setErr(durErr);
        return;
      }

      const a = parseOptionalNumberInt(d.availableSeats);
      if (!a.ok) {
        setErr(`Lịch khởi hành: Số chỗ tối đa - ${a.error}`);
        return;
      }
      if (a.value != null && a.value < 1) {
        setErr("Lịch khởi hành: Số chỗ tối đa phải >= 1.");
        return;
      }
      const b = parseOptionalNumberInt(d.bookedSeats);
      if (!b.ok) {
        setErr(`Lịch khởi hành: Số chỗ đã đặt - ${b.error}`);
        return;
      }
      if (b.value != null && b.value < 0) {
        setErr("Lịch khởi hành: Số chỗ đã đặt không được âm.");
        return;
      }
      if (a.value != null && b.value != null && b.value > a.value) {
        setErr("Lịch khởi hành: Số chỗ đã đặt không được vượt quá tổng số chỗ.");
        return;
      }
      const p = parseOptionalNumberFloat(d.priceOverride);
      if (!p.ok) {
        setErr(`Lịch khởi hành: Giá riêng - ${p.error}`);
        return;
      }
      if (p.value != null && p.value < 0) {
        setErr("Lịch khởi hành: Giá riêng không được âm.");
        return;
      }

      const status = d.status.trim() || "OPEN";
      schedulesToCreate.push({
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        availableSeats: a.value,
        bookedSeats: b.value,
        priceOverride: p.value,
        status,
      });
    }

    if (mode === "create" && schedulesToCreate.length < 1) {
      setErr("Mỗi tour phải có ít nhất 1 lịch khởi hành.");
      return;
    }
    if (mode === "edit" && localSchedules.length + schedulesToCreate.length < 1) {
      setErr("Tour phải giữ lại hoặc thêm ít nhất 1 lịch khởi hành.");
      return;
    }

    const itinerariesToCreate: CreateTourItineraryInput[] = [];
    for (const it of itineraryDrafts) {
      if (isEmptyItineraryDraft(it)) continue;
      const day = Number(it.dayNumber);
      if (!Number.isFinite(day) || Math.floor(day) !== day || day < 1) {
        setErr("Lịch trình: dayNumber phải là số nguyên >= 1.");
        return;
      }
      const title = it.title.trim() || undefined;
      const description = it.description.trim() || undefined;
      itinerariesToCreate.push({
        dayNumber: day,
        title,
        description,
      });
    }

    setSaving(true);
    try {
      if (mode === "create") {
        const body: CreateTourInput = {
          departureLocationId: dep,
          destinationLocationId: dest,
          name: fields.name.trim(),
          slug: fields.slug.trim() || undefined,
          description: fields.description.trim() || undefined,
          durationDays: fields.durationDays
            ? Number(fields.durationDays)
            : undefined,
          basePrice: fields.basePrice ? Number(fields.basePrice) : undefined,
          discountPercent:
            fields.discountPercent && Number(fields.discountPercent) > 0
              ? Number(fields.discountPercent)
              : null,
          singleRoomSupplement: fields.singleRoomSupplement
            ? Number(fields.singleRoomSupplement)
            : undefined,
          maxPeople: fields.maxPeople ? Number(fields.maxPeople) : undefined,
          thumbnailUrl: fields.thumbnailUrl.trim() || undefined,
          tourLine: fields.tourLine as TourLine,
          transportType: fields.transportType as TransportType,
          isActive: fields.isActive,
          isFeatured: fields.isFeatured,
          inclusions: fields.inclusions.trim() || undefined,
          exclusions: fields.exclusions.trim() || undefined,
          cancellationPolicy: fields.cancellationPolicy.trim() || undefined,
          schedules: schedulesToCreate.length ? schedulesToCreate : undefined,
          itineraries: itinerariesToCreate.length ? itinerariesToCreate : undefined,
          tagIds: selectedTagIds.length ? selectedTagIds : undefined,
          images: pendingGallery.length
            ? pendingGallery.map((p) => ({ imageUrl: p.imageUrl }))
            : undefined,
        };
        const res = await createTour(body);
        if (!res.ok) {
          const msg = errorMessage(res.body, res.status);
          setErr(msg);
          toastError(msg);
          return;
        }
        toastSuccess("Đã tạo tour mới thành công.");
        if (onSavedToList) {
          onSavedToList();
        } else {
          router.push("/tours");
          router.refresh();
        }
        return;
      }

      if (tourId == null) return;
      const body: UpdateTourInput = {
        departureLocationId: dep,
        destinationLocationId: dest,
        name: fields.name.trim(),
        slug: fields.slug.trim() || null,
        description: fields.description.trim() || null,
        durationDays: fields.durationDays
          ? Number(fields.durationDays)
          : null,
        basePrice: fields.basePrice ? Number(fields.basePrice) : null,
        discountPercent:
          fields.discountPercent && Number(fields.discountPercent) > 0
            ? Number(fields.discountPercent)
            : null,
        singleRoomSupplement: fields.singleRoomSupplement
          ? Number(fields.singleRoomSupplement)
          : null,
        maxPeople: fields.maxPeople ? Number(fields.maxPeople) : null,
        thumbnailUrl: fields.thumbnailUrl.trim() || null,
        tourLine: fields.tourLine as TourLine | null,
        transportType: fields.transportType as TransportType | null,
        isActive: fields.isActive,
        isFeatured: fields.isFeatured,
        inclusions: fields.inclusions.trim() || null,
        exclusions: fields.exclusions.trim() || null,
        cancellationPolicy: fields.cancellationPolicy.trim() || null,
        tagIds: selectedTagIds,
      };
      const res = await updateTour(tourId, body);
      if (!res.ok) {
        const msg = errorMessage(res.body, res.status);
        setErr(msg);
        toastError(msg);
        return;
      }
      toastSuccess("Đã cập nhật thông tin tour.");

      // ADMIN EDIT: Update Tour (basic fields) trước,
      // sau đó tạo schedule/itinerary mới qua các endpoint riêng.
      for (const s of schedulesToCreate) {
        const r = await addTourSchedule(tourId, s);
        if (!r.ok) {
          setErr(errorMessage(r.body, r.status));
          return;
        }
      }
      for (const it of itinerariesToCreate) {
        const r = await addTourItinerary(tourId, it);
        if (!r.ok) {
          setErr(errorMessage(r.body, r.status));
          return;
        }
      }

      if (onSavedToList) {
        onSavedToList();
      } else {
        router.push("/tours");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  function beginEditSchedule(s: TourSchedule) {
    setScheduleModalErr(null);
    setEditingScheduleId(s.id);
    setScheduleEditDraft({
      startDate: isoToDatetimeLocal(s.startDate),
      endDate: isoToDatetimeLocal(s.endDate),
      availableSeats: s.availableSeats != null ? String(s.availableSeats) : "",
      bookedSeats: s.bookedSeats != null ? String(s.bookedSeats) : "",
      priceOverride:
        s.priceOverride != null ? String(s.priceOverride) : "",
      status: s.status ?? "",
    });
  }

  function beginEditItinerary(it: TourItinerary) {
    setEditingItineraryId(it.id);
    setItineraryEditDraft({
      dayNumber: String(it.dayNumber),
      title: it.title ?? "",
      description: it.description ?? "",
    });
  }

  async function handleUpdateSchedule(scheduleId: number) {
    if (mutating) return;
    if (!scheduleEditDraft.startDate || !scheduleEditDraft.endDate) {
      setScheduleModalErr("Lịch khởi hành: cần chọn cả ngày bắt đầu và kết thúc.");
      return;
    }

    const start = new Date(scheduleEditDraft.startDate);
    const end = new Date(scheduleEditDraft.endDate);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
      setScheduleModalErr("Lịch khởi hành: ngày không hợp lệ.");
      return;
    }
    if (end.getTime() < start.getTime()) {
      setScheduleModalErr("Lịch khởi hành: ngày kết thúc phải sau hoặc bằng ngày bắt đầu.");
      return;
    }
    if (start.getTime() <= Date.now()) {
      setScheduleModalErr("Ngày giờ khởi hành phải sau thời điểm hiện tại.");
      return;
    }
    const newDayKey = scheduleEditDraft.startDate.slice(0, 10);
    if (
      localSchedules.some(
        (x) =>
          x.id !== scheduleId &&
          x.status !== "CANCELLED" &&
          x.startDate.slice(0, 10) === newDayKey,
      )
    ) {
      setScheduleModalErr(`Tour đã có lịch khởi hành trong ngày ${newDayKey}, vui lòng chọn ngày khác.`);
      return;
    }
    const durErr = validateScheduleDuration(start, end, fields.durationDays);
    if (durErr) {
      setScheduleModalErr(durErr);
      return;
    }

    setScheduleModalErr(null);
    setErr(null);
    setMutating(true);
    try {
      const a = parseOptionalNumberInt(scheduleEditDraft.availableSeats);
      if (!a.ok) {
        setScheduleModalErr(`Lịch khởi hành: Số chỗ tối đa - ${a.error}`);
        return;
      }
      if (a.value != null && a.value < 1) {
        setScheduleModalErr("Lịch khởi hành: Số chỗ tối đa phải >= 1.");
        return;
      }
      const b = parseOptionalNumberInt(scheduleEditDraft.bookedSeats);
      if (!b.ok) {
        setScheduleModalErr(`Lịch khởi hành: Số chỗ đã đặt - ${b.error}`);
        return;
      }
      if (b.value != null && b.value < 0) {
        setScheduleModalErr("Lịch khởi hành: Số chỗ đã đặt không được âm.");
        return;
      }
      if (a.value != null && b.value != null && b.value > a.value) {
        setScheduleModalErr("Lịch khởi hành: Số chỗ đã đặt không được vượt quá tổng số chỗ.");
        return;
      }
      const p = parseOptionalNumberFloat(scheduleEditDraft.priceOverride);
      if (!p.ok) {
        setScheduleModalErr(`Lịch khởi hành: Giá riêng - ${p.error}`);
        return;
      }
      if (p.value != null && p.value <= 0) {
        setScheduleModalErr("Lịch khởi hành: Giá riêng phải lớn hơn 0đ (hoặc để trống để dùng giá cơ bản).");
        return;
      }

      const status = scheduleEditDraft.status.trim() || undefined;
      const body = {
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        availableSeats: a.value,
        bookedSeats: b.value,
        priceOverride: p.value,
        status,
      };

      const res = await updateTourSchedule(scheduleId, body);
      if (!res.ok) {
        setScheduleModalErr(errorMessage(res.body, res.status));
        return;
      }

      setLocalSchedules((prev) =>
        prev.map((x) => (x.id === scheduleId ? res.data : x)),
      );
      setEditingScheduleId(null);
      toastSuccess("Đã cập nhật lịch khởi hành.");
    } finally {
      setMutating(false);
    }
  }

  async function executeDeleteSchedule(scheduleId: number) {
    setErr(null);
    setMutating(true);
    try {
      const res = await removeTourSchedule(scheduleId);
      if (!res.ok) {
        const msg = errorMessage(res.body, res.status);
        setErr(msg);
        toastError(msg);
        return;
      }
      setLocalSchedules((prev) => prev.filter((x) => x.id !== scheduleId));
      if (editingScheduleId === scheduleId) setEditingScheduleId(null);
      toastSuccess("Đã xóa lịch khởi hành.");
    } finally {
      setMutating(false);
    }
  }

  function handleDeleteSchedule(scheduleId: number) {
    if (mutating) return;
    setPendingConfirm({
      title: "Xác nhận xóa lịch khởi hành",
      message: "Xóa lịch khởi hành này? Hành động này không thể hoàn tác.",
      confirmLabel: "Xóa lịch",
      variant: "danger",
      onConfirm: () => executeDeleteSchedule(scheduleId),
    });
  }

  async function handleUpdateItinerary(itineraryId: number) {
    if (mutating) return;
    const day = Number(itineraryEditDraft.dayNumber);
    if (!Number.isFinite(day) || Math.floor(day) !== day || day < 1) {
      setErr("Lịch trình: dayNumber phải là số nguyên >= 1.");
      return;
    }

    setErr(null);
    setMutating(true);
    try {
      const title = itineraryEditDraft.title.trim() || undefined;
      const description = itineraryEditDraft.description.trim() || undefined;
      const res = await updateTourItinerary(itineraryId, {
        dayNumber: day,
        title,
        description,
      });
      if (!res.ok) {
        setErr(errorMessage(res.body, res.status));
        return;
      }

      setLocalItineraries((prev) =>
        prev.map((x) => (x.id === itineraryId ? res.data : x)),
      );
      setEditingItineraryId(null);
      toastSuccess("Đã cập nhật lịch trình.");
    } finally {
      setMutating(false);
    }
  }

  async function executeDeleteItinerary(itineraryId: number) {
    setErr(null);
    setMutating(true);
    try {
      const res = await removeTourItinerary(itineraryId);
      if (!res.ok) {
        const msg = errorMessage(res.body, res.status);
        setErr(msg);
        toastError(msg);
        return;
      }
      setLocalItineraries((prev) => prev.filter((x) => x.id !== itineraryId));
      if (editingItineraryId === itineraryId) setEditingItineraryId(null);
      toastSuccess("Đã xóa lịch trình.");
    } finally {
      setMutating(false);
    }
  }

  function handleDeleteItinerary(itineraryId: number) {
    if (mutating) return;
    setPendingConfirm({
      title: "Xác nhận xóa lịch trình",
      message: "Xóa lịch trình này? Hành động này không thể hoàn tác.",
      confirmLabel: "Xóa lịch trình",
      variant: "danger",
      onConfirm: () => executeDeleteItinerary(itineraryId),
    });
  }

  // ---------- Transport handlers ----------

  async function handleAddTransport(draft: TransportDraft) {
    if (tourId == null || mutating) return;
    if (!draft.departurePoint.trim() || !draft.arrivalPoint.trim()) {
      setErr("Vận chuyển: cần nhập điểm xuất phát và điểm đến.");
      return;
    }
    setErr(null);
    setMutating(true);
    try {
      const res = await addTourTransport(tourId, {
        supplierId: draft.supplierId ? Number(draft.supplierId) : undefined,
        legOrder: Number(draft.legOrder) || 1,
        vehicleType: draft.vehicleType,
        vehicleDetail: draft.vehicleDetail.trim() || undefined,
        seatClass: draft.seatClass.trim() || undefined,
        departurePoint: draft.departurePoint.trim(),
        arrivalPoint: draft.arrivalPoint.trim(),
        estimatedHours: draft.estimatedHours ? Number(draft.estimatedHours) : undefined,
        notes: draft.notes.trim() || undefined,
      });
      if (!res.ok) { setErr(errorMessage(res.body, res.status)); return; }
      setLocalTransports((prev) => [...prev, res.data]);
      setTransportDrafts((prev) => prev.filter((d) => d !== draft));
    } finally {
      setMutating(false);
    }
  }

  function beginEditTransport(tr: TourTransport) {
    setEditingTransportId(tr.id);
    setTransportEditDraft({
      supplierId: tr.supplierId != null ? String(tr.supplierId) : "",
      legOrder: String(tr.legOrder),
      vehicleType: tr.vehicleType,
      vehicleDetail: tr.vehicleDetail ?? "",
      seatClass: tr.seatClass ?? "",
      departurePoint: tr.departurePoint,
      arrivalPoint: tr.arrivalPoint,
      estimatedHours: tr.estimatedHours != null ? String(tr.estimatedHours) : "",
      notes: tr.notes ?? "",
    });
  }

  async function handleUpdateTransport(transportId: number) {
    if (mutating) return;
    const d = transportEditDraft;
    const legOrder = Number(d.legOrder);
    if (!Number.isFinite(legOrder) || legOrder < 1) {
      const msg = "Thứ tự chặng phải là số nguyên >= 1.";
      setErr(msg);
      toastError(msg);
      return;
    }
    if (
      localTransports.some(
        (x) => x.id !== transportId && Number(x.legOrder) === legOrder,
      )
    ) {
      const msg = `Chặng ${legOrder} đã tồn tại trong tour này, vui lòng chọn thứ tự chặng khác.`;
      setErr(msg);
      toastError(msg);
      return;
    }
    setErr(null);
    setMutating(true);
    try {
      const res = await updateTourTransport(transportId, {
        supplierId: d.supplierId ? Number(d.supplierId) : undefined,
        legOrder: Number(d.legOrder) || 1,
        vehicleType: d.vehicleType,
        vehicleDetail: d.vehicleDetail.trim() || undefined,
        seatClass: d.seatClass.trim() || undefined,
        departurePoint: d.departurePoint.trim(),
        arrivalPoint: d.arrivalPoint.trim(),
        estimatedHours: d.estimatedHours ? Number(d.estimatedHours) : undefined,
        notes: d.notes.trim() || undefined,
      });
      if (!res.ok) { setErr(errorMessage(res.body, res.status)); return; }
      setLocalTransports((prev) => prev.map((x) => x.id === transportId ? res.data : x));
      setEditingTransportId(null);
      toastSuccess("Đã cập nhật chặng vận chuyển.");
    } finally {
      setMutating(false);
    }
  }

  async function executeDeleteTransport(transportId: number) {
    setErr(null);
    setMutating(true);
    try {
      const res = await removeTourTransport(transportId);
      if (!res.ok) {
        const msg = errorMessage(res.body, res.status);
        setErr(msg);
        toastError(msg);
        return;
      }
      setLocalTransports((prev) => prev.filter((x) => x.id !== transportId));
      if (editingTransportId === transportId) setEditingTransportId(null);
      toastSuccess("Đã xóa chặng vận chuyển.");
    } finally {
      setMutating(false);
    }
  }

  function handleDeleteTransport(transportId: number) {
    if (mutating) return;
    setPendingConfirm({
      title: "Xác nhận xóa chặng vận chuyển",
      message: "Bạn có chắc muốn xóa chặng vận chuyển này?",
      confirmLabel: "Xóa chặng",
      variant: "danger",
      onConfirm: () => executeDeleteTransport(transportId),
    });
  }

  // ---------- Accommodation handlers ----------

  async function handleAddAccommodation(itineraryId: number) {
    if (mutating) return;
    if (!accomDraft.hotelName.trim()) {
      setErr("Lưu trú: cần nhập tên khách sạn.");
      return;
    }
    setErr(null);
    setMutating(true);
    try {
      const res = await addItineraryAccommodation(itineraryId, {
        supplierId: accomDraft.supplierId ? Number(accomDraft.supplierId) : undefined,
        hotelName: accomDraft.hotelName.trim(),
        starRating: accomDraft.starRating ? Number(accomDraft.starRating) : undefined,
        roomType: accomDraft.roomType.trim() || undefined,
        checkInNote: accomDraft.checkInNote.trim() || undefined,
        checkOutNote: accomDraft.checkOutNote.trim() || undefined,
        address: accomDraft.address.trim() || undefined,
        mapUrl: accomDraft.mapUrl.trim() || undefined,
      });
      if (!res.ok) { setErr(errorMessage(res.body, res.status)); return; }
      setLocalItineraries((prev) => prev.map((it) =>
        it.id === itineraryId
          ? { ...it, accommodations: [...(it.accommodations ?? []), res.data] }
          : it
      ));
      setAddingAccomForItinerary(null);
      setAccomDraft(emptyAccommodationDraft());
      toastSuccess("Đã thêm lưu trú.");
    } finally {
      setMutating(false);
    }
  }

  async function executeDeleteAccommodation(itineraryId: number, accommodationId: number) {
    setErr(null);
    setMutating(true);
    try {
      const res = await removeItineraryAccommodation(accommodationId);
      if (!res.ok) {
        const msg = errorMessage(res.body, res.status);
        setErr(msg);
        toastError(msg);
        return;
      }
      setLocalItineraries((prev) => prev.map((it) =>
        it.id === itineraryId
          ? { ...it, accommodations: (it.accommodations ?? []).filter((a) => a.id !== accommodationId) }
          : it
      ));
      toastSuccess("Đã xóa khách sạn.");
    } finally {
      setMutating(false);
    }
  }

  function handleDeleteAccommodation(itineraryId: number, accommodationId: number) {
    if (mutating) return;
    setPendingConfirm({
      title: "Xác nhận xóa lưu trú",
      message: "Bạn có chắc muốn xóa khách sạn này?",
      confirmLabel: "Xóa khách sạn",
      variant: "danger",
      onConfirm: () => executeDeleteAccommodation(itineraryId, accommodationId),
    });
  }

  // ---------- Meal handlers ----------

  async function handleAddMeal(itineraryId: number) {
    if (mutating) return;
    setErr(null);
    setMutating(true);
    try {
      const res = await addItineraryMeal(itineraryId, {
        supplierId: mealDraft.supplierId ? Number(mealDraft.supplierId) : undefined,
        mealType: mealDraft.mealType,
        restaurantName: mealDraft.restaurantName.trim() || undefined,
        menuStyle: mealDraft.menuStyle.trim() || undefined,
        dietaryNotes: mealDraft.dietaryNotes.trim() || undefined,
      });
      if (!res.ok) { setErr(errorMessage(res.body, res.status)); return; }
      setLocalItineraries((prev) => prev.map((it) =>
        it.id === itineraryId
          ? { ...it, meals: [...(it.meals ?? []), res.data] }
          : it
      ));
      setAddingMealForItinerary(null);
      setMealDraft(emptyMealDraft());
      toastSuccess("Đã thêm bữa ăn.");
    } finally {
      setMutating(false);
    }
  }

  async function executeDeleteMeal(itineraryId: number, mealId: number) {
    setErr(null);
    setMutating(true);
    try {
      const res = await removeItineraryMeal(mealId);
      if (!res.ok) {
        const msg = errorMessage(res.body, res.status);
        setErr(msg);
        toastError(msg);
        return;
      }
      setLocalItineraries((prev) => prev.map((it) =>
        it.id === itineraryId
          ? { ...it, meals: (it.meals ?? []).filter((m) => m.id !== mealId) }
          : it
      ));
      toastSuccess("Đã xóa bữa ăn.");
    } finally {
      setMutating(false);
    }
  }

  function handleDeleteMeal(itineraryId: number, mealId: number) {
    if (mutating) return;
    setPendingConfirm({
      title: "Xác nhận xóa bữa ăn",
      message: "Bạn có chắc muốn xóa bữa ăn này?",
      confirmLabel: "Xóa bữa ăn",
      variant: "danger",
      onConfirm: () => executeDeleteMeal(itineraryId, mealId),
    });
  }

  async function handleCreateScheduleInModal() {
    if (mutating) return;
    if (mode === "edit" && tourId == null) return;
    if (!addScheduleDraft.startDate || !addScheduleDraft.endDate) {
      setAddScheduleErr("Cần chọn cả ngày bắt đầu và ngày kết thúc.");
      return;
    }
    const start = new Date(addScheduleDraft.startDate);
    const end = new Date(addScheduleDraft.endDate);
    if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
      setAddScheduleErr("Ngày không hợp lệ.");
      return;
    }
    if (end.getTime() < start.getTime()) {
      setScheduleModalErr("Lịch khởi hành: ngày kết thúc phải sau hoặc bằng ngày bắt đầu.");
      return;
    }
    if (start.getTime() <= Date.now()) {
      setAddScheduleErr("Ngày giờ khởi hành phải sau thời điểm hiện tại.");
      return;
    }
    const newDayKey = addScheduleDraft.startDate.slice(0, 10);
    const existingList = mode === "edit" ? localSchedules : scheduleDrafts;
    if (
      existingList.some(
        (x) => x.status !== "CANCELLED" && x.startDate.slice(0, 10) === newDayKey,
      )
    ) {
      setAddScheduleErr(`Tour đã có lịch khởi hành trong ngày ${newDayKey}, vui lòng chọn ngày khác.`);
      return;
    }
    if (end.getTime() < start.getTime()) {
      setAddScheduleErr("Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.");
      return;
    }
    const durErr = validateScheduleDuration(start, end, fields.durationDays);
    if (durErr) {
      setAddScheduleErr(durErr);
      return;
    }
    const a = parseOptionalNumberInt(addScheduleDraft.availableSeats);
    if (!a.ok) {
      setAddScheduleErr(`Số chỗ khả dụng - ${a.error}`);
      return;
    }
    if (a.value != null && a.value < 1) {
      setAddScheduleErr("Số chỗ khả dụng phải >= 1.");
      return;
    }
    const b = parseOptionalNumberInt(addScheduleDraft.bookedSeats);
    if (!b.ok) {
      setAddScheduleErr(`Số chỗ đã đặt - ${b.error}`);
      return;
    }
    if (a.value != null && b.value != null && b.value > a.value) {
      setAddScheduleErr("Số chỗ đã đặt không được vượt quá tổng số chỗ.");
      return;
    }
    const p = parseOptionalNumberFloat(addScheduleDraft.priceOverride);
    if (!p.ok) {
      setAddScheduleErr(`Giá riêng - ${p.error}`);
      return;
    }
    if (p.value != null && p.value <= 0) {
      setAddScheduleErr("Giá riêng phải lớn hơn 0đ (hoặc để trống để dùng giá cơ bản).");
      return;
    }
    setAddScheduleErr(null);
    if (mode === "create") {
      setScheduleDrafts((prev) => [...prev, { ...addScheduleDraft }]);
      setAddScheduleOpen(false);
      setAddScheduleDraft(emptyScheduleDraft());
      toastSuccess("Đã thêm lịch khởi hành vào danh sách tạo mới.");
      return;
    }
    if (tourId == null) return;
    setMutating(true);
    try {
      const res = await addTourSchedule(tourId, {
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        availableSeats: a.value,
        bookedSeats: b.value,
        priceOverride: p.value,
        status: addScheduleDraft.status.trim() || undefined,
      });
      if (!res.ok) {
        setAddScheduleErr(errorMessage(res.body, res.status));
        return;
      }
      setLocalSchedules((prev) => [...prev, res.data]);
      setAddScheduleOpen(false);
      setAddScheduleDraft(emptyScheduleDraft());
      toastSuccess("Đã thêm lịch khởi hành mới.");
    } finally {
      setMutating(false);
    }
  }

  async function handleCreateItineraryInModal() {
    if (mutating) return;
    if (mode === "edit" && tourId == null) return;
    const day = Number(addItineraryDraft.dayNumber);
    if (!Number.isFinite(day) || Math.floor(day) !== day || day < 1) {
      setAddItineraryErr("Ngày số phải là số nguyên >= 1.");
      return;
    }
    const existingDays = mode === "edit" ? localItineraries : itineraryDrafts;
    if (existingDays.some((x) => Number(x.dayNumber) === day)) {
      setAddItineraryErr(`Lịch trình Ngày ${day} đã tồn tại trong tour này.`);
      return;
    }
    setAddItineraryErr(null);
    if (mode === "create") {
      setItineraryDrafts((prev) => [...prev, { ...addItineraryDraft }]);
      setAddItineraryOpen(false);
      setAddItineraryDraft({
        dayNumber: String(itineraryDrafts.length + 2),
        title: "",
        description: "",
      });
      toastSuccess("Đã thêm ngày lịch trình vào danh sách tạo mới.");
      return;
    }
    if (tourId == null) return;
    setMutating(true);
    try {
      const res = await addTourItinerary(tourId, {
        dayNumber: day,
        title: addItineraryDraft.title.trim() || undefined,
        description: addItineraryDraft.description.trim() || undefined,
      });
      if (!res.ok) {
        setAddItineraryErr(errorMessage(res.body, res.status));
        return;
      }
      setLocalItineraries((prev) => [...prev, res.data]);
      setAddItineraryOpen(false);
      setAddItineraryDraft({ dayNumber: String(localItineraries.length + 2), title: "", description: "" });
      toastSuccess("Đã thêm ngày lịch trình mới.");
    } finally {
      setMutating(false);
    }
  }

  async function handleCreateTransportInModal() {
    if (tourId == null || mutating) return;
    if (!addTransportDraft.departurePoint.trim() || !addTransportDraft.arrivalPoint.trim()) {
      setAddTransportErr("Cần nhập điểm xuất phát và điểm đến.");
      return;
    }
    const legOrder = Number(addTransportDraft.legOrder);
    if (!Number.isFinite(legOrder) || legOrder < 1) {
      setAddTransportErr("Thứ tự chặng phải là số nguyên >= 1.");
      return;
    }
    if (localTransports.some((x) => Number(x.legOrder) === legOrder)) {
      setAddTransportErr(`Chặng ${legOrder} đã tồn tại trong tour này, vui lòng chọn thứ tự chặng khác.`);
      return;
    }
    setAddTransportErr(null);
    setMutating(true);
    try {
      const res = await addTourTransport(tourId, {
        supplierId: addTransportDraft.supplierId ? Number(addTransportDraft.supplierId) : undefined,
        legOrder,
        vehicleType: addTransportDraft.vehicleType,
        vehicleDetail: addTransportDraft.vehicleDetail.trim() || undefined,
        seatClass: addTransportDraft.seatClass.trim() || undefined,
        departurePoint: addTransportDraft.departurePoint.trim(),
        arrivalPoint: addTransportDraft.arrivalPoint.trim(),
        estimatedHours: addTransportDraft.estimatedHours ? Number(addTransportDraft.estimatedHours) : undefined,
        notes: addTransportDraft.notes.trim() || undefined,
      });
      if (!res.ok) {
        setAddTransportErr(errorMessage(res.body, res.status));
        return;
      }
      setLocalTransports((prev) => [...prev, res.data]);
      setAddTransportOpen(false);
      setAddTransportDraft(emptyTransportDraft(localTransports.length + 2));
      toastSuccess("Đã thêm chặng vận chuyển mới.");
    } finally {
      setMutating(false);
    }
  }

  async function saveNewSchedulesOnly() {
    if (mode !== "edit" || tourId == null) return;
    setErr(null);
    const schedulesToCreate: CreateTourScheduleInput[] = [];
    for (const d of scheduleDrafts) {
      if (isEmptyScheduleDraft(d)) continue;
      if (!d.startDate || !d.endDate) {
        setErr(
          "Lịch khởi hành: cần chọn cả ngày bắt đầu và ngày kết thúc.",
        );
        return;
      }
      const start = new Date(d.startDate);
      const end = new Date(d.endDate);
      if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) {
        setErr("Lịch khởi hành: ngày không hợp lệ.");
        return;
      }
      if (end.getTime() < start.getTime()) {
        setErr("Lịch khởi hành: ngày kết thúc phải sau hoặc bằng ngày bắt đầu.");
        return;
      }
      const durErr = validateScheduleDuration(start, end, fields.durationDays);
      if (durErr) {
        setErr(durErr);
        return;
      }

      const a = parseOptionalNumberInt(d.availableSeats);
      if (!a.ok) {
        setErr(`Lịch khởi hành: availableSeats - ${a.error}`);
        return;
      }
      const b = parseOptionalNumberInt(d.bookedSeats);
      if (!b.ok) {
        setErr(`Lịch khởi hành: bookedSeats - ${b.error}`);
        return;
      }
      const p = parseOptionalNumberFloat(d.priceOverride);
      if (!p.ok) {
        setErr(`Lịch khởi hành: priceOverride - ${p.error}`);
        return;
      }

      const status = d.status.trim() || undefined;
      schedulesToCreate.push({
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        availableSeats: a.value,
        bookedSeats: b.value,
        priceOverride: p.value,
        status,
      });
    }

    if (schedulesToCreate.length === 0) {
      setErr("Chưa có lịch khởi hành mới hợp lệ để lưu.");
      return;
    }

    setSavingNewSchedules(true);
    try {
      for (const s of schedulesToCreate) {
        const r = await addTourSchedule(tourId, s);
        if (!r.ok) {
          setErr(errorMessage(r.body, r.status));
          return;
        }
        setLocalSchedules((prev) => [...prev, r.data]);
      }
      setScheduleDrafts([]);
      router.refresh();
    } finally {
      setSavingNewSchedules(false);
    }
  }

  async function saveNewItinerariesOnly() {
    if (mode !== "edit" || tourId == null) return;
    setErr(null);
    const itinerariesToCreate: CreateTourItineraryInput[] = [];
    for (const it of itineraryDrafts) {
      if (isEmptyItineraryDraft(it)) continue;
      const day = Number(it.dayNumber);
      if (!Number.isFinite(day) || Math.floor(day) !== day || day < 1) {
        setErr("Lịch trình: dayNumber phải là số nguyên >= 1.");
        return;
      }
      const title = it.title.trim() || undefined;
      const description = it.description.trim() || undefined;
      itinerariesToCreate.push({
        dayNumber: day,
        title,
        description,
      });
    }

    if (itinerariesToCreate.length === 0) {
      setErr("Chưa có lịch trình mới hợp lệ để lưu.");
      return;
    }

    setSavingNewItineraries(true);
    try {
      for (const it of itinerariesToCreate) {
        const r = await addTourItinerary(tourId, it);
        if (!r.ok) {
          setErr(errorMessage(r.body, r.status));
          return;
        }
        setLocalItineraries((prev) => [...prev, r.data]);
      }
      setItineraryDrafts([]);
      router.refresh();
    } finally {
      setSavingNewItineraries(false);
    }
  }

  const disabled =
    saving ||
    savingNewSchedules ||
    savingNewItineraries ||
    locations.length === 0;

  return (
    <form noValidate className="w-full space-y-6" onSubmit={onSubmit}>
      <Link
        href="/tours"
        className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-sky-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Về danh sách
      </Link>

      {locations.length === 0 ? (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Thiếu địa điểm. Chạy seed / kiểm tra API locations.
        </p>
      ) : null}

      {err ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {err}
        </p>
      ) : null}

      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            Thông tin cơ bản &amp; Nội dung tour
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Các trường có dấu <span className="font-semibold text-red-500">*</span> là bắt buộc.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
        <div
          className="sm:col-span-2"
          data-field-error={fieldErrors.name ? "true" : undefined}
        >
          <label className="mb-1.5 block text-sm text-slate-600">
            Tên tour *
          </label>
          <input
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 ${
              fieldErrors.name ? "border-red-400" : "border-slate-200"
            }`}
          />
          {fieldErrors.name ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
          <AdminLocationPicker
            label="Điểm khởi hành *"
            value={fields.departureLocationId}
            locations={locationList}
            error={fieldErrors.departureLocationId}
            onChange={(v) => set("departureLocationId", v)}
            onLocationAdded={(loc) =>
              setLocationList((prev) =>
                prev.some((x) => x.id === loc.id) ? prev : [...prev, loc],
              )
            }
          />
          <AdminLocationPicker
            label="Điểm đến *"
            value={fields.destinationLocationId}
            locations={locationList}
            error={fieldErrors.destinationLocationId}
            onChange={(v) => set("destinationLocationId", v)}
            onLocationAdded={(loc) =>
              setLocationList((prev) =>
                prev.some((x) => x.id === loc.id) ? prev : [...prev, loc],
              )
            }
          />
        </div>
        {mode === "edit" && initialDetail?.id != null ? (
          <div>
            <label className="mb-1.5 block text-sm text-slate-600">
              Mã tour
            </label>
            <input
              type="text"
              disabled
              readOnly
              value={
                initialDetail.slug?.trim()
                  ? initialDetail.slug.trim().toUpperCase()
                  : `TB${String(initialDetail.id).padStart(5, "0")}`
              }
              className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 font-mono text-sm font-semibold text-slate-600"
            />
          </div>
        ) : null}
        <div>
          <label className="mb-1.5 block text-sm text-slate-600">Slug</label>
          <input
            value={fields.slug}
            onChange={(e) => set("slug", e.target.value)}
            placeholder="tour-mien-bac"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          />
        </div>
        <div data-field-error={fieldErrors.durationDays ? "true" : undefined}>
          <label className="mb-1.5 block text-sm text-slate-600">
            Số ngày *
          </label>
          <input
            type="number"
            min={1}
            value={fields.durationDays}
            onChange={(e) => set("durationDays", e.target.value)}
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 ${
              fieldErrors.durationDays ? "border-red-400" : "border-slate-200"
            }`}
          />
          {fieldErrors.durationDays ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.durationDays}
            </p>
          ) : null}
        </div>
        <div data-field-error={fieldErrors.basePrice ? "true" : undefined}>
          <label className="mb-1.5 block text-sm text-slate-600">
            Giá cơ bản / Người lớn (VND) *
          </label>
          <FormattedPriceInput
            value={fields.basePrice}
            onChange={(v) => set("basePrice", v)}
            placeholder="VD: 4.390.000"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 ${
              fieldErrors.basePrice ? "border-red-400" : "border-slate-200"
            }`}
          />
          {fieldErrors.basePrice ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.basePrice}
            </p>
          ) : null}
          {fields.basePrice && Number(fields.basePrice) > 0 ? (
            <p className="mt-1 text-xs text-slate-500">
              Trẻ em (2–11t):{" "}
              <strong className="text-slate-700">
                {new Intl.NumberFormat("vi-VN").format(
                  Math.round(Number(fields.basePrice) * 0.5),
                )}
                đ
              </strong>{" "}
              (50%) · Em bé (&lt;2t):{" "}
              <strong className="text-emerald-700">Miễn phí (0đ)</strong>
            </p>
          ) : (
            <p className="mt-1 text-xs text-slate-400">
              Quy tắc tự động: Trẻ em (2–11t) = 50% giá · Em bé (&lt;2t) = 0đ
            </p>
          )}
        </div>
        <div data-field-error={fieldErrors.discountPercent ? "true" : undefined}>
          <label className="mb-1.5 block text-sm text-slate-600">
            Giảm giá tour (%)
          </label>
          <input
            type="number"
            min={0}
            max={99}
            step="1"
            value={fields.discountPercent}
            onChange={(e) => {
              const val = e.target.value;
              const num = Number(val);
              const validDiscount = Number.isFinite(num) && num > 0 && num <= 99;
              setFields((prev) => ({
                ...prev,
                discountPercent: val,
                isFeatured: validDiscount ? prev.isFeatured : false,
              }));
            }}
            placeholder="0 (tối đa 99%)"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 ${
              fieldErrors.discountPercent ||
              (fields.discountPercent.trim() !== "" &&
                (Number(fields.discountPercent) < 0 ||
                  Number(fields.discountPercent) > 99 ||
                  !Number.isFinite(Number(fields.discountPercent))))
                ? "border-red-400"
                : "border-slate-200"
            }`}
          />
          {fieldErrors.discountPercent ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.discountPercent}
            </p>
          ) : fields.discountPercent.trim() !== "" &&
            (Number(fields.discountPercent) < 0 ||
              Number(fields.discountPercent) > 99 ||
              !Number.isFinite(Number(fields.discountPercent))) ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              Giảm giá tour (%) chỉ hợp lệ từ 0% đến 99%.
            </p>
          ) : fields.discountPercent &&
          Number(fields.discountPercent) > 0 &&
          Number(fields.discountPercent) <= 99 &&
          fields.basePrice &&
          Number(fields.basePrice) > 0 ? (
            <p className="mt-1 text-xs text-emerald-600">
              Giá sau giảm:{" "}
              <strong>
                {new Intl.NumberFormat("vi-VN").format(
                  Math.round(
                    Number(fields.basePrice) *
                      (1 - Number(fields.discountPercent) / 100),
                  ),
                )}
                đ
              </strong>
            </p>
          ) : (
            <p className="mt-1 text-xs text-slate-400">
              Chỉ tour đang giảm giá (1% – 99%) mới được bật Tour nổi bật.
            </p>
          )}
        </div>
        <div
          data-field-error={fieldErrors.singleRoomSupplement ? "true" : undefined}
        >
          <label className="mb-1.5 block text-sm text-slate-600">
            Phụ thu phòng đơn (VND / suất)
          </label>
          <FormattedPriceInput
            value={fields.singleRoomSupplement}
            onChange={(v) => set("singleRoomSupplement", v)}
            placeholder="VD: 500.000 (bỏ trống nếu không áp dụng)"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 ${
              fieldErrors.singleRoomSupplement
                ? "border-red-400"
                : "border-slate-200"
            }`}
          />
          {fieldErrors.singleRoomSupplement ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.singleRoomSupplement}
            </p>
          ) : null}
        </div>
        <div data-field-error={fieldErrors.maxPeople ? "true" : undefined}>
          <label className="mb-1.5 block text-sm text-slate-600">
            Số khách tối đa
          </label>
          <input
            type="number"
            min={1}
            value={fields.maxPeople}
            onChange={(e) => set("maxPeople", e.target.value)}
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-900 ${
              fieldErrors.maxPeople ? "border-red-400" : "border-slate-200"
            }`}
          />
          {fieldErrors.maxPeople ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.maxPeople}
            </p>
          ) : null}
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-slate-600">
            Dòng tour
          </label>
          <select
            value={fields.tourLine}
            onChange={(e) => set("tourLine", e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          >
            <option value="PREMIUM">Cao cấp</option>
            <option value="STANDARD">Tiêu chuẩn</option>
            <option value="ECONOMY">Tiết kiệm</option>
            <option value="GOOD_VALUE">Giá tốt</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-slate-600">
            Phương tiện
          </label>
          <select
            value={fields.transportType}
            onChange={(e) => set("transportType", e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          >
            <option value="BUS">Xe khách</option>
            <option value="FLIGHT">Máy bay</option>
            <option value="MIXED">Kết hợp</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm text-slate-600">
            URL ảnh đại diện
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <input
              ref={thumbInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                void onThumbFile(f);
                e.target.value = "";
              }}
            />
            <div className="min-w-0 flex-1 space-y-2">
              <input
                type="url"
                value={fields.thumbnailUrl}
                onChange={(e) => {
                  const raw = e.target.value;
                  try {
                    if (raw.includes("google.com/imgres")) {
                      const u = new URL(raw);
                      const direct = u.searchParams.get("imgurl");
                      if (direct) {
                        set("thumbnailUrl", direct);
                        toastSuccess("Đã tự động trích xuất link ảnh trực tiếp từ Google Images.");
                        return;
                      }
                    }
                  } catch {
                    // ignore invalid URL while typing
                  }
                  set("thumbnailUrl", raw);
                }}
                placeholder="https://... (link ảnh trực tiếp .jpg/.png/.webp)"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
              />
              {fields.thumbnailUrl.includes("google.com/imgres") ? (
                <p className="text-xs font-medium text-amber-700">
                  Link này là trang xem trước Google Images (HTML), không phải link ảnh trực tiếp. Hãy chuột phải vào ảnh → &quot;Sao chép địa chỉ hình ảnh&quot; hoặc dùng nút Tải ảnh lên.
                </p>
              ) : null}
              <button
                type="button"
                disabled={uploadingThumb}
                onClick={() => thumbInputRef.current?.click()}
                className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm text-slate-800 hover:bg-slate-100 disabled:opacity-50"
              >
                {uploadingThumb ? "Đang tải…" : "Tải ảnh lên (Cloudinary / S3)"}
              </button>
            </div>
            {fields.thumbnailUrl.trim() ? (
              <div className="w-full shrink-0 sm:w-40">
                <TourImagePreview
                  url={fields.thumbnailUrl.trim()}
                  name="Ảnh đại diện"
                  className="max-h-28"
                />
              </div>
            ) : null}
          </div>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm text-slate-600">
            Ảnh bổ sung (thư viện)
          </label>
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              void onGalleryFile(f);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            disabled={uploadingGallery || (mode === "edit" && tourId == null)}
            onClick={() => galleryInputRef.current?.click()}
            className="mb-3 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm text-slate-800 hover:bg-slate-100 disabled:opacity-50"
          >
            {uploadingGallery ? "Đang tải…" : "Thêm ảnh vào thư viện"}
          </button>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mode === "create"
              ? pendingGallery.map((p) => (
                  <div
                    key={p.id}
                    className="relative overflow-hidden rounded-lg border border-slate-200"
                  >
                    <TourImagePreview
                      url={p.imageUrl}
                      name="Ảnh tour"
                      className="aspect-[16/10]"
                    />
                    <button
                      type="button"
                      onClick={() => removePendingRow(p.id)}
                      className="absolute right-2 top-2 rounded bg-white/90 px-2 py-0.5 text-xs text-red-700 shadow"
                    >
                      Xóa
                    </button>
                  </div>
                ))
              : localImages.map((im) => (
                  <div
                    key={im.id}
                    className="relative overflow-hidden rounded-lg border border-slate-200"
                  >
                    <TourImagePreview
                      url={im.imageUrl}
                      name="Ảnh tour"
                      className="aspect-[16/10]"
                    />
                    <button
                      type="button"
                      disabled={mutating}
                      onClick={() => void removeGalleryRow(im)}
                      className="absolute right-2 top-2 rounded bg-white/90 px-2 py-0.5 text-xs text-red-700 shadow disabled:opacity-50"
                    >
                      Xóa
                    </button>
                  </div>
                ))}
          </div>
          {mode === "create" && !pendingGallery.length ? (
            <p className="text-xs text-slate-500">
              Tùy chọn. Có thể thêm sau khi đã tạo tour (mục sửa tour).
            </p>
          ) : null}
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm text-slate-600">Mô tả</label>
          <textarea
            rows={4}
            value={fields.description}
            onChange={(e) => set("description", e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm text-slate-600">
            Dịch vụ bao gồm
          </label>
          <textarea
            rows={3}
            value={fields.inclusions}
            onChange={(e) => set("inclusions", e.target.value)}
            placeholder="VD: Vé máy bay khứ hồi, Khách sạn 4 sao, Ăn sáng mỗi ngày..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm text-slate-600">
            Dịch vụ không bao gồm
          </label>
          <textarea
            rows={3}
            value={fields.exclusions}
            onChange={(e) => set("exclusions", e.target.value)}
            placeholder="VD: Visa, Chi phí cá nhân, Bữa ăn tự chọn..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm text-slate-600">
            Chính sách hủy tour
          </label>
          <textarea
            rows={3}
            value={fields.cancellationPolicy}
            onChange={(e) => set("cancellationPolicy", e.target.value)}
            placeholder="VD: Hủy trước 15 ngày: hoàn 100%. Hủy trước 7 ngày: hoàn 50%..."
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-slate-900"
          />
        </div>
        {allTags.length > 0 ? (
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm text-slate-600">
              Danh mục / Nhãn tour
            </label>
            <div className="flex flex-wrap gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
              {allTags.map((tag) => {
                const checked = selectedTagIds.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() =>
                      setSelectedTagIds((prev) =>
                        checked
                          ? prev.filter((id) => id !== tag.id)
                          : [...prev, tag.id],
                      )
                    }
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      checked
                        ? "bg-sky-600 text-white shadow-xs"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-sky-300"
                    }`}
                  >
                    {tag.name}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:col-span-2">
          <div className="flex items-center gap-2">
            <input
              id="isActive"
              type="checkbox"
              checked={fields.isActive}
              onChange={(e) => set("isActive", e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 bg-white"
            />
            <label htmlFor="isActive" className="text-sm text-slate-700">
              Tour đang mở bán
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input
              id="isFeatured"
              type="checkbox"
              disabled={
                !(
                  Number(fields.discountPercent) > 0 &&
                  Number(fields.discountPercent) <= 99
                )
              }
              checked={
                fields.isFeatured &&
                Number(fields.discountPercent) > 0 &&
                Number(fields.discountPercent) <= 99
              }
              onChange={(e) => set("isFeatured", e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 bg-white disabled:cursor-not-allowed disabled:opacity-50"
            />
            <label
              htmlFor="isFeatured"
              className={`text-sm ${
                Number(fields.discountPercent) > 0 &&
                Number(fields.discountPercent) <= 99
                  ? "text-slate-700"
                  : "text-slate-400"
              }`}
            >
              Tour nổi bật (trang chủ, /tours?featured=true — yêu cầu giảm giá 1% – 99%)
            </label>
          </div>
        </div>
      </div>
      </div>

      {mode === "edit" ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Chặng vận chuyển hiện có ({localTransports.length})
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={transportFilterQuery}
                onChange={(e) => setTransportFilterQuery(e.target.value)}
                placeholder="Lọc điểm đi/đến, đơn vị..."
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
              />
              <select
                value={transportFilterVehicle}
                onChange={(e) => setTransportFilterVehicle(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
              >
                <option value="">Tất cả phương tiện</option>
                {Object.entries(VEHICLE_TYPE_LABELS).map(([k, lbl]) => (
                  <option key={k} value={k}>
                    {lbl}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  setAddTransportErr(null);
                  setAddTransportDraft(emptyTransportDraft(localTransports.length + 1));
                  setAddTransportOpen(true);
                }}
                className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500"
              >
                + Thêm mới
              </button>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {localTransports.length === 0 ? (
              <p className="text-sm text-slate-500">Chưa có chặng vận chuyển nào.</p>
            ) : null}
            {localTransports
              .filter((tr) => {
                if (
                  transportFilterVehicle &&
                  tr.vehicleType !== transportFilterVehicle
                ) {
                  return false;
                }
                const q = transportFilterQuery.trim().toLowerCase();
                if (!q) return true;
                const hay = [
                  tr.departurePoint,
                  tr.arrivalPoint,
                  tr.vehicleDetail,
                  tr.supplier?.name,
                  `chặng ${tr.legOrder}`,
                ]
                  .filter(Boolean)
                  .join(" ")
                  .toLowerCase();
                return hay.includes(q);
              })
              .map((tr) => (
              <div
                key={tr.id}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-semibold text-slate-800">
                      Chặng {tr.legOrder}:
                    </span>{" "}
                    {VEHICLE_TYPE_LABELS[tr.vehicleType as VehicleType] ?? tr.vehicleType}{" "}
                    {tr.vehicleDetail ? `(${tr.vehicleDetail})` : ""}
                    <div className="mt-1 text-slate-600">
                      {tr.departurePoint} → {tr.arrivalPoint}
                      {tr.estimatedHours ? ` · ${tr.estimatedHours}h` : ""}
                    </div>
                    {tr.supplier ? (
                      <div className="mt-0.5 text-slate-500">
                        Đơn vị: {tr.supplier.name}
                      </div>
                    ) : null}
                  </div>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => beginEditTransport(tr)}
                      disabled={mutating}
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteTransport(tr.id)}
                      disabled={mutating}
                      className="rounded-lg border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {mode === "edit" ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="whitespace-nowrap text-sm font-semibold text-slate-800">
                Lịch khởi hành hiện có ({localSchedules.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {localSchedules.length > 0 ? (
                  <>
                    <input
                      type="text"
                      value={scheduleFilterQuery}
                      onChange={(e) => {
                        setScheduleFilterQuery(e.target.value);
                        setSchedulePage(1);
                      }}
                      placeholder="Lọc ngày, giá..."
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
                    />
                    <select
                      value={scheduleFilterStatus}
                      onChange={(e) => {
                        setScheduleFilterStatus(e.target.value);
                        setSchedulePage(1);
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
                    >
                      <option value="">Tất cả trạng thái</option>
                      <option value="OPEN">OPEN</option>
                      <option value="CLOSED">CLOSED</option>
                    </select>
                  </>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setAddScheduleErr(null);
                    setAddScheduleDraft(emptyScheduleDraft());
                    setAddScheduleOpen(true);
                  }}
                  className="whitespace-nowrap rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  + Thêm mới
                </button>
              </div>
            </div>
            <div className="mt-3">
              {(() => {
                const filteredSchedules = localSchedules.filter((s) => {
                  if (scheduleFilterStatus && (s.status ?? "") !== scheduleFilterStatus) {
                    return false;
                  }
                  const q = scheduleFilterQuery.trim().toLowerCase();
                  if (!q) return true;
                  const hay = [
                    formatDateTimeVi(s.startDate),
                    formatDateTimeVi(s.endDate),
                    s.priceOverride != null ? String(s.priceOverride) : "",
                    s.status ?? "",
                  ]
                    .join(" ")
                    .toLowerCase();
                  return hay.includes(q);
                });
                const schedPageSize = 5;
                const schedTotalPages = Math.max(1, Math.ceil(filteredSchedules.length / schedPageSize));
                const safeSchedPage = Math.min(schedulePage, schedTotalPages);
                const pagedSchedules = filteredSchedules.slice(
                  (safeSchedPage - 1) * schedPageSize,
                  safeSchedPage * schedPageSize,
                );
                if (!filteredSchedules.length) {
                  return (
                    <p className="text-sm text-slate-500">
                      {localSchedules.length ? "Không có lịch khởi hành phù hợp bộ lọc." : "Chưa có lịch khởi hành."}
                    </p>
                  );
                }
                return (
                  <>
                    <div className="grid gap-3 md:grid-cols-2">
                    {pagedSchedules.map((s) => {
                      const isLocked =
                        new Date(s.startDate).getTime() < Date.now() ||
                        (s.bookedSeats ?? 0) > 0;
                      return (
                      <div
                        key={s.id}
                        className="rounded-lg border border-slate-200 bg-white p-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-sm font-medium text-slate-900">
                              {formatDateTimeVi(s.startDate)} -{" "}
                              {formatDateTimeVi(s.endDate)}
                            </div>
                            <div className="mt-1 text-xs text-slate-600">
                              Chỗ:{" "}
                              {s.availableSeats != null
                                ? String(s.availableSeats)
                                : "—"}{" "}
                              / Đã đặt:{" "}
                              {s.bookedSeats != null
                                ? String(s.bookedSeats)
                                : "—"}{" "}
                              {s.priceOverride != null
                                ? `| Giá riêng: ${new Intl.NumberFormat("vi-VN").format(s.priceOverride)}đ`
                                : ""}
                            </div>
                            {s.status ? (
                              <div className="mt-1 text-xs text-slate-600">
                                Trạng thái: {s.status}
                              </div>
                            ) : null}
                          </div>
                          <div className="flex flex-col items-end gap-1.5">
                            {isLocked ? (
                              <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-500">
                                {(s.bookedSeats ?? 0) > 0
                                  ? "Đã có khách (chỉ xem)"
                                  : "Đã qua (chỉ xem)"}
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => beginEditSchedule(s)}
                                  disabled={mutating}
                                  className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                                >
                                  Sửa
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void handleDeleteSchedule(s.id)}
                                  disabled={mutating}
                                  className="rounded-lg border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                                >
                                  Xóa
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      );
                    })}
                    </div>
                    {schedTotalPages > 1 ? (
                      <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600">
                        <span>
                          Trang {safeSchedPage} / {schedTotalPages} ({filteredSchedules.length} lịch)
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            disabled={safeSchedPage <= 1}
                            onClick={() => setSchedulePage(Math.max(1, safeSchedPage - 1))}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40"
                          >
                            Trước
                          </button>
                          <button
                            type="button"
                            disabled={safeSchedPage >= schedTotalPages}
                            onClick={() => setSchedulePage(Math.min(schedTotalPages, safeSchedPage + 1))}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40"
                          >
                            Sau
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </>
                );
              })()}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-sm font-semibold text-slate-800">
                Lịch trình hiện có ({localItineraries.length})
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                {localItineraries.length > 0 ? (
                  <input
                    type="text"
                    value={itineraryFilterQuery}
                    onChange={(e) => {
                      setItineraryFilterQuery(e.target.value);
                      setItineraryPage(1);
                    }}
                    placeholder="Lọc theo ngày, tiêu đề..."
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-800 outline-none focus:border-sky-500 focus:bg-white"
                  />
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    setAddItineraryErr(null);
                    setAddItineraryDraft({
                      dayNumber: String(localItineraries.length + 1),
                      title: "",
                      description: "",
                    });
                    setAddItineraryOpen(true);
                  }}
                  className="whitespace-nowrap rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500"
                >
                  + Thêm mới
                </button>
              </div>
            </div>
            <div className="mt-3">
              {(() => {
                const filteredItineraries = localItineraries.filter((it) => {
                  const q = itineraryFilterQuery.trim().toLowerCase();
                  if (!q) return true;
                  const hay = [
                    `ngày ${it.dayNumber}`,
                    String(it.dayNumber),
                    it.title,
                    it.description,
                  ]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase();
                  return hay.includes(q);
                });
                const itinPageSize = 5;
                const itinTotalPages = Math.max(1, Math.ceil(filteredItineraries.length / itinPageSize));
                const safeItinPage = Math.min(itineraryPage, itinTotalPages);
                const pagedItineraries = filteredItineraries.slice(
                  (safeItinPage - 1) * itinPageSize,
                  safeItinPage * itinPageSize,
                );
                if (!filteredItineraries.length) {
                  return (
                    <p className="text-sm text-slate-500">
                      {localItineraries.length ? "Không có lịch trình phù hợp bộ lọc." : "Chưa có lịch trình."}
                    </p>
                  );
                }
                return (
                  <>
                    <div className="grid gap-3 md:grid-cols-2">
                    {pagedItineraries.map((it) => (
                  <div
                    key={it.id}
                    className="rounded-lg border border-slate-200 bg-white p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium text-slate-900">
                          Ngày {it.dayNumber}
                        </div>
                        {it.title ? (
                          <div className="mt-1 text-xs font-medium text-slate-700">
                            {it.title}
                          </div>
                        ) : null}
                        {it.description ? (
                          <div className="mt-1 text-xs text-slate-600">
                            {it.description}
                          </div>
                        ) : null}
                      </div>
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => beginEditItinerary(it)}
                          disabled={mutating}
                          className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        >
                          Sửa
                        </button>
                        {(it.accommodations ?? []).length === 0 &&
                        (it.meals ?? []).length === 0 ? (
                          <button
                            type="button"
                            onClick={() => void handleDeleteItinerary(it.id)}
                            disabled={mutating}
                            className="rounded-lg border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50 disabled:opacity-50"
                          >
                            Xóa
                          </button>
                        ) : null}
                      </div>
                    </div>

                    {/* Lưu trú */}
                    <div className="mt-3 border-t border-slate-100 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700">
                          🏨 Lưu trú
                        </span>
                        <button
                          type="button"
                          disabled={mutating}
                          onClick={() => {
                            setAddingAccomForItinerary(it.id);
                            setAccomDraft(emptyAccommodationDraft());
                          }}
                          className="rounded border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                          + Thêm
                        </button>
                      </div>
                      {(it.accommodations ?? []).length > 0 ? (
                        <div className="mt-1 space-y-1">
                          {(it.accommodations ?? []).map((a) => (
                            <div
                              key={a.id}
                              className="flex items-center justify-between rounded bg-blue-50 px-2 py-1 text-[11px] text-blue-900"
                            >
                              <span>
                                {a.hotelName}
                                {a.starRating ? ` ${"★".repeat(a.starRating)}` : ""}
                                {a.roomType ? ` · ${a.roomType}` : ""}
                                {a.supplier ? ` · ${a.supplier.name}` : ""}
                              </span>
                              <button
                                type="button"
                                disabled={mutating}
                                onClick={() => void handleDeleteAccommodation(it.id, a.id)}
                                className="ml-2 text-red-600 hover:text-red-800 disabled:opacity-50"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-[11px] text-slate-400">
                          Chưa có lưu trú.
                        </p>
                      )}
                    </div>

                    {/* Bữa ăn */}
                    <div className="mt-2 border-t border-slate-100 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-slate-700">
                          🍽 Bữa ăn
                        </span>
                        <button
                          type="button"
                          disabled={mutating}
                          onClick={() => {
                            setAddingMealForItinerary(it.id);
                            setMealDraft(emptyMealDraft());
                          }}
                          className="rounded border border-slate-200 px-2 py-0.5 text-[11px] text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                        >
                          + Thêm
                        </button>
                      </div>
                      {(it.meals ?? []).length > 0 ? (
                        <div className="mt-1 space-y-1">
                          {(it.meals ?? []).map((m) => (
                            <div
                              key={m.id}
                              className="flex items-center justify-between rounded bg-green-50 px-2 py-1 text-[11px] text-green-900"
                            >
                              <span>
                                {MEAL_TYPE_LABELS[m.mealType as MealType] ?? m.mealType}
                                {m.restaurantName ? ` · ${m.restaurantName}` : ""}
                                {m.menuStyle ? ` (${m.menuStyle})` : ""}
                              </span>
                              <button
                                type="button"
                                disabled={mutating}
                                onClick={() => void handleDeleteMeal(it.id, m.id)}
                                className="ml-2 text-red-600 hover:text-red-800 disabled:opacity-50"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-[11px] text-slate-400">
                          Chưa có bữa ăn.
                        </p>
                      )}
                    </div>
                  </div>
                    ))}
                    </div>
                    {itinTotalPages > 1 ? (
                      <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600">
                        <span>
                          Trang {safeItinPage} / {itinTotalPages} ({filteredItineraries.length} ngày)
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            disabled={safeItinPage <= 1}
                            onClick={() => setItineraryPage(Math.max(1, safeItinPage - 1))}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40"
                          >
                            Trước
                          </button>
                          <button
                            type="button"
                            disabled={safeItinPage >= itinTotalPages}
                            onClick={() => setItineraryPage(Math.min(itinTotalPages, safeItinPage + 1))}
                            className="rounded border border-slate-200 px-2.5 py-1 hover:bg-slate-50 disabled:opacity-40"
                          >
                            Sau
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      ) : null}

      {editingScheduleId != null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onMouseDown={() => setEditingScheduleId(null)}
          />
          <div className="relative w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Sửa lịch khởi hành #{editingScheduleId}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Cập nhật thông tin lịch khởi hành (tác động ngay).
                </p>
              </div>
              <button
                type="button"
                disabled={mutating}
                onClick={() => setEditingScheduleId(null)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Đóng
              </button>
            </div>

            {scheduleModalErr ? (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {scheduleModalErr}
              </div>
            ) : null}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">
                  Bắt đầu *
                </label>
                <input
                  type="datetime-local"
                  value={scheduleEditDraft.startDate}
                  onChange={(e) =>
                    setScheduleEditDraft((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">
                  Kết thúc *
                </label>
                <input
                  type="datetime-local"
                  value={scheduleEditDraft.endDate}
                  onChange={(e) =>
                    setScheduleEditDraft((prev) => ({
                      ...prev,
                      endDate: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Số chỗ khả dụng
                </label>
                <input
                  type="number"
                  min={0}
                  value={scheduleEditDraft.availableSeats}
                  onChange={(e) =>
                    setScheduleEditDraft((prev) => ({
                      ...prev,
                      availableSeats: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Số chỗ đã đặt
                </label>
                <input
                  type="number"
                  min={0}
                  value={scheduleEditDraft.bookedSeats}
                  onChange={(e) =>
                    setScheduleEditDraft((prev) => ({
                      ...prev,
                      bookedSeats: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Giá riêng (ghi đè — để trống nếu dùng giá cơ bản)
                </label>
                <FormattedPriceInput
                  value={scheduleEditDraft.priceOverride}
                  onChange={(v) =>
                    setScheduleEditDraft((prev) => ({
                      ...prev,
                      priceOverride: v,
                    }))
                  }
                  placeholder="VD: 4.500.000"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Trạng thái
                </label>
                <select
                  value={scheduleEditDraft.status || "OPEN"}
                  onChange={(e) =>
                    setScheduleEditDraft((prev) => ({
                      ...prev,
                      status: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="OPEN">OPEN (Mở bán)</option>
                  <option value="CLOSED">CLOSED (Đóng)</option>
                  <option value="FULL">FULL (Hết chỗ)</option>
                  <option value="CANCELLED">CANCELLED (Đã hủy)</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleUpdateSchedule(editingScheduleId)}
                disabled={mutating}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
              >
                {mutating ? "Đang lưu..." : "Lưu"}
              </button>
              <button
                type="button"
                onClick={() => setEditingScheduleId(null)}
                disabled={mutating}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Hủy
              </button>
              {(localSchedules.find((x) => x.id === editingScheduleId)
                ?.bookedSeats ?? 0) === 0 ? (
                <button
                  type="button"
                  onClick={() => void handleDeleteSchedule(editingScheduleId)}
                  disabled={mutating}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  Xóa
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {editingItineraryId != null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onMouseDown={() => setEditingItineraryId(null)}
          />
          <div className="relative w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Sửa lịch trình #{editingItineraryId}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Cập nhật lịch trình (tác động ngay).
                </p>
              </div>
              <button
                type="button"
                disabled={mutating}
                onClick={() => setEditingItineraryId(null)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Đóng
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Ngày số *
                </label>
                <input
                  type="number"
                  min={1}
                  value={itineraryEditDraft.dayNumber}
                  onChange={(e) =>
                    setItineraryEditDraft((prev) => ({
                      ...prev,
                      dayNumber: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Tiêu đề
                </label>
                <input
                  value={itineraryEditDraft.title}
                  onChange={(e) =>
                    setItineraryEditDraft((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">
                  Mô tả chi tiết
                </label>
                <textarea
                  rows={3}
                  value={itineraryEditDraft.description}
                  onChange={(e) =>
                    setItineraryEditDraft((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  void handleUpdateItinerary(editingItineraryId)
                }
                disabled={mutating}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
              >
                {mutating ? "Đang lưu..." : "Lưu"}
              </button>
              <button
                type="button"
                onClick={() => setEditingItineraryId(null)}
                disabled={mutating}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Hủy
              </button>
              {(() => {
                const it = localItineraries.find(
                  (x) => x.id === editingItineraryId,
                );
                const hasChildren =
                  (it?.accommodations ?? []).length > 0 ||
                  (it?.meals ?? []).length > 0;
                return !hasChildren ? (
                  <button
                    type="button"
                    onClick={() => void handleDeleteItinerary(editingItineraryId)}
                    disabled={mutating}
                    className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-50"
                  >
                    Xóa
                  </button>
                ) : null;
              })()}
            </div>
          </div>
        </div>
      ) : null}

      {mode === "create" ? (
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-slate-800">
              Lịch khởi hành ({scheduleDrafts.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setAddScheduleErr(null);
                setAddScheduleDraft(emptyScheduleDraft());
                setAddScheduleOpen(true);
              }}
              disabled={saving}
              className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
            >
              + Thêm mới
            </button>
          </div>
          {scheduleDrafts.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Chưa có lịch khởi hành nào. Nhấn &quot;+ Thêm mới&quot; để thêm qua popup.
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {scheduleDrafts.map((d, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">
                      {formatDateTimeVi(d.startDate)} – {formatDateTimeVi(d.endDate)}
                    </div>
                    <div className="mt-1 text-slate-600">
                      Chỗ: {d.availableSeats || "—"} · Trạng thái: {d.status || "OPEN"}
                      {d.priceOverride
                        ? ` · Giá riêng: ${new Intl.NumberFormat("vi-VN").format(Number(d.priceOverride))}đ`
                        : ""}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setScheduleDrafts((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                  >
                    Xóa
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-slate-800">
              Lịch trình ({itineraryDrafts.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setAddItineraryErr(null);
                setAddItineraryDraft({
                  dayNumber: String(itineraryDrafts.length + 1),
                  title: "",
                  description: "",
                });
                setAddItineraryOpen(true);
              }}
              disabled={saving}
              className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
            >
              + Thêm mới
            </button>
          </div>
          {itineraryDrafts.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Chưa có ngày lịch trình nào. Nhấn &quot;+ Thêm mới&quot; để thêm qua popup.
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {itineraryDrafts.map((d, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">
                      Ngày {d.dayNumber}{d.title ? `: ${d.title}` : ""}
                    </div>
                    {d.description ? (
                      <div className="mt-1 line-clamp-2 text-slate-600">{d.description}</div>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setItineraryDrafts((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-700 hover:bg-red-50"
                  >
                    Xóa
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      ) : null}

      {false ? (
      <div className="space-y-4">
        <p className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-600">
          Khi tạo tour mới, lịch khởi hành và lịch trình được lưu cùng lúc với
          nút <span className="font-medium">Tạo tour</span>.
        </p>
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-slate-800">
              Lịch khởi hành (tạo mới)
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setScheduleDrafts((prev) => [
                    ...prev,
                    {
                      startDate: "",
                      endDate: "",
                      availableSeats: "",
                      bookedSeats: "",
                      priceOverride: "",
                      status: "",
                    },
                  ])
                }
                disabled={saving || savingNewSchedules || mutating}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                + Thêm lịch
              </button>
            </div>
          </div>

          {scheduleDrafts.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Chưa có lịch mới nào để tạo.
            </p>
          ) : (
            <div className="mt-3 space-y-4">
              {scheduleDrafts.map((d, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-semibold text-slate-700">
                      Lịch #{idx + 1}
                    </div>
                    <button
                      type="button"
                      disabled={
                        saving ||
                        savingNewSchedules ||
                        savingNewItineraries ||
                        mutating
                      }
                      onClick={() =>
                        setScheduleDrafts((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                    >
                      Xóa
                    </button>
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Bắt đầu *
                      </label>
                      <input
                        type="datetime-local"
                        value={d.startDate}
                        onChange={(e) =>
                          setScheduleDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, startDate: e.target.value } : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Kết thúc *
                      </label>
                      <input
                        type="datetime-local"
                        value={d.endDate}
                        onChange={(e) =>
                          setScheduleDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, endDate: e.target.value } : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Số chỗ khả dụng
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={d.availableSeats}
                        onChange={(e) =>
                          setScheduleDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx
                                ? { ...x, availableSeats: e.target.value }
                                : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Số chỗ đã đặt
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={d.bookedSeats}
                        onChange={(e) =>
                          setScheduleDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx
                                ? { ...x, bookedSeats: e.target.value }
                                : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Giá riêng (ghi đè)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={d.priceOverride}
                        onChange={(e) =>
                          setScheduleDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx
                                ? { ...x, priceOverride: e.target.value }
                                : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Trạng thái
                      </label>
                      <select
                        value={d.status || "OPEN"}
                        onChange={(e) =>
                          setScheduleDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, status: e.target.value } : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      >
                        <option value="OPEN">OPEN (Mở bán)</option>
                        <option value="CLOSED">CLOSED (Đóng)</option>
                        <option value="FULL">FULL (Hết chỗ)</option>
                        <option value="CANCELLED">CANCELLED (Đã hủy)</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-slate-800">
              Lịch trình (tạo mới)
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setItineraryDrafts((prev) => [
                    ...prev,
                    { dayNumber: "", title: "", description: "" },
                  ])
                }
                disabled={saving || savingNewItineraries || mutating}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                + Thêm ngày
              </button>
            </div>
          </div>

          {itineraryDrafts.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Chưa có lịch trình mới nào để tạo.
            </p>
          ) : (
            <div className="mt-3 space-y-4">
              {itineraryDrafts.map((d, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs font-semibold text-slate-700">
                      Lịch trình #{idx + 1}
                    </div>
                    <button
                      type="button"
                      disabled={
                        saving ||
                        savingNewSchedules ||
                        savingNewItineraries ||
                        mutating
                      }
                      onClick={() =>
                        setItineraryDrafts((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                    >
                      Xóa
                    </button>
                  </div>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Ngày số *
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={d.dayNumber}
                        onChange={(e) =>
                          setItineraryDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx
                                ? { ...x, dayNumber: e.target.value }
                                : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-slate-600">
                        Tiêu đề
                      </label>
                      <input
                        value={d.title}
                        onChange={(e) =>
                          setItineraryDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx ? { ...x, title: e.target.value } : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs text-slate-600">
                        Mô tả chi tiết
                      </label>
                      <textarea
                        rows={3}
                        value={d.description}
                        onChange={(e) =>
                          setItineraryDrafts((prev) =>
                            prev.map((x, i) =>
                              i === idx
                                ? { ...x, description: e.target.value }
                                : x,
                            ),
                          )
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {false ? (
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-800">
                Chặng vận chuyển (thêm mới)
              </h2>
              <button
                type="button"
                onClick={() =>
                  setTransportDrafts((prev) => [
                    ...prev,
                    emptyTransportDraft(localTransports.length + prev.length + 1),
                  ])
                }
                disabled={saving || mutating}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                + Thêm chặng
              </button>
            </div>

            {transportDrafts.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                Chưa có chặng mới nào. Nhấn &quot;+ Thêm chặng&quot; để bổ sung.
              </p>
            ) : (
              <div className="mt-3 space-y-4">
                {transportDrafts.map((d, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">
                        Chặng #{idx + 1}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={mutating}
                          onClick={() => void handleAddTransport(d)}
                          className="rounded-lg bg-sky-600 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
                        >
                          {mutating ? "Đang lưu..." : "Lưu chặng"}
                        </button>
                        <button
                          type="button"
                          disabled={mutating}
                          onClick={() =>
                            setTransportDrafts((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-50"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Thứ tự chặng *
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={d.legOrder}
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, legOrder: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Loại phương tiện *
                        </label>
                        <select
                          value={d.vehicleType}
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, vehicleType: e.target.value as VehicleType } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        >
                          {Object.entries(VEHICLE_TYPE_LABELS).map(([v, label]) => (
                            <option key={v} value={v}>{label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Chi tiết phương tiện
                        </label>
                        <input
                          value={d.vehicleDetail}
                          placeholder="VD: Boeing 737, Xe Phương Trang"
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, vehicleDetail: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Hạng ghế
                        </label>
                        <input
                          value={d.seatClass}
                          placeholder="VD: Economy, Ghế mềm"
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, seatClass: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Điểm xuất phát *
                        </label>
                        <input
                          value={d.departurePoint}
                          placeholder="VD: Sân bay Nội Bài"
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, departurePoint: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Điểm đến *
                        </label>
                        <input
                          value={d.arrivalPoint}
                          placeholder="VD: Sân bay Đà Nẵng"
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, arrivalPoint: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Thời gian ước tính (giờ)
                        </label>
                        <input
                          type="number"
                          min={0}
                          step={0.5}
                          value={d.estimatedHours}
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, estimatedHours: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-slate-600">
                          Đơn vị vận chuyển
                        </label>
                        <select
                          value={d.supplierId}
                          onChange={(e) =>
                            setTransportDrafts((prev) =>
                              prev.map((x, i) => i === idx ? { ...x, supplierId: e.target.value } : x)
                            )
                          }
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                        >
                          <option value="">— Chưa chọn —</option>
                          {suppliers
                            .filter((s) => s.type === "TRANSPORT" && s.isActive)
                            .map((s) => (
                              <option key={s.id} value={s.id}>
                                {s.name}
                              </option>
                            ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : null}
      </div>
      ) : null}

      {/* Modal thêm mới lịch khởi hành (mode=edit) */}
      {addScheduleOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onMouseDown={() => setAddScheduleOpen(false)} />
          <div className="relative w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-slate-900">Thêm lịch khởi hành mới</h3>
              <button type="button" disabled={mutating} onClick={() => setAddScheduleOpen(false)} className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">
                Đóng
              </button>
            </div>
            {addScheduleErr ? (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {addScheduleErr}
              </div>
            ) : null}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-600">Bắt đầu *</label>
                <input type="datetime-local" value={addScheduleDraft.startDate} onChange={(e) => setAddScheduleDraft((p) => ({ ...p, startDate: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Kết thúc *</label>
                <input type="datetime-local" value={addScheduleDraft.endDate} onChange={(e) => setAddScheduleDraft((p) => ({ ...p, endDate: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Số chỗ khả dụng</label>
                <input type="number" min={1} value={addScheduleDraft.availableSeats} onChange={(e) => setAddScheduleDraft((p) => ({ ...p, availableSeats: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">
                  Giá riêng (VND — để trống nếu dùng giá cơ bản)
                </label>
                <FormattedPriceInput
                  value={addScheduleDraft.priceOverride}
                  onChange={(v) => setAddScheduleDraft((p) => ({ ...p, priceOverride: v }))}
                  placeholder="VD: 4.500.000"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">Trạng thái</label>
                <select value={addScheduleDraft.status || "OPEN"} onChange={(e) => setAddScheduleDraft((p) => ({ ...p, status: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900">
                  <option value="OPEN">OPEN (Mở bán)</option>
                  <option value="CLOSED">CLOSED (Đóng)</option>
                </select>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setAddScheduleOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">Hủy</button>
              <button type="button" disabled={mutating} onClick={() => void handleCreateScheduleInModal()} className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50">
                {mutating ? "Đang lưu..." : "Lưu lịch"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal thêm mới lịch trình (mode=edit) */}
      {addItineraryOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onMouseDown={() => setAddItineraryOpen(false)} />
          <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-slate-900">Thêm ngày lịch trình mới</h3>
              <button type="button" disabled={mutating} onClick={() => setAddItineraryOpen(false)} className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">
                Đóng
              </button>
            </div>
            {addItineraryErr ? (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {addItineraryErr}
              </div>
            ) : null}
            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs text-slate-600">Ngày số *</label>
                <input type="number" min={1} value={addItineraryDraft.dayNumber} onChange={(e) => setAddItineraryDraft((p) => ({ ...p, dayNumber: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Tiêu đề</label>
                <input type="text" value={addItineraryDraft.title} onChange={(e) => setAddItineraryDraft((p) => ({ ...p, title: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Mô tả chi tiết</label>
                <textarea rows={3} value={addItineraryDraft.description} onChange={(e) => setAddItineraryDraft((p) => ({ ...p, description: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setAddItineraryOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">Hủy</button>
              <button type="button" disabled={mutating} onClick={() => void handleCreateItineraryInModal()} className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50">
                {mutating ? "Đang lưu..." : "Lưu ngày"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal thêm mới chặng vận chuyển (mode=edit) */}
      {addTransportOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40" onMouseDown={() => setAddTransportOpen(false)} />
          <div className="relative w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-slate-900">Thêm chặng vận chuyển mới</h3>
              <button type="button" disabled={mutating} onClick={() => setAddTransportOpen(false)} className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">
                Đóng
              </button>
            </div>
            {addTransportErr ? (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {addTransportErr}
              </div>
            ) : null}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-600">Thứ tự chặng *</label>
                <input type="number" min={1} value={addTransportDraft.legOrder} onChange={(e) => setAddTransportDraft((p) => ({ ...p, legOrder: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Loại phương tiện *</label>
                <select value={addTransportDraft.vehicleType} onChange={(e) => setAddTransportDraft((p) => ({ ...p, vehicleType: e.target.value as VehicleType }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900">
                  {Object.entries(VEHICLE_TYPE_LABELS).map(([k, lbl]) => (
                    <option key={k} value={k}>{lbl}</option>
                  ))}
                </select>
              </div>
              <div>
                <LocationNameCombobox
                  label="Điểm xuất phát *"
                  value={addTransportDraft.departurePoint}
                  locations={locationList}
                  onChange={(v) => setAddTransportDraft((p) => ({ ...p, departurePoint: v }))}
                  placeholder="Tìm hoặc nhập điểm xuất phát..."
                />
              </div>
              <div>
                <LocationNameCombobox
                  label="Điểm đến *"
                  value={addTransportDraft.arrivalPoint}
                  locations={locationList}
                  onChange={(v) => setAddTransportDraft((p) => ({ ...p, arrivalPoint: v }))}
                  placeholder="Tìm hoặc nhập điểm đến..."
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Chi tiết phương tiện</label>
                <input type="text" value={addTransportDraft.vehicleDetail} onChange={(e) => setAddTransportDraft((p) => ({ ...p, vehicleDetail: e.target.value }))} placeholder="VD: Limousine 16 chỗ" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Đơn vị vận chuyển</label>
                <select value={addTransportDraft.supplierId} onChange={(e) => setAddTransportDraft((p) => ({ ...p, supplierId: e.target.value }))} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900">
                  <option value="">— Chưa chọn —</option>
                  {suppliers.filter((s) => s.type === "TRANSPORT" && s.isActive).map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setAddTransportOpen(false)} className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">Hủy</button>
              <button type="button" disabled={mutating} onClick={() => void handleCreateTransportInModal()} className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 disabled:opacity-50">
                {mutating ? "Đang lưu..." : "Lưu chặng"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal thêm lưu trú */}
      {addingAccomForItinerary != null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onMouseDown={() => setAddingAccomForItinerary(null)}
          />
          <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Thêm lưu trú cho ngày lịch trình
              </h3>
              <button
                type="button"
                onClick={() => setAddingAccomForItinerary(null)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">Tên khách sạn *</label>
                <input
                  value={accomDraft.hotelName}
                  onChange={(e) => setAccomDraft((p) => ({ ...p, hotelName: e.target.value }))}
                  placeholder="VD: KS Mường Thanh Grand Đà Nẵng"
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Sao (1–5)</label>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={accomDraft.starRating}
                  onChange={(e) => setAccomDraft((p) => ({ ...p, starRating: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Loại phòng</label>
                <input
                  value={accomDraft.roomType}
                  placeholder="VD: Phòng đôi Standard"
                  onChange={(e) => setAccomDraft((p) => ({ ...p, roomType: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">Địa chỉ</label>
                <input
                  value={accomDraft.address}
                  onChange={(e) => setAccomDraft((p) => ({ ...p, address: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Đơn vị (nhà cung cấp)</label>
                <select
                  value={accomDraft.supplierId}
                  onChange={(e) => setAccomDraft((p) => ({ ...p, supplierId: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  <option value="">— Chưa chọn —</option>
                  {suppliers
                    .filter((s) => s.type === "HOTEL" && s.isActive)
                    .map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                disabled={mutating}
                onClick={() => void handleAddAccommodation(addingAccomForItinerary)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
              >
                {mutating ? "Đang lưu..." : "Thêm"}
              </button>
              <button
                type="button"
                onClick={() => setAddingAccomForItinerary(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal thêm bữa ăn */}
      {addingMealForItinerary != null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onMouseDown={() => setAddingMealForItinerary(null)}
          />
          <div className="relative w-full max-w-lg rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Thêm bữa ăn cho ngày lịch trình
              </h3>
              <button
                type="button"
                onClick={() => setAddingMealForItinerary(null)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50"
              >
                Đóng
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-600">Loại bữa *</label>
                <select
                  value={mealDraft.mealType}
                  onChange={(e) => setMealDraft((p) => ({ ...p, mealType: e.target.value as MealType }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  {Object.entries(MEAL_TYPE_LABELS).map(([v, label]) => (
                    <option key={v} value={v}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Nhà hàng</label>
                <input
                  value={mealDraft.restaurantName}
                  placeholder="VD: Nhà hàng Biển Đông"
                  onChange={(e) => setMealDraft((p) => ({ ...p, restaurantName: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Hình thức</label>
                <input
                  value={mealDraft.menuStyle}
                  placeholder="VD: Buffet, Set menu"
                  onChange={(e) => setMealDraft((p) => ({ ...p, menuStyle: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Đơn vị (nhà hàng)</label>
                <select
                  value={mealDraft.supplierId}
                  onChange={(e) => setMealDraft((p) => ({ ...p, supplierId: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  <option value="">— Chưa chọn —</option>
                  {suppliers
                    .filter((s) => s.type === "RESTAURANT" && s.isActive)
                    .map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs text-slate-600">Ghi chú ăn kiêng</label>
                <input
                  value={mealDraft.dietaryNotes}
                  placeholder="VD: Có phần chay, Hải sản"
                  onChange={(e) => setMealDraft((p) => ({ ...p, dietaryNotes: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                disabled={mutating}
                onClick={() => void handleAddMeal(addingMealForItinerary)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
              >
                {mutating ? "Đang lưu..." : "Thêm"}
              </button>
              <button
                type="button"
                onClick={() => setAddingMealForItinerary(null)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal sửa transport */}
      {editingTransportId != null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-slate-900/40"
            onMouseDown={() => setEditingTransportId(null)}
          />
          <div className="relative w-full max-w-xl rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Sửa chặng vận chuyển #{editingTransportId}
              </h3>
              <button
                type="button"
                disabled={mutating}
                onClick={() => setEditingTransportId(null)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Đóng
              </button>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs text-slate-600">Thứ tự chặng</label>
                <input
                  type="number"
                  min={1}
                  value={transportEditDraft.legOrder}
                  onChange={(e) => setTransportEditDraft((p) => ({ ...p, legOrder: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Loại phương tiện</label>
                <select
                  value={transportEditDraft.vehicleType}
                  onChange={(e) => setTransportEditDraft((p) => ({ ...p, vehicleType: e.target.value as VehicleType }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  {Object.entries(VEHICLE_TYPE_LABELS).map(([v, label]) => (
                    <option key={v} value={v}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Chi tiết</label>
                <input
                  value={transportEditDraft.vehicleDetail}
                  onChange={(e) => setTransportEditDraft((p) => ({ ...p, vehicleDetail: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                />
              </div>
              <div>
                <LocationNameCombobox
                  label="Điểm xuất phát *"
                  value={transportEditDraft.departurePoint}
                  locations={locationList}
                  onChange={(v) => setTransportEditDraft((p) => ({ ...p, departurePoint: v }))}
                  placeholder="Tìm hoặc nhập điểm xuất phát..."
                />
              </div>
              <div>
                <LocationNameCombobox
                  label="Điểm đến *"
                  value={transportEditDraft.arrivalPoint}
                  locations={locationList}
                  onChange={(v) => setTransportEditDraft((p) => ({ ...p, arrivalPoint: v }))}
                  placeholder="Tìm hoặc nhập điểm đến..."
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-600">Đơn vị vận chuyển</label>
                <select
                  value={transportEditDraft.supplierId}
                  onChange={(e) => setTransportEditDraft((p) => ({ ...p, supplierId: e.target.value }))}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
                >
                  <option value="">— Chưa chọn —</option>
                  {suppliers
                    .filter((s) => s.type === "TRANSPORT" && s.isActive)
                    .map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                disabled={mutating}
                onClick={() => void handleUpdateTransport(editingTransportId)}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
              >
                {mutating ? "Đang lưu..." : "Lưu"}
              </button>
              <button
                type="button"
                onClick={() => setEditingTransportId(null)}
                disabled={mutating}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-50"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {err ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {err}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={disabled}
          className="rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-50"
        >
          {saving ? "Đang lưu…" : mode === "create" ? "Tạo tour" : "Cập nhật"}
        </button>
        <Link
          href="/tours"
          className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
        >
          Hủy
        </Link>
      </div>

      <AdminConfirmModal
        open={pendingConfirm != null}
        title={pendingConfirm?.title ?? ""}
        message={pendingConfirm?.message ?? ""}
        confirmLabel={pendingConfirm?.confirmLabel}
        variant={pendingConfirm?.variant ?? "primary"}
        loading={mutating || saving}
        onConfirm={() => {
          if (!pendingConfirm) return;
          void pendingConfirm.onConfirm().finally(() => setPendingConfirm(null));
        }}
        onClose={() => setPendingConfirm(null)}
      />
    </form>
  );
}
