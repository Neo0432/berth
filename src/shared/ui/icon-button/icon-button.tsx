import type { ElementType } from 'react';

import type { PolymorphicProps } from '@shared/lib';
import { Spinner } from '@shared/ui/spinner';

import { getClasses } from './styles/get-classes';

export const ICON_BUTTON_VARIANTS = ['ghost', 'outline'] as const;
export const ICON_BUTTON_SIZES = ['m', 's'] as const;

export type IconButtonVariant = (typeof ICON_BUTTON_VARIANTS)[number];
export type IconButtonSize = (typeof ICON_BUTTON_SIZES)[number];

export interface IconButtonOwnProps {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  isLoading?: boolean;
  className?: string;
}

export type IconButtonProps<Element extends ElementType = 'button'> = PolymorphicProps<Element, IconButtonOwnProps>;

export const IconButton = <Element extends ElementType = 'button'>({
  as,
  variant = 'ghost',
  size = 'm',
  isLoading = false,
  className,
  children,
  ...rest
}: IconButtonProps<Element>) => {
  const { cnRoot, cnIcon, cnSpinner } = getClasses({ className, isLoading, size, variant });
  const Component = as ?? 'button';
  const isNativeButton = Component === 'button';

  const disabledProps = isNativeButton
    ? { disabled: isLoading || Boolean((rest as { disabled?: boolean }).disabled), type: 'button' as const }
    : { 'aria-disabled': isLoading || undefined };

  return (
    <Component className={cnRoot} aria-busy={isLoading || undefined} {...disabledProps} {...rest}>
      {/* Decorative: the button is named by aria-label. */}
      <span className={cnIcon} aria-hidden>
        {children}
      </span>

      {isLoading && <Spinner size={size} className={cnSpinner} />}
    </Component>
  );
};
