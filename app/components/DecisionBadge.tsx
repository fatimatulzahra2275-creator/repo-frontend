interface DecisionBadgeProps {
  decision: 'Ship' | 'Hold' | 'Reconfirm' | 'Cancel'
}

export default function DecisionBadge({ decision }: DecisionBadgeProps) {
  const badgeStyles: Record<string, string> = {
    Ship: 'bg-green-100 text-green-800 border-green-200',
    Hold: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    Reconfirm: 'bg-blue-100 text-blue-800 border-blue-200',
    Cancel: 'bg-red-100 text-red-800 border-red-200',
  }

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-normal border ${badgeStyles[decision] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
      {decision}
    </span>
  )
}