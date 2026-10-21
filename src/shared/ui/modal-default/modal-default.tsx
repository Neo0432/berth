'use client';

import type { FC } from 'react';

import { ModalBody, type ModalBodyProps } from './ui/modal-body/modal-body';
import { ModalFooter, type ModalFooterProps } from './ui/modal-footer/modal-footer';
import { ModalRoot, type ModalRootProps } from './ui/modal-root/modal-root';

export type ModalDefaultProps = ModalRootProps;
export type ModalDefaultBodyProps = ModalBodyProps;
export type ModalDefaultFooterProps = ModalFooterProps;

export type ModalDefaultComponentsComposition = FC<ModalRootProps> & {
  Body: FC<ModalBodyProps>;
  Footer: FC<ModalFooterProps>;
};

/**
 * #### Modal sizes:
 * @param
 * L 936px
 * @param
 * M 480px
 * @param
 * SM 400px (default)
 */

export const ModalDefault: ModalDefaultComponentsComposition = (props) => {
  return <ModalRoot {...props} />;
};

ModalDefault.Body = ModalBody;
ModalDefault.Footer = ModalFooter;
