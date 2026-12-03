import { List } from '@/components/design-system'

export function GearList({
  items,
  variant,
}: {
  items: string[]
  variant: 'required' | 'included'
}) {
  const included = variant === 'included'
  return (
    <List
      items={items}
      marker={included ? 'check' : 'bullet'}
      spacing={included ? 'relaxed' : 'default'}
    />
  )
}
