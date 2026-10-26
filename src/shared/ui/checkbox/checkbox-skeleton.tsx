import { Skeleton } from '@shared/ui/skeleton';

import { getSkeletonClasses } from './styles/get-skeleton-classes';

export interface CheckboxSkeletonProps {
  className?: string;
  hasLabel?: boolean;
}

export const CheckboxSkeleton = ({ className, hasLabel = true }: CheckboxSkeletonProps) => {
  const { cnRoot, cnBox } = getSkeletonClasses({ className });

  return (
    <span className={cnRoot} aria-hidden>
      <Skeleton shape="rect" width={20} height={20} className={cnBox} />
      {hasLabel && <Skeleton width={104} height={14} />}
    </span>
  );
};
