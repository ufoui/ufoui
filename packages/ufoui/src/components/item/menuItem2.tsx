import { forwardRef } from 'react';

import { Item, ItemProps } from './item';
import { cn } from '../../utils';

/**
 * Props for {@link MenuItem2}.
 * Extends {@link ItemProps}.
 *
 * @category MenuItem2
 */
export type MenuItem2Props = ItemProps;

/**
 * **MenuItem2** - entry of a menu.
 *
 * Reads ARIA role and density from {@link SelectionContext}. Registers
 * itself with the focus controller provided by the parent `List`.
 *
 * @example
 * ```tsx
 * <List>
 *   <MenuItem2 label="Cut" trailing="Ctrl+X" />
 *   <MenuItem2 label="Copy" trailing="Ctrl+C" />
 * </List>
 * ```
 *
 * @function
 * @category MenuItem2
 */
export const MenuItem2 = forwardRef<HTMLDivElement, MenuItem2Props>(({ className, ...props }, ref) => (
    <Item {...props} className={cn('uui-menu-item2', className)} ref={ref} />
));

MenuItem2.displayName = 'MenuItem2';
