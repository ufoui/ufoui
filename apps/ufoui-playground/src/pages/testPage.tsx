import { ReactNode, useState } from 'react';
import { MdContentCopy, MdContentCut, MdContentPaste, MdInbox, MdOpenInNew, MdShare, MdStar } from 'react-icons/md';

import {
    ArrowRightIcon,
    Article,
    Aside,
    Badge,
    BorderColor,
    CheckIcon,
    Content,
    Divider,
    ElementBorder,
    ElementDensity,
    ElementElevation,
    ElementShape,
    ElementSize,
    Flex,
    H1,
    H2,
    H3,
    List,
    Menu,
    MenuItem,
    MenuItem2,
    MenuItemType,
    MenuVariant,
    Option,
    P,
    Section,
    Select,
    SurfaceColor,
} from '@ufoui/core';

import { Modifiers } from '../components/modifiers/modifiers';

interface Row {
    badge?: string;
    checked?: boolean;
    description?: string;
    disabled?: boolean;
    divider?: boolean;
    endIcon?: ReactNode;
    icon?: ReactNode;
    label: string;
    shortcut?: string;
    submenu?: boolean;
    type?: MenuItemType;
}

const rows: Row[] = [
    { label: 'Cut', icon: <MdContentCut />, shortcut: 'Ctrl+X' },
    { label: 'Copy', icon: <MdContentCopy />, shortcut: 'Ctrl+C' },
    { label: 'Paste', icon: <MdContentPaste />, shortcut: 'Ctrl+V', disabled: true, divider: true },
    { label: 'Inbox', icon: <MdInbox />, badge: '5', type: 'option' },
    { label: 'Starred', icon: <MdStar />, badge: '12', shortcut: 'Ctrl+S', type: 'option' },
    { label: 'Archive', description: 'Older than 30 days', type: 'option', divider: true },
    { label: 'Show grid', type: 'checkbox', checked: true },
    { label: 'Show rulers', type: 'checkbox' },
    { label: 'Share', icon: <MdShare />, description: 'Send a link to this document', submenu: true },
    { label: 'Open in new window', endIcon: <MdOpenInNew /> },
    { label: 'Very long label that does not fit into the menu width', description: 'And a long description that does not fit into the menu width either' },
];

const toTrailing = ({ shortcut, badge, endIcon, submenu }: Row) =>
    (shortcut ?? badge ?? endIcon ?? submenu) && (
        <>
            {shortcut}
            {badge && <Badge value={badge} />}
            {submenu ? ArrowRightIcon : endIcon}
        </>
    );

export const TestPage = () => {
    const [density, setDensity] = useState<ElementDensity | null>(null);
    const [shape, setShape] = useState<ElementShape | null>(null);
    const [color, setColor] = useState<SurfaceColor | null>(null);
    const [elevation, setElevation] = useState<ElementElevation | null>(null);
    const [border, setBorder] = useState<ElementBorder | null>(null);
    const [borderColor, setBorderColor] = useState<BorderColor | null>(null);
    const [size, setSize] = useState<ElementSize | null>(null);
    const [selected, setSelected] = useState('Inbox');

    const renderItems = () =>
        rows.flatMap(row => [
            <MenuItem2
                description={row.description}
                disabled={row.disabled}
                key={row.label}
                label={row.label}
                leading={row.type === 'checkbox' ? row.checked && CheckIcon : row.icon}
                size={size ?? undefined}
                trailing={toTrailing(row)}
                value={row.type === 'option' ? row.label : undefined}
            />,
            row.divider && <Divider key={`${row.label}-divider`} />,
        ]);

    const renderOptions = () =>
        rows.map(row => (
            <Option
                description={row.description}
                disabled={row.disabled}
                key={row.label}
                label={row.label}
                leading={row.icon}
                size={size ?? undefined}
                value={row.label}
            />
        ));

    const renderMenuItems = () =>
        rows.flatMap(row => [
            <MenuItem
                badge={row.badge}
                checked={row.checked}
                description={row.description}
                disabled={row.disabled}
                endIcon={row.endIcon}
                icon={row.icon}
                key={row.label}
                label={row.label}
                onChange={() => {
                    setSelected(row.label);
                }}
                selected={selected === row.label}
                shortcut={row.shortcut}
                type={row.type}>
                {row.submenu && (
                    <Menu>
                        <MenuItem label="Email" />
                        <MenuItem label="Copy link" />
                    </Menu>
                )}
            </MenuItem>,
            row.divider && <Divider key={`${row.label}-divider`} />,
        ]);

    const renderVariant = (variant: MenuVariant) => (
        <Section alignItems="start" gap={12}>
            <H2>{variant === 'expressive' ? 'Expressive' : 'Baseline'}</H2>
            <Flex alignItems="start" gap={24} wrap>
                <Section alignItems="start" gap={8}>
                    <H3>MenuItem2</H3>
                    <List
                        density={density ?? undefined}
                        border={border ?? undefined}
                        borderColor={borderColor ?? undefined}
                        color={color ?? undefined}
                        elevation={elevation ?? undefined}
                        height={variant === 'expressive' ? 524 : 536}
                        onChange={values => {
                            setSelected(values[0]);
                        }}
                        selection="single"
                        selectionSlot="none"
                        shape={shape ?? undefined}
                        type="listbox"
                        value={selected}
                        variant={variant}
                        width={280}>
                        {renderItems()}
                    </List>
                </Section>
                <Section alignItems="start" gap={8}>
                    <H3>MenuItem</H3>
                    <Menu
                        border={border ?? undefined}
                        borderColor={borderColor ?? undefined}
                        color={color ?? undefined}
                        density={density ?? undefined}
                        docked
                        elevation={elevation ?? undefined}
                        open
                        shape={shape ?? undefined}
                        variant={variant}>
                        {renderMenuItems()}
                    </Menu>
                </Section>
            </Flex>
        </Section>
    );

    return (
        <Article direction="row" fullWidth>
            <Content direction="col" gap={24} grow p={16}>
                <H1>Test</H1>
                <P>Temporary page: visual migration MenuItem → Item. Selected: {selected}</P>
                <Flex alignItems="start" gap={48} wrap>
                    {renderVariant('baseline')}
                    {renderVariant('expressive')}
                </Flex>
                <Flex alignItems="start" gap={24} wrap>
                    <Select density={density ?? undefined} filled label="Filled">
                        {renderOptions()}
                    </Select>
                    <Select density={density ?? undefined} label="Outlined" outlined>
                        {renderOptions()}
                    </Select>
                    <Select classic density={density ?? undefined} label="Classic">
                        {renderOptions()}
                    </Select>
                </Flex>
            </Content>

            <Aside>
                <Modifiers
                    border={border}
                    borderColor={borderColor}
                    density={density}
                    elevation={elevation}
                    onChange={({ border: bd, borderColor: bc, density: dn, elevation: el, shape: sp, size: sz, surfaceColor: sc }) => {
                        setColor(sc ?? null);
                        setBorder(bd ?? null);
                        setBorderColor(bc ?? null);
                        setDensity(dn ?? null);
                        setElevation(el ?? null);
                        setShape(sp ?? null);
                        setSize(sz ?? null);
                    }}
                    shape={shape}
                    size={size}
                    surfaceColor={color}
                />
            </Aside>
        </Article>
    );
};
