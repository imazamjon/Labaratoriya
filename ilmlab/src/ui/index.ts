/**
 * ZehnUp design system — import everything from 'src/ui'.
 * Docs: docs/design-system.md · Showcase: #/dev/ui
 */
export { cn, focusRing } from './cn'

export { Logo, type LogoProps } from './Logo'
export {
  GirihPattern, IslimiBorder, CornerMotif, StarMedallion,
  type GirihPatternProps, type IslimiBorderProps, type CornerMotifProps, type StarMedallionProps, type OrnamentTone, type MedallionTone,
} from './Ornament'
export {
  OrnamentBackdrop, HoshiyaColumn, HoshiyaBand, Rosette, PeshtoqArch, CornerBrackets, PageOrnaments,
  type OrnamentBackdropProps, type HoshiyaColumnProps, type HoshiyaBandProps, type RosetteProps, type PeshtoqArchProps,
  type CornerBracketsProps, type PageOrnamentsProps,
} from './Ornament'
export { AppHeader, LangSwitch, Breadcrumbs, type AppHeaderProps, type LangSwitchProps, type Crumb } from './AppHeader'

export {
  Button, ButtonLink, IconButton, Spinner, buttonClass,
  type ButtonProps, type ButtonLinkProps, type IconButtonProps, type ButtonVariant, type ButtonSize,
} from './Button'
export { useCardLink } from './cardLink'
export { Card, Panel, SectionTitle, KeyValue, KeyValueList, type CardProps, type PanelProps, type SectionTitleProps, type KeyValueProps, type ValueTone } from './Card'
export { Badge, Chip, type BadgeProps, type BadgeTone, type ChipProps } from './Badge'
export { Tabs, TabPanel, Segmented, type TabItem, type TabsProps, type TabPanelProps, type SegmentedProps } from './Tabs'
export { ProgressBar, ProgressRing, type ProgressBarProps, type ProgressRingProps, type ProgressTone } from './Progress'
export {
  Tooltip, Popover, InspectorCard, HazardPill, hazardMeta, formatTemp, tempTone,
  type TooltipProps, type PopoverProps, type InspectorCardProps, type InspectorContentRow, type InspectorRow,
} from './Popover'

export { toast, dismissToast, clearToasts, TOAST_DURATION, type ToastKind, type ToastItem } from './toast'
export { Toaster, type ToasterProps } from './Toaster'

export { ReagentButton, type ReagentButtonProps } from './ReagentButton'
export { StepItem, StepList, type StepItemProps, type StepStatus } from './StepItem'
export { EmptyState, Skeleton, SkeletonText, type EmptyStateProps, type SkeletonProps } from './EmptyState'

export {
  readProgress, useProgress, lessonFraction, lessonStatus, PROGRESS_KEY,
  type LessonProgress, type ProgressMap, type LessonStatus,
} from './lessonProgress'
