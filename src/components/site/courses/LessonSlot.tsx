export function LessonSlot({
  day,
  time,
  description,
}: {
  day: string
  time: string
  description: string
}) {
  return (
    <div className="bg-ocean-50 p-3 rounded-lg border border-ocean-100">
      <span className="font-medium text-athletic-primary">{day}:</span> {time}
      <br />
      <span className="text-sm text-gray-500">{description}</span>
    </div>
  )
}
