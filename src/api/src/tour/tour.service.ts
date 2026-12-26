import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { PrismaService } from '../prisma/prima.service'
import { TourTagService } from './tour-tag.service'
import {
  CreateTourSchema,
  TourListQuerySchema,
  UpdateTourSchema,
  CreateTourTransportSchema,
  UpdateTourTransportSchema,
  CreateTourAccommodationSchema,
  UpdateTourAccommodationSchema,
  CreateTourMealSchema,
  UpdateTourMealSchema,
} from '../../../shared/schema/tour.schema'
import type { z } from 'zod'

type CreateTourInput = z.infer<typeof CreateTourSchema>
type UpdateTourInput = z.infer<typeof UpdateTourSchema>
type TourListQuery = z.infer<typeof TourListQuerySchema>
type CreateTourTransportInput = z.infer<typeof CreateTourTransportSchema>
type UpdateTourTransportInput = z.infer<typeof UpdateTourTransportSchema>
type CreateTourAccommodationInput = z.infer<typeof CreateTourAccommodationSchema>
type UpdateTourAccommodationInput = z.infer<typeof UpdateTourAccommodationSchema>
type CreateTourMealInput = z.infer<typeof CreateTourMealSchema>
type UpdateTourMealInput = z.infer<typeof UpdateTourMealSchema>

function num(d: unknown): number | null {
  if (d == null) return null
  return Number(d)
}

function iso(d: Date | null | undefined): string | null {
  if (d == null) return null
  return d.toISOString()
}

const VALID_SCHEDULE_STATUSES = new Set(['OPEN', 'CLOSED', 'FULL', 'CANCELLED'])

function vnDateKey(d: Date): string {
  const vn = new Date(d.getTime() + 7 * 60 * 60 * 1000)
  return vn.toISOString().slice(0, 10)
}

function validateSchedulePayload(
  startDate: Date,
  endDate: Date,
  availableSeats?: number | null,
  bookedSeats?: number | null,
  priceOverride?: number | null,
  status?: string | null,
  opts?: { requireFutureStart?: boolean },
) {
  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    throw new BadRequestException('Ngày khởi hành hoặc ngày kết thúc không hợp lệ')
  }
  if (opts?.requireFutureStart && startDate.getTime() <= Date.now()) {
    throw new BadRequestException('Ngày giờ khởi hành phải ở tương lai (sau thời điểm hiện tại)')
  }
  if (endDate < startDate) {
    throw new BadRequestException('Ngày kết thúc phải sau hoặc bằng ngày khởi hành')
  }
  if (priceOverride != null && priceOverride <= 0) {
    throw new BadRequestException(
      'Giá riêng của lịch khởi hành phải lớn hơn 0đ (hoặc để trống để dùng giá cơ bản)',
    )
  }
  if (availableSeats != null && availableSeats < 1) {
    throw new BadRequestException('Số chỗ tối đa của lịch phải lớn hơn hoặc bằng 1')
  }
  if (bookedSeats != null && bookedSeats < 0) {
    throw new BadRequestException('Số chỗ đã đặt không được âm')
  }
  if (
    availableSeats != null &&
    bookedSeats != null &&
    bookedSeats > availableSeats
  ) {
    throw new BadRequestException(
      'Số chỗ đã đặt không được vượt quá tổng số chỗ',
    )
  }
  if (priceOverride != null && priceOverride < 0) {
    throw new BadRequestException('Giá riêng của lịch không được âm')
  }
  if (status && !VALID_SCHEDULE_STATUSES.has(status.trim().toUpperCase())) {
    throw new BadRequestException(
      'Trạng thái lịch không hợp lệ (OPEN, CLOSED, FULL, CANCELLED)',
    )
  }
}

/** Lọc ngân sách theo basePrice (VND) — khớp UI: dưới 5tr / 5–10tr / … */
function budgetWhere(
  budget: z.infer<typeof TourListQuerySchema>['budget'],
): Prisma.TourWhereInput {
  if (!budget) return {}
  const m = 1_000_000
  switch (budget) {
    case 'under_5m':
      return { basePrice: { lt: 5 * m } }
    case '5_10m':
      return { basePrice: { gte: 5 * m, lt: 10 * m } }
    case '10_20m':
      return { basePrice: { gte: 10 * m, lt: 20 * m } }
    case 'over_20m':
      return { basePrice: { gte: 20 * m } }
    default:
      return {}
  }
}

function durationWhere(
  duration: z.infer<typeof TourListQuerySchema>['duration'],
): Prisma.TourWhereInput {
  switch (duration) {
    case '1':
      return { durationDays: 1 }
    case '2_3':
      return { durationDays: { gte: 2, lte: 3 } }
    case '4_5':
      return { durationDays: { gte: 4, lte: 5 } }
    case '6_plus':
      return { durationDays: { gte: 6 } }
    default:
      return {}
  }
}

function tourOrderBy(
  sort: z.infer<typeof TourListQuerySchema>['sort'],
): Prisma.TourOrderByWithRelationInput[] {
  switch (sort) {
    case 'price_asc':
      return [{ basePrice: 'asc' }, { id: 'desc' }]
    case 'price_desc':
      return [{ basePrice: 'desc' }, { id: 'desc' }]
    case 'rating_desc':
      return [{ ratingAvg: 'desc' }, { totalReviews: 'desc' }, { id: 'desc' }]
    case 'popular':
      return [{ totalReviews: 'desc' }, { isFeatured: 'desc' }, { id: 'desc' }]
    case 'newest':
    default:
      return [{ createdAtUtc: 'desc' }, { id: 'desc' }]
  }
}

