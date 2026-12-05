export function List({
  items,
  marker = 'bullet',
  spacing = 'default',
  columns = 'one',
}: {
  items: string[]
  marker?: 'bullet' | 'check'
  spacing?: 'default' | 'relaxed'
  columns?: 'one' | 'responsiveTwo'
}) {
  const isCheck = marker === 'check'
  const listSpacing = spacing === 'relaxed' ? 'space-y-3 mb-6' : 'space-y-3'
  return (
    <ul
      className={
        columns === 'responsiveTwo' ? 'grid sm:grid-cols-2 gap-3' : listSpacing
      }
    >
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2">
          <span
            className={
              isCheck
                ? 'text-athletic-success mt-1'
                : 'text-athletic-accent mt-1'
            }
          >
            {isCheck ? '✓' : '•'}
          </span>
          <span className="text-gray-700">{item}</span>
        </li>
      ))}
    </ul>
  )
}
