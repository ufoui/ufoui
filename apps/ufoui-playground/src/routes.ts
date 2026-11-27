import { ComponentType } from 'react';
import { IconType } from 'react-icons';
import {
    LuAppWindow,
    LuBadgeCheck,
    LuBell,
    LuBox,
    LuBringToFront,
    LuCalendarDays,
    LuChevronDown,
    LuCircleDot,
    LuGroup,
    LuListChecks,
    LuCirclePlus,
    LuHouse,
    LuImage,
    LuLayoutGrid,
    LuLink,
    LuList,
    LuListCollapse,
    LuLoader,
    LuMenu,
    LuMessageSquare,
    LuPalette,
    LuRectangleHorizontal,
    LuRepeat,
    LuSeparatorHorizontal,
    LuSlidersHorizontal,
    LuSparkles,
    LuSquareCheck,
    LuSquareCode,
    LuStar,
    LuTag,
    LuTextCursor,
    LuTextCursorInput,
    LuToggleLeft,
    LuTrendingUp,
    LuType,
    LuUser,
    LuWrench,
} from 'react-icons/lu';

import { paths } from './paths';
import { StartPage } from './pages/startPage';
import { CheckboxPage } from './pages/checkboxPage';
import { SwitchPage } from './pages/switchPage';
import { RadioPage } from './pages/radioPage';
import { RadioGroupPage } from './pages/radioGroupPage';
import { ButtonPage } from './pages/buttonPage';
import { BreadcrumbsPage } from './pages/breadcrumbsPage';
import { LinkPage } from './pages/linkPage';
import { FieldPage } from './pages/fieldPage';
import { FieldsPage } from './pages/fieldsPage';
import { FieldsetPage } from './pages/fieldsetPage';
import { FabPage } from './pages/fabPage';
import { MenuPage } from './pages/menuPage';
import { BadgePage } from './pages/badgePage';
import { CardPage } from './pages/cardPage';
import { TooltipPage } from './pages/tooltipPage';
import { IconButtonPage } from './pages/iconButtonPage';
import { ChipPage } from './pages/chipPage';
import { DialogPage } from './pages/dialogPage';
import { BoxPage } from './pages/boxPage';
import SpinnerPage from './pages/spinnerPage';
import AnimationPage from './pages/animationPage';
import { ListPage } from './pages/listPage';
import { ListBoxPage } from './pages/listBoxPage';
import { TreePage } from './pages/treePage';
import { SelectPage } from './pages/selectPage';
import { CollapsePage } from './pages/collapsePage';
import { AccordionPage } from './pages/accordionPage';
import { TabsPage } from './pages/tabsPage';
import { ToolbarPage } from './pages/toolbarPage';
import { DividerPage } from './pages/dividerPage';
import { ProgressPage } from './pages/progressPage';
import { SliderPage } from './pages/sliderPage';
import { ToastPage } from './pages/toastPage';
import { AvatarPage } from './pages/avatarPage';
import { RatingPage } from './pages/rating';
import { CalendarPage } from './pages/calendarPage';
import ColorPage from './pages/colorPage';
import { DataTablePage } from './pages/dataTablePage';
import { TestPage } from './pages/testPage';
import { StatusPage } from './pages/statusPage';
import { IconsPage } from './pages/iconsPage';
import { FontsPage } from './pages/fontsPage';

export interface AppRoute {
    label: string;
    path: string;
    component: ComponentType;
    icon?: IconType;
    showInNav?: boolean;
}

