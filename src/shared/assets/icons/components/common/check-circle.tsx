'use client';
import { type FC, type SVGProps, useId } from 'react';
export const SvgCheckCircle: FC<SVGProps<SVGSVGElement>> = ({
  color = 'currentColor',
  ...props
}) => {
  const id = useId();
  return <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="none" viewBox="0 0 20 20" {...props}><g stroke="#DFF3E6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} clipPath={`url(#${id}__a)`}><path d="M18.334 10a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0" /><path d="m7.5 10 1.667 1.667L12.5 8.333" /></g><defs><clipPath id={`${id}__a`}><path fill="#fff" d="M0 0h20v20H0z" /></clipPath></defs></svg>;
};