@Injectable()
export class TourService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tourTagService: TourTagService,
  ) {}

  // ---------- Tours (list & detail) ----------

  async getTours(query: TourListQuery) {
    /** Mặc định chỉ tour đang mở — tránh lộ tour đã tắt khi client quên gửi `isActive` */
    const isActive =
      query.isActive === 'true'
        ? true
        : query.isActive === 'false'
          ? false
          : true

    let departureScheduleFilter: Prisma.TourWhereInput | undefined
    if (query.departureDate) {
      const start = new Date(`${query.departureDate}T00:00:00.000Z`)
      const end = new Date(start.getTime() + 24 * 60 * 60 * 1000)
      departureScheduleFilter = {
        schedules: {
          some: {
            startDate: { gte: start, lt: end },
          },
        },
      }
    }

    let depIds: number[] | undefined
    if (query.departureLocationId != null) {
      const loc = await this.prisma.location.findUnique({
        where: { id: query.departureLocationId },
        select: { name: true },
      })
      if (loc?.name) {
        const sameName = await this.prisma.location.findMany({
          where: { name: loc.name },
          select: { id: true },
        })
        depIds = sameName.map((x) => x.id)
      } else {
        depIds = [query.departureLocationId]
      }
    }

    let destIds: number[] | undefined
    if (query.destinationLocationId != null) {
      const loc = await this.prisma.location.findUnique({
        where: { id: query.destinationLocationId },
        select: { name: true },
      })
      if (loc?.name) {
        const sameName = await this.prisma.location.findMany({
          where: { name: loc.name },
          select: { id: true },
        })
        destIds = sameName.map((x) => x.id)
      } else {
        destIds = [query.destinationLocationId]
      }
    }

    if (isActive === true) {
      const now = new Date()
      await this.prisma.tour.updateMany({
        where: {
          isActive: true,
          schedules: {
            none: {
              startDate: { gt: now },
              status: { not: 'CANCELLED' },
            },
          },
        },
        data: { isActive: false },
      })
    }

    const where: Prisma.TourWhereInput = {
      ...(depIds != null
        ? { departureLocationId: depIds.length === 1 ? depIds[0] : { in: depIds } }
        : {}),
      ...(destIds != null
        ? { destinationLocationId: destIds.length === 1 ? destIds[0] : { in: destIds } }
        : {}),
      isActive,
      ...(isActive === true
        ? {
            schedules: {
              some: {
                startDate: { gt: new Date() },
                status: { not: 'CANCELLED' },
              },
            },
          }
        : {}),
      ...(query.q ? { name: { contains: query.q } } : {}),
      ...budgetWhere(query.budget),
      ...durationWhere(query.duration),
      ...(query.minRating != null
        ? { ratingAvg: { gte: query.minRating } }
        : {}),
      ...(query.tourLine ? { tourLine: query.tourLine } : {}),
      ...(query.transportType ? { transportType: query.transportType } : {}),
      ...(query.featured === 'true'
        ? { isFeatured: true, discountPercent: { gt: 0 } }
        : {}),
      ...(query.tagId != null
        ? { tags: { some: { tagId: query.tagId } } }
        : {}),
      ...(departureScheduleFilter ? { AND: [departureScheduleFilter] } : {}),
    }

    const listInclude = {
      departureLocation: { select: { id: true, name: true } },
      destinationLocation: { select: { id: true, name: true } },
      schedules: {
        where: { status: { not: 'CANCELLED' as const } },
        orderBy: { startDate: 'asc' as const },
      },
      tags: {
        select: {
          tag: { select: { id: true, name: true, description: true } },
        },
      },
    } satisfies Prisma.TourInclude

    const paginate = query.page != null || query.pageSize != null

    if (paginate) {
      const page = query.page ?? 1
      const pageSize = query.pageSize ?? 12
      const [total, rows] = await Promise.all([
        this.prisma.tour.count({ where }),
        this.prisma.tour.findMany({
          where,
          include: listInclude,
          orderBy: tourOrderBy(query.sort),
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
      ])
      return {
        items: rows.map((t) => this.mapTourListRow(t)),
        total,
        page,
        pageSize,
      }
    }

    const rows = await this.prisma.tour.findMany({
      where,
      include: listInclude,
      orderBy: tourOrderBy(query.sort),
    })

    return rows.map((t) => this.mapTourListRow(t))
  }

  private mapTourListRow(t: {
    id: number
    departureLocationId: number
    destinationLocationId: number
    name: string
    slug: string | null
    description: string | null
    durationDays: number | null
    basePrice: unknown
    discountPercent?: number | null
    maxPeople: number | null
    thumbnailUrl: string | null
    ratingAvg: unknown
    totalReviews: number | null
    tourLine: string | null
    transportType: string | null
    isActive: boolean | null
    isFeatured: boolean | null
    createdAtUtc: Date | null
    departureLocation: { id: number; name: string | null; latitude?: unknown; longitude?: unknown } | null
    destinationLocation: { id: number; name: string | null; latitude?: unknown; longitude?: unknown } | null
    schedules: Array<{
      id: number
      startDate: Date
      priceOverride: unknown
      availableSeats: number | null
      bookedSeats: number | null
    }>
    tags?: Array<{
      tag: { id: number; name: string; description: string | null }
    }>
  }) {
    return {
      id: t.id,
      departureLocationId: t.departureLocationId,
      destinationLocationId: t.destinationLocationId,
      name: t.name,
      slug: t.slug,
      description: t.description,
      durationDays: t.durationDays,
      basePrice: num(t.basePrice),
      discountPercent: num((t as { discountPercent?: unknown }).discountPercent),
      childPrice: num((t as { childPrice?: unknown }).childPrice),
      infantPrice: num((t as { infantPrice?: unknown }).infantPrice),
      maxPeople: t.maxPeople,
      thumbnailUrl: t.thumbnailUrl,
      ratingAvg: t.ratingAvg,
      totalReviews: t.totalReviews,
      tourLine: t.tourLine,
      transportType: t.transportType,
      isActive: t.isActive,
      isFeatured: t.isFeatured ?? false,
      createdAtUtc: iso(t.createdAtUtc),
      departureLocation: t.departureLocation
        ? {
            id: t.departureLocation.id,
            name: t.departureLocation.name,
            latitude: num(t.departureLocation.latitude),
            longitude: num(t.departureLocation.longitude),
          }
        : undefined,
      destinationLocation: t.destinationLocation
        ? {
            id: t.destinationLocation.id,
            name: t.destinationLocation.name,
            latitude: num(t.destinationLocation.latitude),
            longitude: num(t.destinationLocation.longitude),
          }
        : undefined,
      tags:
        t.tags?.map((m) => ({
          id: m.tag.id,
          name: m.tag.name,
          description: m.tag.description,
        })) ?? undefined,
      schedules: (() => {
        const vnOffsetMs = 7 * 60 * 60 * 1000
        const vnNow = new Date(Date.now() + vnOffsetMs)
        const vnTodayStartMs =
          Date.UTC(vnNow.getUTCFullYear(), vnNow.getUTCMonth(), vnNow.getUTCDate()) -
          vnOffsetMs
        const upcoming = t.schedules.filter((s) => s.startDate.getTime() >= vnTodayStartMs)
        const picked = upcoming.length > 0 ? upcoming.slice(0, 5) : t.schedules.slice(-5)
        return picked.map((s) => ({
          id: s.id,
          startDate: iso(s.startDate),
          priceOverride: num(s.priceOverride),
          remainingSeats:
            s.availableSeats != null && s.bookedSeats != null
              ? s.availableSeats - s.bookedSeats
              : null,
        }))
      })(),
    }
  }

  private async loadTourDetail(id: number) {
    const t = await this.prisma.tour.findUnique({
      where: { id },
      include: {
        departureLocation: {
          select: { id: true, name: true, latitude: true, longitude: true },
        },
        destinationLocation: {
          select: { id: true, name: true, latitude: true, longitude: true },
        },
        images: { orderBy: { id: 'asc' } },
        schedules: { orderBy: { startDate: 'asc' } },
        itineraries: {
          orderBy: { dayNumber: 'asc' },
          include: {
            accommodations: {
              include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
              orderBy: { id: 'asc' },
            },
            meals: {
              include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
              orderBy: { id: 'asc' },
            },
          },
        },
        tags: { include: { tag: true } },
        transports: {
          include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
          orderBy: { legOrder: 'asc' },
        },
      },
    })
    if (!t) return null

    return {
      id: t.id,
      departureLocationId: t.departureLocationId,
      destinationLocationId: t.destinationLocationId,
      name: t.name,
      slug: t.slug,
      description: t.description,
      durationDays: t.durationDays,
      basePrice: num(t.basePrice),
      discountPercent: num((t as { discountPercent?: unknown }).discountPercent),
      childPrice: num((t as { childPrice?: unknown }).childPrice),
      infantPrice: num((t as { infantPrice?: unknown }).infantPrice),
      maxPeople: t.maxPeople,
      thumbnailUrl: t.thumbnailUrl,
      ratingAvg: t.ratingAvg,
      totalReviews: t.totalReviews,
      tourLine: t.tourLine,
      transportType: t.transportType,
      isActive: t.isActive,
      isFeatured: t.isFeatured ?? false,
      createdAtUtc: iso(t.createdAtUtc),
      singleRoomSupplement: num(t.singleRoomSupplement),
      inclusions: t.inclusions,
      exclusions: t.exclusions,
      cancellationPolicy: t.cancellationPolicy,
      departureLocation: t.departureLocation
        ? {
            id: t.departureLocation.id,
            name: t.departureLocation.name,
            latitude: num(t.departureLocation.latitude),
            longitude: num(t.departureLocation.longitude),
          }
        : undefined,
      destinationLocation: t.destinationLocation
        ? {
            id: t.destinationLocation.id,
            name: t.destinationLocation.name,
            latitude: num(t.destinationLocation.latitude),
            longitude: num(t.destinationLocation.longitude),
          }
        : undefined,
      images: t.images.map((i) => ({
        id: i.id,
        tourId: i.tourId,
        imageUrl: i.imageUrl,
        isThumbnail: i.isThumbnail,
      })),
      schedules: t.schedules.map((s) => ({
        id: s.id,
        tourId: s.tourId,
        startDate: s.startDate.toISOString(),
        endDate: s.endDate.toISOString(),
        availableSeats: s.availableSeats,
        bookedSeats: s.bookedSeats,
        priceOverride: num(s.priceOverride),
        status: s.status,
      })),
      itineraries: t.itineraries.map((it) => ({
        id: it.id,
        tourId: it.tourId,
        dayNumber: it.dayNumber,
        title: it.title,
        description: it.description,
        accommodations: it.accommodations.map((a) => ({
          id: a.id,
          itineraryId: a.itineraryId,
          supplierId: a.supplierId,
          supplier: a.supplier,
          hotelName: a.hotelName,
          starRating: a.starRating,
          roomType: a.roomType,
          checkInNote: a.checkInNote,
          checkOutNote: a.checkOutNote,
          address: a.address,
          mapUrl: a.mapUrl,
        })),
        meals: it.meals.map((m) => ({
          id: m.id,
          itineraryId: m.itineraryId,
          supplierId: m.supplierId,
          supplier: m.supplier,
          mealType: m.mealType,
          restaurantName: m.restaurantName,
          menuStyle: m.menuStyle,
          dietaryNotes: m.dietaryNotes,
        })),
      })),
      tags: t.tags.map((m) => ({
        id: m.tag.id,
        name: m.tag.name,
        description: m.tag.description ?? null,
      })),
      transports: t.transports.map((tr) => ({
        id: tr.id,
        tourId: tr.tourId,
        supplierId: tr.supplierId,
        supplier: tr.supplier,
        legOrder: tr.legOrder,
        vehicleType: tr.vehicleType,
        vehicleDetail: tr.vehicleDetail,
        seatClass: tr.seatClass,
        departurePoint: tr.departurePoint,
        arrivalPoint: tr.arrivalPoint,
        estimatedHours: num(tr.estimatedHours),
        notes: tr.notes,
      })),
    }
  }

  /**
   * Chi tiết tour.
   * Khách (site User): chỉ `isActive === true`. ADMIN (JWT): có thể xem cả tour đã tắt.
   */
  async getTourById(id: number, opts?: { allowInactive?: boolean }) {
    const detail = await this.loadTourDetail(id)
    if (!detail) throw new NotFoundException('Tour not found')
    const allowInactive = opts?.allowInactive === true
    if (!allowInactive && detail.isActive !== true) {
      throw new NotFoundException('Tour not found')
    }
    return detail
  }

  async createTour(body: CreateTourInput) {
    const [depLoc, destLoc] = await Promise.all([
      this.prisma.location.findUnique({ where: { id: body.departureLocationId } }),
      this.prisma.location.findUnique({ where: { id: body.destinationLocationId } }),
    ])
    if (!depLoc || !destLoc) throw new NotFoundException('Location not found')

    if (body.tagIds?.length) {
      await this.tourTagService.assertTagsExist(body.tagIds)
    }

    const seenDates = new Set<string>()
    body.schedules?.forEach((s) => {
      const sd = new Date(s.startDate)
      validateSchedulePayload(
        sd,
        new Date(s.endDate),
        s.availableSeats,
        s.bookedSeats,
        s.priceOverride,
        s.status,
        { requireFutureStart: true },
      )
      const dayKey = vnDateKey(sd)
      if (seenDates.has(dayKey)) {
        throw new BadRequestException(
          `Không thể tạo trùng lịch khởi hành trong cùng ngày ${dayKey}`,
        )
      }
      seenDates.add(dayKey)
    })

    const discountPct =
      body.discountPercent != null && body.discountPercent > 0
        ? body.discountPercent
        : null
    if (body.isFeatured === true && discountPct == null) {
      throw new BadRequestException(
        'Chỉ tour đang giảm giá (> 0%) mới được đưa lên Tour nổi bật',
      )
    }

    const created = await this.prisma.$transaction(async (tx) => {
      const tour = await tx.tour.create({
        data: {
          departureLocationId: body.departureLocationId,
          destinationLocationId: body.destinationLocationId,
          name: body.name,
          slug: body.slug,
          description: body.description,
          durationDays: body.durationDays,
          basePrice: body.basePrice,
          discountPercent: discountPct,
          childPrice: body.childPrice,
          infantPrice: body.infantPrice,
          singleRoomSupplement: body.singleRoomSupplement,
          maxPeople: body.maxPeople,
          thumbnailUrl: body.thumbnailUrl || undefined,
          tourLine: body.tourLine,
          transportType: body.transportType,
          isActive: body.isActive ?? true,
          isFeatured: body.isFeatured ?? false,
          inclusions: body.inclusions,
          exclusions: body.exclusions,
          cancellationPolicy: body.cancellationPolicy,
          images: body.images?.length
            ? {
                create: body.images.map((im) => ({
                  imageUrl: im.imageUrl,
                  isThumbnail: im.isThumbnail ?? false,
                })),
              }
            : undefined,
          schedules: body.schedules?.length
            ? {
                create: body.schedules.map((s) => ({
                  startDate: new Date(s.startDate),
                  endDate: new Date(s.endDate),
                  availableSeats: s.availableSeats,
                  bookedSeats: s.bookedSeats,
                  priceOverride: s.priceOverride,
                  status: s.status,
                })),
              }
            : undefined,
          itineraries: body.itineraries?.length
            ? {
                create: body.itineraries.map((it) => ({
                  dayNumber: it.dayNumber,
                  title: it.title,
                  description: it.description,
                })),
              }
            : undefined,
          tags: body.tagIds?.length
            ? {
                create: body.tagIds.map((tagId) => ({ tagId })),
              }
            : undefined,
        },
      })
      return tour.id
    })

    const detail = await this.loadTourDetail(created)
    if (!detail) throw new NotFoundException('Tour not found after create')
    return detail
  }

  async updateTour(id: number, body: UpdateTourInput) {
    const existing = await this.prisma.tour.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException('Tour not found')

    if (body.departureLocationId != null) {
      const l = await this.prisma.location.findUnique({
        where: { id: body.departureLocationId },
      })
      if (!l) throw new NotFoundException('Departure location not found')
    }
    if (body.destinationLocationId != null) {
      const l = await this.prisma.location.findUnique({
        where: { id: body.destinationLocationId },
      })
      if (!l) throw new NotFoundException('Destination location not found')
    }
    if (body.tagIds) {
      await this.tourTagService.assertTagsExist(body.tagIds)
    }

    const nextDiscount =
      body.discountPercent !== undefined
        ? body.discountPercent != null && body.discountPercent > 0
          ? body.discountPercent
          : null
        : existing.discountPercent
    const nextFeatured =
      body.isFeatured !== undefined ? body.isFeatured : existing.isFeatured

    if (nextFeatured === true && !(nextDiscount != null && nextDiscount > 0)) {
      if (body.isFeatured === true) {
        throw new BadRequestException(
          'Chỉ tour đang giảm giá (> 0%) mới được đưa lên Tour nổi bật',
        )
      }
    }
    const resolvedFeatured =
      nextDiscount != null && nextDiscount > 0 ? body.isFeatured : false

    await this.prisma.$transaction(async (tx) => {
      await tx.tour.update({
        where: { id },
        data: {
          departureLocationId: body.departureLocationId,
          destinationLocationId: body.destinationLocationId,
          name: body.name,
          slug: body.slug,
          description: body.description,
          durationDays: body.durationDays,
          basePrice: body.basePrice,
          discountPercent:
            body.discountPercent !== undefined ? nextDiscount : undefined,
          childPrice: body.childPrice,
          infantPrice: body.infantPrice,
          singleRoomSupplement: body.singleRoomSupplement,
          maxPeople: body.maxPeople,
          thumbnailUrl: body.thumbnailUrl,
          tourLine: body.tourLine,
          transportType: body.transportType,
          isActive: body.isActive,
          isFeatured: resolvedFeatured ?? undefined,
          inclusions: body.inclusions,
          exclusions: body.exclusions,
          cancellationPolicy: body.cancellationPolicy,
        },
      })

      if (body.tagIds) {
        await tx.tourTagMapping.deleteMany({ where: { tourId: id } })
        if (body.tagIds.length) {
          await tx.tourTagMapping.createMany({
            data: body.tagIds.map((tagId) => ({ tourId: id, tagId })),
          })
        }
      }
    })

    return this.getTourById(id, { allowInactive: true })
  }

  async deleteTour(id: number): Promise<{ message: string }> {
    const existing = await this.prisma.tour.findUnique({ where: { id } })
    if (!existing) throw new NotFoundException('Tour not found')

    await this.prisma.$transaction(async (tx) => {
      const schedules = await tx.tourSchedule.findMany({
        where: { tourId: id },
        select: { id: true },
      })
      const scheduleIds = schedules.map((s) => s.id)

      if (scheduleIds.length > 0) {
        const bookingCount = await tx.booking.count({
          where: { tourScheduleId: { in: scheduleIds } },
        })
        if (bookingCount > 0) {
          throw new BadRequestException(
            `Tour đang có ${bookingCount} đơn đặt liên quan, không thể xóa. Hãy tắt hiển thị tour thay thế.`,
          )
        }
      }

      const itineraries = await tx.tourItinerary.findMany({
        where: { tourId: id },
        select: { id: true },
      })
      const itineraryIds = itineraries.map((it) => it.id)
      if (itineraryIds.length > 0) {
        await tx.tourAccommodation.deleteMany({ where: { itineraryId: { in: itineraryIds } } })
        await tx.tourMeal.deleteMany({ where: { itineraryId: { in: itineraryIds } } })
        await tx.tourItinerary.deleteMany({ where: { id: { in: itineraryIds } } })
      }

      await tx.tourSchedule.deleteMany({ where: { tourId: id } })
      await tx.tourTransport.deleteMany({ where: { tourId: id } })
      await tx.tourImage.deleteMany({ where: { tourId: id } })
      await tx.tourTagMapping.deleteMany({ where: { tourId: id } })
      await tx.review.deleteMany({ where: { tourId: id } })
      await tx.wishlist.deleteMany({ where: { tourId: id } })
      await tx.userBehavior.deleteMany({ where: { tourId: id } })
      await tx.promoCode.updateMany({
        where: { tourId: id },
        data: { tourId: null },
      })

      await tx.tour.delete({ where: { id } })
    })

    return { message: 'Tour deleted' }
  }

  async setTourTags(tourId: number, tagIds: number[]) {
    await this.getTourById(tourId, { allowInactive: true })
    await this.tourTagService.assertTagsExist(tagIds)

    await this.prisma.$transaction(async (tx) => {
      await tx.tourTagMapping.deleteMany({ where: { tourId } })
      if (tagIds.length) {
        await tx.tourTagMapping.createMany({
          data: tagIds.map((tagId) => ({ tourId, tagId })),
        })
      }
    })

    return this.getTourById(tourId, { allowInactive: true })
  }

  // ---------- Schedules ----------

  async addSchedule(
    tourId: number,
    body: {
      startDate: string
      endDate: string
      availableSeats?: number
      bookedSeats?: number
      priceOverride?: number
      status?: string
    },
  ) {
    await this.getTourById(tourId, { allowInactive: true })
    const startDate = new Date(body.startDate)
    const endDate = new Date(body.endDate)
    validateSchedulePayload(
      startDate,
      endDate,
      body.availableSeats,
      body.bookedSeats,
      body.priceOverride,
      body.status,
      { requireFutureStart: true },
    )
    const existingSameDay = await this.prisma.tourSchedule.findMany({
      where: { tourId, status: { not: 'CANCELLED' } },
      select: { startDate: true },
    })
    const newDayKey = vnDateKey(startDate)
    if (existingSameDay.some((x) => vnDateKey(x.startDate) === newDayKey)) {
      throw new BadRequestException(
        `Tour đã có lịch khởi hành trong ngày ${newDayKey}, vui lòng chọn ngày khác`,
      )
    }
    const s = await this.prisma.tourSchedule.create({
      data: {
        tourId,
        startDate,
        endDate,
        availableSeats: body.availableSeats,
        bookedSeats: body.bookedSeats,
        priceOverride: body.priceOverride,
        status: body.status,
      },
    })
    return {
      id: s.id,
      tourId: s.tourId,
      startDate: s.startDate.toISOString(),
      endDate: s.endDate.toISOString(),
      availableSeats: s.availableSeats,
      bookedSeats: s.bookedSeats,
      priceOverride: num(s.priceOverride),
      status: s.status,
    }
  }

  async updateSchedule(
    scheduleId: number,
    body: Partial<{
      startDate: string
      endDate: string
      availableSeats: number
      bookedSeats: number
      priceOverride: number
      status: string
    }>,
  ) {
    const current = await this.prisma.tourSchedule.findUnique({
      where: { id: scheduleId },
    })
    if (!current) throw new NotFoundException('Schedule not found')

    if (current.startDate.getTime() < Date.now()) {
      throw new BadRequestException(
        'Lịch khởi hành đã qua, không thể chỉnh sửa',
      )
    }
    if ((current.bookedSeats ?? 0) > 0) {
      throw new BadRequestException(
        'Lịch khởi hành đã có người đặt, không thể chỉnh sửa',
      )
    }

    const nextStartDate = body.startDate
      ? new Date(body.startDate)
      : current.startDate
    const nextEndDate = body.endDate ? new Date(body.endDate) : current.endDate
    const nextAvailableSeats = body.availableSeats ?? current.availableSeats
    const nextBookedSeats = body.bookedSeats ?? current.bookedSeats

    validateSchedulePayload(
      nextStartDate,
      nextEndDate,
      nextAvailableSeats,
      nextBookedSeats,
      body.priceOverride ?? num(current.priceOverride),
      body.status ?? current.status,
      { requireFutureStart: true },
    )
    const otherSchedules = await this.prisma.tourSchedule.findMany({
      where: { tourId: current.tourId, id: { not: scheduleId }, status: { not: 'CANCELLED' } },
      select: { startDate: true },
    })
    const nextDayKey = vnDateKey(nextStartDate)
    if (otherSchedules.some((x) => vnDateKey(x.startDate) === nextDayKey)) {
      throw new BadRequestException(
        `Tour đã có lịch khởi hành trong ngày ${nextDayKey}, vui lòng chọn ngày khác`,
      )
    }

    const s = await this.prisma.tourSchedule.update({
      where: { id: scheduleId },
      data: {
        startDate: body.startDate ? nextStartDate : undefined,
        endDate: body.endDate ? nextEndDate : undefined,
        availableSeats: body.availableSeats,
        bookedSeats: body.bookedSeats,
        priceOverride: body.priceOverride,
        status: body.status,
      },
    })
    return {
      id: s.id,
      tourId: s.tourId,
      startDate: s.startDate.toISOString(),
      endDate: s.endDate.toISOString(),
      availableSeats: s.availableSeats,
      bookedSeats: s.bookedSeats,
      priceOverride: num(s.priceOverride),
      status: s.status,
    }
  }

  async removeSchedule(scheduleId: number) {
    const row = await this.prisma.tourSchedule.findUnique({
      where: { id: scheduleId },
    })
    if (!row) throw new NotFoundException('Schedule not found')
    const bookingCount = await this.prisma.booking.count({
      where: { tourScheduleId: scheduleId },
    })
    if (bookingCount > 0 || (row.bookedSeats ?? 0) > 0) {
      throw new BadRequestException(
        'Lịch khởi hành đang có đơn đặt liên quan, không thể xóa.',
      )
    }
    await this.prisma.tourSchedule.delete({ where: { id: scheduleId } })
    return { message: 'Schedule removed' }
  }

  // ---------- Itineraries ----------

  async addItinerary(
    tourId: number,
    body: { dayNumber: number; title?: string; description?: string },
  ) {
    await this.getTourById(tourId, { allowInactive: true })
    const dupDay = await this.prisma.tourItinerary.findFirst({
      where: { tourId, dayNumber: body.dayNumber },
      select: { id: true },
    })
    if (dupDay) {
      throw new BadRequestException(
        `Lịch trình Ngày ${body.dayNumber} đã tồn tại trong tour này`,
      )
    }
    const it = await this.prisma.tourItinerary.create({
      data: {
        tourId,
        dayNumber: body.dayNumber,
        title: body.title,
        description: body.description,
      },
    })
    return {
      id: it.id,
      tourId: it.tourId,
      dayNumber: it.dayNumber,
      title: it.title,
      description: it.description,
    }
  }

  async updateItinerary(
    itineraryId: number,
    body: Partial<{ dayNumber: number; title: string; description: string }>,
  ) {
    const existingIt = await this.prisma.tourItinerary.findUnique({
      where: { id: itineraryId },
    })
    if (!existingIt) throw new NotFoundException('Itinerary not found')
    if (body.dayNumber != null && body.dayNumber !== existingIt.dayNumber) {
      const dupDay = await this.prisma.tourItinerary.findFirst({
        where: {
          tourId: existingIt.tourId,
          dayNumber: body.dayNumber,
          id: { not: itineraryId },
        },
        select: { id: true },
      })
      if (dupDay) {
        throw new BadRequestException(
          `Lịch trình Ngày ${body.dayNumber} đã tồn tại trong tour này`,
        )
      }
    }
    const it = await this.prisma.tourItinerary.update({
      where: { id: itineraryId },
      data: {
        dayNumber: body.dayNumber,
        title: body.title,
        description: body.description,
      },
    })
    return {
      id: it.id,
      tourId: it.tourId,
      dayNumber: it.dayNumber,
      title: it.title,
      description: it.description,
    }
  }

  async removeItinerary(itineraryId: number) {
    const row = await this.prisma.tourItinerary.findUnique({
      where: { id: itineraryId },
    })
    if (!row) throw new NotFoundException('Itinerary not found')
    const [accomCount, mealCount] = await Promise.all([
      this.prisma.tourAccommodation.count({ where: { itineraryId } }),
      this.prisma.tourMeal.count({ where: { itineraryId } }),
    ])
    if (accomCount > 0 || mealCount > 0) {
      throw new BadRequestException(
        'Ngày lịch trình còn thông tin lưu trú hoặc bữa ăn, hãy gỡ trước khi xóa.',
      )
    }
    await this.prisma.tourItinerary.delete({ where: { id: itineraryId } })
    return { message: 'Itinerary removed' }
  }

  // ---------- Transports ----------

  private formatTransport(tr: {
    id: number
    tourId: number
    supplierId: number | null
    supplier: { id: number; name: string; type: any; phone: string | null } | null
    legOrder: number
    vehicleType: any
    vehicleDetail: string | null
    seatClass: string | null
    departurePoint: string
    arrivalPoint: string
    estimatedHours: any
    notes: string | null
  }) {
    return {
      id: tr.id,
      tourId: tr.tourId,
      supplierId: tr.supplierId,
      supplier: tr.supplier,
      legOrder: tr.legOrder,
      vehicleType: tr.vehicleType,
      vehicleDetail: tr.vehicleDetail,
      seatClass: tr.seatClass,
      departurePoint: tr.departurePoint,
      arrivalPoint: tr.arrivalPoint,
      estimatedHours: num(tr.estimatedHours),
      notes: tr.notes,
    }
  }

  async addTransport(tourId: number, body: CreateTourTransportInput) {
    await this.getTourById(tourId, { allowInactive: true })
    const dupLeg = await this.prisma.tourTransport.findFirst({
      where: { tourId, legOrder: body.legOrder },
      select: { id: true },
    })
    if (dupLeg) {
      throw new BadRequestException(
        `Chặng ${body.legOrder} đã tồn tại trong tour này, vui lòng chọn thứ tự chặng khác`,
      )
    }
    const tr = await this.prisma.tourTransport.create({
      data: {
        tourId,
        supplierId: body.supplierId,
        legOrder: body.legOrder,
        vehicleType: body.vehicleType,
        vehicleDetail: body.vehicleDetail,
        seatClass: body.seatClass,
        departurePoint: body.departurePoint,
        arrivalPoint: body.arrivalPoint,
        estimatedHours: body.estimatedHours,
        notes: body.notes,
      },
      include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
    })
    return this.formatTransport(tr)
  }

  async updateTransport(transportId: number, body: UpdateTourTransportInput) {
    const existing = await this.prisma.tourTransport.findUnique({
      where: { id: transportId },
    })
    if (!existing) throw new NotFoundException('Transport not found')
    if (body.legOrder != null && body.legOrder !== existing.legOrder) {
      const dupLeg = await this.prisma.tourTransport.findFirst({
        where: {
          tourId: existing.tourId,
          legOrder: body.legOrder,
          id: { not: transportId },
        },
        select: { id: true },
      })
      if (dupLeg) {
        throw new BadRequestException(
          `Chặng ${body.legOrder} đã tồn tại trong tour này, vui lòng chọn thứ tự chặng khác`,
        )
      }
    }
    const tr = await this.prisma.tourTransport.update({
      where: { id: transportId },
      data: {
        supplierId: body.supplierId,
        legOrder: body.legOrder,
        vehicleType: body.vehicleType,
        vehicleDetail: body.vehicleDetail,
        seatClass: body.seatClass,
        departurePoint: body.departurePoint,
        arrivalPoint: body.arrivalPoint,
        estimatedHours: body.estimatedHours,
        notes: body.notes,
      },
      include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
    })
    return this.formatTransport(tr)
  }

  async removeTransport(transportId: number) {
    const row = await this.prisma.tourTransport.findUnique({
      where: { id: transportId },
    })
    if (!row) throw new NotFoundException('Transport not found')
    await this.prisma.tourTransport.delete({ where: { id: transportId } })
    return { message: 'Transport removed' }
  }

  // ---------- Accommodations ----------

  private formatAccommodation(a: {
    id: number
    itineraryId: number
    supplierId: number | null
    supplier: { id: number; name: string; type: any; phone: string | null } | null
    hotelName: string
    starRating: number | null
    roomType: string | null
    checkInNote: string | null
    checkOutNote: string | null
    address: string | null
    mapUrl: string | null
  }) {
    return {
      id: a.id,
      itineraryId: a.itineraryId,
      supplierId: a.supplierId,
      supplier: a.supplier,
      hotelName: a.hotelName,
      starRating: a.starRating,
      roomType: a.roomType,
      checkInNote: a.checkInNote,
      checkOutNote: a.checkOutNote,
      address: a.address,
      mapUrl: a.mapUrl,
    }
  }

  async addAccommodation(itineraryId: number, body: CreateTourAccommodationInput) {
    const itinerary = await this.prisma.tourItinerary.findUnique({
      where: { id: itineraryId },
    })
    if (!itinerary) throw new NotFoundException('Itinerary not found')

    const a = await this.prisma.tourAccommodation.create({
      data: {
        itineraryId,
        supplierId: body.supplierId,
        hotelName: body.hotelName,
        starRating: body.starRating,
        roomType: body.roomType,
        checkInNote: body.checkInNote,
        checkOutNote: body.checkOutNote,
        address: body.address,
        mapUrl: body.mapUrl,
      },
      include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
    })
    return this.formatAccommodation(a)
  }

  async updateAccommodation(accommodationId: number, body: UpdateTourAccommodationInput) {
    const existing = await this.prisma.tourAccommodation.findUnique({
      where: { id: accommodationId },
    })
    if (!existing) throw new NotFoundException('Accommodation not found')
    const a = await this.prisma.tourAccommodation.update({
      where: { id: accommodationId },
      data: {
        supplierId: body.supplierId,
        hotelName: body.hotelName,
        starRating: body.starRating,
        roomType: body.roomType,
        checkInNote: body.checkInNote,
        checkOutNote: body.checkOutNote,
        address: body.address,
        mapUrl: body.mapUrl,
      },
      include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
    })
    return this.formatAccommodation(a)
  }

  async removeAccommodation(accommodationId: number) {
    const row = await this.prisma.tourAccommodation.findUnique({
      where: { id: accommodationId },
    })
    if (!row) throw new NotFoundException('Accommodation not found')
    await this.prisma.tourAccommodation.delete({ where: { id: accommodationId } })
    return { message: 'Accommodation removed' }
  }

  // ---------- Meals ----------

  private formatMeal(m: {
    id: number
    itineraryId: number
    supplierId: number | null
    supplier: { id: number; name: string; type: any; phone: string | null } | null
    mealType: any
    restaurantName: string | null
    menuStyle: string | null
    dietaryNotes: string | null
  }) {
    return {
      id: m.id,
      itineraryId: m.itineraryId,
      supplierId: m.supplierId,
      supplier: m.supplier,
      mealType: m.mealType,
      restaurantName: m.restaurantName,
      menuStyle: m.menuStyle,
      dietaryNotes: m.dietaryNotes,
    }
  }

  async addMeal(itineraryId: number, body: CreateTourMealInput) {
    const itinerary = await this.prisma.tourItinerary.findUnique({
      where: { id: itineraryId },
    })
    if (!itinerary) throw new NotFoundException('Itinerary not found')

    const m = await this.prisma.tourMeal.create({
      data: {
        itineraryId,
        supplierId: body.supplierId,
        mealType: body.mealType,
        restaurantName: body.restaurantName,
        menuStyle: body.menuStyle,
        dietaryNotes: body.dietaryNotes,
      },
      include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
    })
    return this.formatMeal(m)
  }

  async updateMeal(mealId: number, body: UpdateTourMealInput) {
    const existing = await this.prisma.tourMeal.findUnique({ where: { id: mealId } })
    if (!existing) throw new NotFoundException('Meal not found')
    const m = await this.prisma.tourMeal.update({
      where: { id: mealId },
      data: {
        supplierId: body.supplierId,
        mealType: body.mealType,
        restaurantName: body.restaurantName,
        menuStyle: body.menuStyle,
        dietaryNotes: body.dietaryNotes,
      },
      include: { supplier: { select: { id: true, name: true, type: true, phone: true } } },
    })
    return this.formatMeal(m)
  }

  async removeMeal(mealId: number) {
    const row = await this.prisma.tourMeal.findUnique({ where: { id: mealId } })
    if (!row) throw new NotFoundException('Meal not found')
    await this.prisma.tourMeal.delete({ where: { id: mealId } })
    return { message: 'Meal removed' }
  }
}