export const appRoutes: AppRoute[] = [
    { label: 'Home', path: paths.start, component: StartPage, icon: LuHouse, showInNav: true },
    { label: 'Toolbar', path: paths.toolbar, component: ToolbarPage, icon: LuWrench, showInNav: true },

    { label: 'Accordion', path: paths.accordion, component: AccordionPage, icon: LuListCollapse, showInNav: true },
    { label: 'Link', path: paths.link, component: LinkPage, icon: LuLink, showInNav: true },
    { label: 'Tabs', path: paths.tabs, component: TabsPage, icon: LuAppWindow, showInNav: true },
    { label: 'List', path: paths.list, component: ListPage, icon: LuList, showInNav: true },
    { label: 'ListBox', path: paths.listbox, component: ListBoxPage, icon: LuList, showInNav: true },
    { label: 'Tree', path: paths.tree, component: TreePage, icon: LuList, showInNav: true },
    { label: 'Calendar', path: paths.calendar, component: CalendarPage, icon: LuCalendarDays, showInNav: true },
    { label: 'Select', path: paths.select, component: SelectPage, icon: LuChevronDown, showInNav: true },
    { label: 'Card', path: paths.card, component: CardPage, icon: LuLayoutGrid, showInNav: true },
    { label: 'Slider', path: paths.slider, component: SliderPage, icon: LuSlidersHorizontal, showInNav: true },

    { label: 'TextField', path: paths.textField, component: FieldPage, icon: LuTextCursor, showInNav: true },
    { label: 'Fields', path: paths.fields, component: FieldsPage, icon: LuTextCursorInput, showInNav: true },
    { label: 'Fieldset', path: paths.fieldset, component: FieldsetPage, icon: LuGroup, showInNav: true },
    { label: 'Collapse', path: paths.collapse, component: CollapsePage, icon: LuChevronDown, showInNav: true },
    { label: 'Breadcrumbs', path: paths.breadcrumbs, component: BreadcrumbsPage, icon: LuRepeat, showInNav: true },

    { label: 'Button', path: paths.button, component: ButtonPage, icon: LuRectangleHorizontal, showInNav: true },
    { label: 'Icon Button', path: paths.iconButton, component: IconButtonPage, icon: LuSquareCode, showInNav: true },
    { label: 'Fab', path: paths.fab, component: FabPage, icon: LuCirclePlus, showInNav: true },
    { label: 'Chip', path: paths.chip, component: ChipPage, icon: LuTag, showInNav: true },

    { label: 'Checkbox', path: paths.checkbox, component: CheckboxPage, icon: LuSquareCheck, showInNav: true },
    { label: 'Radio', path: paths.radio, component: RadioPage, icon: LuCircleDot, showInNav: true },
    { label: 'RadioGroup', path: paths.radioGroup, component: RadioGroupPage, icon: LuListChecks, showInNav: true },
    { label: 'Switch', path: paths.switch, component: SwitchPage, icon: LuToggleLeft, showInNav: true },

    { label: 'Menu', path: paths.menu, component: MenuPage, icon: LuMenu, showInNav: true },
    { label: 'Divider', path: paths.divider, component: DividerPage, icon: LuSeparatorHorizontal, showInNav: true },

    { label: 'Badge', path: paths.badge, component: BadgePage, icon: LuBadgeCheck, showInNav: true },
    { label: 'Status', path: paths.status, component: StatusPage, icon: LuTag, showInNav: true },
    { label: 'Tooltip', path: paths.tooltip, component: TooltipPage, icon: LuMessageSquare, showInNav: true },
    { label: 'Dialog', path: paths.dialog, component: DialogPage, icon: LuBringToFront, showInNav: true },

    { label: 'Box', path: paths.box, component: BoxPage, icon: LuBox, showInNav: true },
    { label: 'Spinner', path: paths.spinner, component: SpinnerPage, icon: LuLoader, showInNav: true },
    { label: 'Animation', path: paths.animation, component: AnimationPage, icon: LuSparkles, showInNav: true },

    { label: 'Progress', path: paths.progress, component: ProgressPage, icon: LuTrendingUp, showInNav: true },
    { label: 'Toast', path: paths.toast, component: ToastPage, icon: LuBell, showInNav: true },

    { label: 'Avatar', path: paths.avatar, component: AvatarPage, icon: LuUser, showInNav: true },
    { label: 'Rating', path: paths.rating, component: RatingPage, icon: LuStar, showInNav: true },

    { label: 'Color', path: paths.color, component: ColorPage, icon: LuPalette, showInNav: true },
    { label: 'Icons', path: paths.icons, component: IconsPage, icon: LuImage, showInNav: true },
    { label: 'Fonts', path: paths.fonts, component: FontsPage, icon: LuType, showInNav: true },

    { label: 'DataTable', path: paths.dataTable, component: DataTablePage, icon: LuLayoutGrid, showInNav: true },
    { label: 'Test', path: paths.test, component: TestPage, icon: LuWrench, showInNav: true },
];
