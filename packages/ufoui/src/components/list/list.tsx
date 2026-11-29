import React, { ReactNode, useEffect, useRef } from 'react';

import { SelectionContext } from '../../context';
import { useSelection, useSelectionState } from '../../hooks';
import { useFocusNavigation } from '../../hooks/useFocusNavigation';
import {
    cn,
    ControlStyle,
    ElementDensity,
    ElementEffects,
    ElementShape,
    ElementSize,
    getOnColorName,
    SurfaceColor,
} from '../../utils';
import { BoxBase, BoxBaseProps } from '../base';
import type { ItemVariant } from '../item/item';

/** @category List */
export type ListType = 'list' | 'listbox' | 'tree';

/** @category List */
export type ListSelection = 'none' | 'single' | 'multiple';

/** @category List */
export type ListSelectionMarker = 'auto' | 'checkbox' | 'radio' | 'icon' | 'switch';

/** @category List */
export type ListSelectionScroll = 'none' | 'nearest' | 'center';

/** @category List */
export type ListSelectionSlot = 'none' | 'leading' | 'trailing';

/** @category List */
export interface ListConfig {
    density?: ElementDensity;

    /** Marks the child items as drag sources. */
    draggable?: boolean;

    /** Interaction visual effects, shared with the child items. */
    effects?: ElementEffects;

    /** Releases the `icon` marker space of unselected child items. */
    fluidMarker?: boolean;

    itemRole: 'listitem' | 'option' | 'treeitem';

    /** Keyboard focus controller shared with the child items. */
    nav?: ReturnType<typeof useFocusNavigation>;

    /** Background color of selected items, shared with the child items. */
    selectedColor?: SurfaceColor;

    /** Shape override of selected items, shared with the child items. */
    selectedShape?: ElementShape;

    /** Selection mode enabled for the list. */
    selection: ListSelection;

    /** Selection marker kind, shared with the child items. */
    selectionMarker?: ListSelectionMarker;

    /** Slot holding the selection marker, shared with the child items. */
    selectionSlot?: ListSelectionSlot;

    /** Corner shape, shared with the child items. */
    shape?: ElementShape;

    /** Fixed item height, shared with the child items. */
    size?: ElementSize;

    type: ListType;

    /** Visual variant, shared with the child items. */
    variant?: ItemVariant;
}

/**
 * Props for the {@link List} component.
 *
 * @category List
 */
export interface ListProps extends Omit<BoxBaseProps, 'type' | 'onChange' | 'draggable'> {
    children: ReactNode;

    /** Uncontrolled initial selected value(s). */
    defaultValue?: string | string[];

    /** Density preset propagated to all child items. */
    density?: ElementDensity;

    /** Disables all child items. */
    disabled?: boolean;

    /** Makes all child items draggable. */
    draggable?: boolean;

    /** Interaction visual effects of all child items, or `'none'` to disable them all. */
    effects?: ElementEffects;

    /**
     * Releases the selection marker space of unselected child items, so the marker appears only on selection.
     * Applies to the `icon` marker; control markers always keep their space. Default: `false`.
     */
    fluidMarker?: boolean;

    /** Change handler called with the new selected values array. */
    onChange?: (values: string[]) => void;

    /** Background color of selected child items. Default: `'secondaryContainer'`. */
    selectedColor?: SurfaceColor;

    /** Shape override of selected child items. */
    selectedShape?: ElementShape;

    /** Selection mode enabled for the list. */
    selection?: ListSelection;

    /**
     * Selection marker kind, shared by all child items. `auto` renders a radio for single
     * and a checkbox for multiple selection; `icon` renders a check mark on selected items only;
     * `switch` renders a switch, meant for multiple selection in the trailing slot.
     */
    selectionMarker?: ListSelectionMarker;

    /**
     * Scrolls the first selected item into view on mount - `nearest` with minimal movement,
     * `center` to the middle of the list. Default: `'none'`.
     */
    selectionScroll?: ListSelectionScroll;

    /** Slot holding the selection marker, shared by all child items. */
    selectionSlot?: ListSelectionSlot;

    /** Fixed height of all child items that also limits their visible text lines. Default: none (height grows with content) */
    size?: ElementSize;

    /** ARIA role family applied to the list and to its child items. */
    type?: ListType;

    /** Controlled selected value(s). */
    value?: string | string[];

    /** Visual variant shared by all child items. Default: `'baseline'`. */
    variant?: ItemVariant;
}

/**
 * **List** - vertical container for {@link ListItem} elements.
 *
 * When `type="listbox"` is set, enables keyboard navigation and
 * selection via {@link SelectionContext}. Supports both controlled
 * (`value` + `onChange`) and uncontrolled (`defaultValue`) modes.
 *
 * @example
 * ```tsx
 * <List type="listbox" selection="single" defaultValue="a">
 *   <Item value="a" label="Apple" />
 *   <Item value="b" label="Banana" />
 * </List>
 * ```
 *
 * @category List
 */
export const List = ({
    children,
    className,
    color,
    style,
    type = 'list',
    value,
    defaultValue,
    selectedColor,
    selectedShape,
    selection = 'none',
    selectionMarker,
    selectionScroll = 'none',
    selectionSlot,
    onChange,
    density,
    disabled,
    draggable,
    effects,
    fluidMarker,
    shape,
    size,
    variant,
    ...props
}: ListProps) => {
    const ss = useSelectionState({
        type: selection === 'multiple' ? 'multiple' : 'single',
        value,
        defaultValue,
        onChange,
    });
    const finalDisabled = useSelection()?.disabled || disabled;
    const nav = useFocusNavigation('vertical', { loop: false, roving: true });
    const rootRef = useRef<HTMLElement>(null);
    const controlStyle = ControlStyle(style);
    controlStyle.token('--uui-variant-color', color && getOnColorName(color, true));
    const finalShape = shape ?? (variant === 'expressive' ? 'rounded' : 'square');

    const config: ListConfig = {
        itemRole: type === 'listbox' ? 'option' : type === 'tree' ? 'treeitem' : 'listitem',
        density,
        draggable,
        effects,
        fluidMarker,
        nav,
        selectedColor,
        selectedShape,
        selection,
        selectionMarker,
        selectionSlot,
        shape,
        size,
        type,
        variant,
    };

    useEffect(() => {
        const root = rootRef.current;
        const inner = root?.querySelector<HTMLElement>('.uui-list-scroll');
        const item = root?.querySelector<HTMLElement>('.uui-selected');
        if (selectionScroll === 'none' || !root || !inner || !item) {
            return;
        }
        const scroll = inner.scrollHeight > inner.clientHeight ? inner : root;
        const top =
            item.getBoundingClientRect().top - scroll.getBoundingClientRect().top - scroll.clientTop + scroll.scrollTop;
        scroll.scrollTop =
            selectionScroll === 'center'
                ? top - (scroll.clientHeight - item.offsetHeight) / 2
                : Math.min(Math.max(scroll.scrollTop, top + item.offsetHeight - scroll.clientHeight), top);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <SelectionContext.Provider value={{ ...ss, config, disabled: finalDisabled }}>
            <BoxBase
                {...props}
                aria-orientation="vertical"
                className={cn('uui-list', variant === 'expressive' && 'uui-expressive', className)}
                color={color}
                ref={rootRef}
                role={type}
                shape={finalShape}
                style={controlStyle.get()}>
                <div className="uui-list-scroll uui-flex uui-flex-col" role="none">
                    {children}
                </div>
            </BoxBase>
        </SelectionContext.Provider>
    );
};
