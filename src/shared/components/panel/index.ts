/**
 * Panel UI kit — shared building blocks for the login panels ported from the live screen set
 * (Vendor, Admin, Reports, AI catalogue, Flow charts). Styles match the District / SHDO dashboards.
 */
export { bi, inLang, useText } from './text';
export type { Text } from './text';

export { Badge } from './Badge';
export type { Tone } from './Badge';

export { Button } from './Button';
export type { ButtonVariant } from './Button';

export { PageHead, Card, Kpi, KpiGrid, Alert, AIInsight, Split, Stack, Screen } from './Layout';
export type { KpiTone, AlertTone } from './Layout';

export { DataTable, StackedCell, MonoCell } from './DataTable';
export type { Column } from './DataTable';

export {
  Field,
  TextInput,
  SelectInput,
  TextArea,
  FileInput,
  Checkbox,
  FormGrid,
  FilterBar,
} from './FormControls';
export type { SelectOption } from './FormControls';

export {
  Pipeline,
  Timeline,
  KeyValueList,
  ProgressBar,
  toneForPercent,
  StatChip,
} from './Displays';
export type { PipelineStep, TimelineItem, KeyValue, BarTone } from './Displays';

export { useToast, Toast } from './Toast';

export { DashboardShell } from './DashboardShell';
export { SidebarMenuToggle, sidebarMenuClass } from './SidebarMenuToggle';
export type { ScreenTab, SidebarItem, SidebarGroup, SidebarConfig } from './DashboardShell';
