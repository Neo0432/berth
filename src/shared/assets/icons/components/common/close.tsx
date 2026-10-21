'use client';
import { type FC, type SVGProps, useId } from 'react';
export const SvgClose: FC<SVGProps<SVGSVGElement>> = ({
  color = 'currentColor',
  ...props
}) => {
  const id = useId();
  return <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="none" viewBox="0 0 16 16" {...props}><path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12 4-8 8M4 4l8 8" /></svg>;
};