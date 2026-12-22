import { InputArea, type InputAreaProps } from './InputArea'

export type TextareaSize = 'sm' | 'md' | 'lg'

export type TextareaProps = Omit<InputAreaProps, 'size' | 'autoResize' | 'description'> & {
  size?: TextareaSize
  /** Nome antigo de `description`. */
  hint?: InputAreaProps['description']
  /** Nome antigo de `autoResize`. */
  autoGrow?: boolean
}

/** Nome antigo do InputArea, mantido para as telas que ainda o importam. Em código novo, use InputArea. */
export function Textarea({ size = 'md', hint, autoGrow, ...resto }: TextareaProps) {
  return <InputArea size={size === 'md' ? 'base' : size} description={hint} autoResize={autoGrow} {...resto} />
}
