import { ComponentPropsWithoutRef, forwardRef } from 'react';

type Variant = 'block' | 'flat' | 'inset';

export const BeveledBlock = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<'div'> & { variant?: Variant }>(
  ({ variant = 'block', className = '', ...rest }, ref) => {
    const cls = variant === 'flat' ? 'block-flat' : variant === 'inset' ? 'block-inset' : 'block';
    return <div ref={ref} className={`${cls} ${className}`} {...rest} />;
  }
);
BeveledBlock.displayName = 'BeveledBlock';
