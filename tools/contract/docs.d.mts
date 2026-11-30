export type DocProps = Record<string, string | boolean | number>
export type ChooserOption = {
  id: string
  label: string
  hint: string
  set?: DocProps
  why?: string
  dark?: boolean
  fallback?: { set: DocProps; why: string }
}
export type ChooserStep = { title: string; options: ChooserOption[] }
export type Combination = { when: Record<string, string>; allow: Record<string, string[]> }
export function isAllowed(
  combinations: Combination[] | undefined,
  props: Record<string, unknown>,
): boolean
export function resolveChooser(
  steps: ChooserStep[],
  selection: string[],
  combinations: Combination[] | undefined,
): { props: DocProps; why: string[]; dark: boolean }
export function allSelections(steps: ChooserStep[]): string[][]
