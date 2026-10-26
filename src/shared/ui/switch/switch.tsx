import type { FC } from 'react';

import { SwitchCase, type SwitchCaseProps } from './ui/switch-case/switch-case';
import { SwitchRoot, type SwitchRootProps } from './ui/switch-root/switch-root';

type ComponentsComposition = FC<SwitchRootProps> & {
  Case: FC<SwitchCaseProps>;
};

export const Switch: ComponentsComposition = (props) => {
  return <SwitchRoot {...props} />;
};

Switch.Case = SwitchCase;
