// Icônes des composants dans la recherche. Un composant choisit la sienne par son nom, dans
// `icon` de <nom>.docs.json : ajouter un composant ne demande rien ici tant que son icône existe.
import {
  AppWindow,
  CalendarDays,
  CalendarRange,
  ChevronsUpDown,
  CircleDot,
  Component,
  ListTree,
  MessageSquareText,
  MousePointerClick,
  PanelBottom,
  PanelLeft,
  RectangleHorizontal,
  SquareCheck,
  Tag,
  ToggleRight,
} from "lucide-vue-next"

export const ICONS = {
  "app-window": AppWindow,
  "calendar-days": CalendarDays,
  "calendar-range": CalendarRange,
  "chevrons-up-down": ChevronsUpDown,
  "circle-dot": CircleDot,
  "list-tree": ListTree,
  "message-square-text": MessageSquareText,
  "mouse-pointer-click": MousePointerClick,
  "panel-bottom": PanelBottom,
  "panel-left": PanelLeft,
  "rectangle-horizontal": RectangleHorizontal,
  "square-check": SquareCheck,
  tag: Tag,
  "toggle-right": ToggleRight,
} as const
export const iconOf = (name?: string) => ICONS[name as keyof typeof ICONS] ?? Component
