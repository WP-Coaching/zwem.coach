export function List({
  items,
  marker = 'bullet',
  spacing = 'default',
}: {
  items: string[]
  marker?: 'bullet' | 'check'
  spacing?: 'default' | 'relaxed'
}) {
  const isCheck = marker === 'check'
  return (
    <ul className={spacing === 'relaxed' ? 'space-y-3 mb-6' : 'space-y-3'}>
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
