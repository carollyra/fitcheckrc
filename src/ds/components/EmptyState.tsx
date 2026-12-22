import { Empty, type EmptyProps, type EmptyVariant } from './Empty'

/* O EmptyState virou Empty. Este arquivo mantém o nome antigo funcionando e repassa a peça nova. */
export * from './Empty'

export type EmptyStateVariant = EmptyVariant
export type EmptyStateSize = 'sm' | 'md' | 'lg'
export type EmptyStateProps = Omit<EmptyProps, 'size'> & { size?: EmptyStateSize }

/** @deprecated Use `Empty`. O tamanho `md` agora se chama `base`. */
export function EmptyState({ size = 'md', ...resto }: EmptyStateProps) {
  return <Empty size={size === 'md' ? 'base' : size} {...resto} />
}
