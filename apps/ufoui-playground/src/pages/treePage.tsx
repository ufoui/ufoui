import { useState } from 'react';
import { MdFolder, MdImage, MdInbox, MdPerson, MdSettings, MdStar } from 'react-icons/md';

import {
    Article,
    Aside,
    BorderColor,
    Content,
    Divider,
    ElementBorder,
    ElementDensity,
    ElementElevation,
    ElementShape,
    Flex,
    H1,
    H2,
    ItemLines,
    ListSelection,
    ListSelectionMarker,
    ListSelectionScroll,
    ListSelectionSlot,
    Section,
    SurfaceColor,
    Tree,
    TreeItem,
} from '@ufoui/core';

import { Modifiers } from '../components/modifiers/modifiers';

export const TreePage = () => {
    const [color, setColor] = useState<SurfaceColor | null>(null);
    const [shape, setShape] = useState<ElementShape | null>(null);
    const [elevation, setElevation] = useState<ElementElevation | null>(null);
    const [border, setBorder] = useState<ElementBorder | null>(null);
    const [borderColor, setBorderColor] = useState<BorderColor | null>(null);
    const [density, setDensity] = useState<ElementDensity | null>(null);
    const [selectedColor, setSelectedColor] = useState<SurfaceColor | null>(null);
    const [selectedShape, setSelectedShape] = useState<ElementShape | null>(null);
    const [selection, setSelection] = useState<ListSelection | null>(null);
    const [selectionMarker, setSelectionMarker] = useState<ListSelectionMarker | null>(null);
    const [selectionScroll, setSelectionScroll] = useState<ListSelectionScroll | null>(null);
    const [selectionSlot, setSelectionSlot] = useState<ListSelectionSlot | null>(null);
    const [draggable, setDraggable] = useState<boolean | null>(null);
    const [disabled, setDisabled] = useState<boolean | null>(null);
    const [fluidMarker, setFluidMarker] = useState<boolean | null>(null);
    const [lines, setLines] = useState<ItemLines | null>(null);

    const shared = {
        border: border ?? undefined,
        borderColor: borderColor ?? undefined,
        color: color ?? 'surface',
        density: density ?? undefined,
        disabled: disabled ?? undefined,
        draggable: draggable ?? undefined,
        elevation: elevation ?? undefined,
        fluidMarker: fluidMarker ?? undefined,
        maxWidth: 520,
        selectedColor: selectedColor ?? undefined,
        selectedShape: selectedShape ?? undefined,
        selection: selection ?? undefined,
        selectionMarker: selectionMarker ?? undefined,
        selectionScroll: selectionScroll ?? undefined,
        selectionSlot: selectionSlot ?? undefined,
        shape: shape ?? undefined,
    };

    const items = [
        <TreeItem key="inbox" label="Inbox" leading={<MdInbox />} lines={lines ?? undefined} value="nested-inbox" />,
        <TreeItem key="starred" label="Starred" leading={<MdStar />} lines={lines ?? undefined} value="nested-starred" />,
        <TreeItem key="settings" label="Settings" leading={<MdSettings />} lines={lines ?? undefined} value="nested-settings" />,
        <Divider key="divider" />,
        <TreeItem defaultOpen description="Single level" key="projects" label="Projects" leading={<MdFolder />} lines={lines ?? undefined}>
            <TreeItem label="Alpha" lines={lines ?? undefined} value="nested-alpha" />
            <TreeItem label="Beta" lines={lines ?? undefined} value="nested-beta" />
            <TreeItem label="Gamma" lines={lines ?? undefined} value="nested-gamma" />
        </TreeItem>,
        <TreeItem description="Two levels" key="workspace" label="Workspace" leading={<MdFolder />} lines={lines ?? undefined}>
            <TreeItem label="Overview" lines={lines ?? undefined} value="nested-ws-overview" />
            <TreeItem label="Team" leading={<MdPerson />} lines={lines ?? undefined}>
                <TreeItem label="Anna" lines={lines ?? undefined} value="nested-ws-anna" />
                <TreeItem label="Marek" lines={lines ?? undefined} value="nested-ws-marek" />
            </TreeItem>
        </TreeItem>,
        <TreeItem description="Two levels" key="media" label="Media" leading={<MdFolder />} lines={lines ?? undefined}>
            <TreeItem label="Images" leading={<MdImage />} lines={lines ?? undefined}>
                <TreeItem label="Cover.png" lines={lines ?? undefined} value="nested-media-cover" />
                <TreeItem label="Hero.jpg" lines={lines ?? undefined} value="nested-media-hero" />
            </TreeItem>
            <TreeItem label="Archive" lines={lines ?? undefined} value="nested-media-archive" />
        </TreeItem>,
        <TreeItem description="No icons" key="documents" label="Documents" lines={lines ?? undefined}>
            <TreeItem label="Drafts" lines={lines ?? undefined}>
                <TreeItem label="Notes.txt" lines={lines ?? undefined} value="nested-docs-notes" />
                <TreeItem label="Plan.md" lines={lines ?? undefined} value="nested-docs-plan" />
            </TreeItem>
            <TreeItem label="Report.pdf" lines={lines ?? undefined} value="nested-docs-report" />
        </TreeItem>,
    ];

    return (
        <Article direction="row" fullWidth>
            <Content direction="col" gap={24} grow p={16}>
                <H1>Tree</H1>
                <Flex gap={24}>
                    <Section alignItems="start" gap={12}>
                        <H2>Baseline</H2>
                        <Tree {...shared}>{items}</Tree>
                    </Section>
                    <Section alignItems="start" gap={12}>
                        <H2>Expressive</H2>
                        <Tree {...shared} variant="expressive">
                            {items}
                        </Tree>
                    </Section>
                </Flex>
            </Content>

            <Aside>
                <Modifiers
                    border={border}
                    borderColor={borderColor}
                    density={density}
                    disabled={disabled}
                    draggable={draggable}
                    elevation={elevation}
                    fluidMarker={fluidMarker}
                    lines={lines}
                    onChange={({
                        surfaceColor: sc,
                        elevation: el,
                        shape: sp,
                        border: bd,
                        borderColor: bc,
                        density: dn,
                        disabled: dis,
                        selectedShape: selShape,
                        selectedSurfaceColor: selColor,
                        selection: sel,
                        selectionMarker: marker,
                        selectionScroll: scroll,
                        selectionSlot: slot,
                        draggable: drag,
                        fluidMarker: fluid,
                        lines: ln,
                    }) => {
                        setColor(sc ?? null);
                        setShape(sp ?? null);
                        setElevation(el ?? null);
                        setBorder(bd ?? null);
                        setBorderColor(bc ?? null);
                        setDensity(dn ?? null);
                        setDisabled(dis ?? null);
                        setSelectedColor(selColor ?? null);
                        setSelectedShape(selShape ?? null);
                        setSelection(sel ?? null);
                        setSelectionMarker(marker ?? null);
                        setSelectionScroll(scroll ?? null);
                        setSelectionSlot(slot ?? null);
                        setDraggable(drag ?? null);
                        setFluidMarker(fluid ?? null);
                        setLines(ln ?? null);
                    }}
                    selectedShape={selectedShape}
                    selectedSurfaceColor={selectedColor}
                    selection={selection}
                    selectionMarker={selectionMarker}
                    selectionScroll={selectionScroll}
                    selectionSlot={selectionSlot}
                    shape={shape}
                    surfaceColor={color}
                />
            </Aside>
        </Article>
    );
};
