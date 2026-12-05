import { List } from '@/components/design-system'

export function GearList({
  items,
  variant,
  columns = 'one',
}: {
  items: string[]
  variant: 'required' | 'included'
  columns?: 'one' | 'responsiveTwo'
}) {
  const included = variant === 'included'
  return (
    <List
      items={items}
      columns={columns}
      marker={included ? 'check' : 'bullet'}
      spacing={included ? 'relaxed' : 'default'}
    />
  )
}
