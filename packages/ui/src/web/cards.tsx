import { BadgeCheck } from 'lucide-react';
import { cx } from './cx';
import { RatingRow, StatusBadge } from './primitives';
import { formatDistance } from '../format';

/* ------------------------------------------------------------ HospitalCard */

export interface HospitalCardData {
  name: string;
  imageUrl: string;
  sector: string;
  city: string;
  rating: number;
  reviewCount: number;
  distanceKm?: number;
  type: string;
  accreditations: string[];
  cashless: boolean;
}

export function HospitalCard({
  hospital,
  onClick,
  className,
}: {
  hospital: HospitalCardData;
  onClick?: () => void;
  className?: string;
}) {
  const h = hospital;
  return (
    <article
      className={cx(
        'flex gap-3 rounded-card bg-card p-3 shadow-card',
        onClick && 'cursor-pointer transition-shadow hover:shadow-lg',
        className,
      )}
      onClick={onClick}
    >
      <img
        src={h.imageUrl}
        alt=""
        loading="lazy"
        className="h-28 w-28 shrink-0 rounded-xl bg-tile-grey object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="truncate text-sm font-bold text-text">{h.name}</h3>
        <p className="text-xs text-text-muted">
          {h.sector}, {h.city}
        </p>
        <RatingRow
          rating={h.rating}
          reviewCount={h.reviewCount}
          trailing={h.distanceKm !== undefined ? formatDistance(h.distanceKm) : undefined}
        />
        <p className="text-xs text-text-muted">
          {[h.type, ...h.accreditations].join(' • ')}
        </p>
        {h.cashless && (
          <StatusBadge tone="success" className="mt-auto self-start">
            Cashless Available
          </StatusBadge>
        )}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------- DoctorCard */

export interface DoctorCardData {
  name: string;
  photoUrl: string;
  speciality: string;
  degrees: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  online: boolean;
  verified?: boolean;
}

const MAX_TAGS = 3;

export function DoctorCard({
  doctor,
  onClick,
  className,
}: {
  doctor: DoctorCardData;
  onClick?: () => void;
  className?: string;
}) {
  const d = doctor;
  const visible = d.tags.slice(0, MAX_TAGS);
  const extra = d.tags.length - visible.length;
  return (
    <article
      className={cx(
        'flex gap-3 rounded-card bg-card p-3 shadow-card',
        onClick && 'cursor-pointer transition-shadow hover:shadow-lg',
        className,
      )}
      onClick={onClick}
    >
      <div className="relative shrink-0">
        <img
          src={d.photoUrl}
          alt=""
          loading="lazy"
          className="size-20 rounded-xl bg-tile-grey object-cover"
        />
        <span
          aria-hidden
          className={cx(
            'absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full border-2 border-card',
            d.online ? 'bg-success' : 'bg-text-muted',
          )}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="flex items-center gap-1 truncate text-sm font-bold text-text">
            {d.name}
            {d.verified && <BadgeCheck aria-label="Verified" className="size-4 text-primary" />}
          </h3>
          <StatusBadge tone={d.online ? 'success' : 'neutral'}>
            {d.online ? 'Online' : 'Offline'}
          </StatusBadge>
        </div>
        <p className="text-xs text-text-muted">{d.speciality}</p>
        <p className="text-xs text-text-muted">
          {d.degrees} • {d.experienceYears} Years Experience
        </p>
        <RatingRow rating={d.rating} reviewCount={d.reviewCount} />
        <div className="mt-1 flex flex-wrap gap-1">
          {visible.map((t) => (
            <span key={t} className="rounded-md bg-primary-tint px-1.5 py-0.5 text-[10px] text-primary">
              {t}
            </span>
          ))}
          {extra > 0 && (
            <span className="rounded-md bg-tile-grey px-1.5 py-0.5 text-[10px] text-text-muted">
              +{extra}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
