'use client';
import { type FC, type SVGProps, useId } from 'react';
export const SvgArrowLeft: FC<SVGProps<SVGSVGElement>> = ({
  color = 'currentColor',
  ...props
}) => {
  const id = useId();
  return <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="none" viewBox="0 0 24 24" {...props}><path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m12 19-7-7 7-7M19 12H5" /></svg>;
};