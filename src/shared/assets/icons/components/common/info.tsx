'use client';
import { type FC, type SVGProps, useId } from 'react';
export const SvgInfo: FC<SVGProps<SVGSVGElement>> = ({
  color = 'currentColor',
  ...props
}) => {
  const id = useId();
  return <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="none" viewBox="0 0 20 20" {...props}><g stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} clipPath={`url(#${id}__a)`}><path d="M18.334 10a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0M10 13.333V10M10 6.667h.008" /></g><defs><clipPath id={`${id}__a`}><path fill="#fff" d="M0 0h20v20H0z" /></clipPath></defs></svg>;
};