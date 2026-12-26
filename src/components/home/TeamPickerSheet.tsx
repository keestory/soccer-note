'use client'

import { Check } from 'lucide-react'
import { Sheet } from '@/components/design/Sheet'

export type TeamPickerOption = {
  id: string
  name: string
  roleLabel: string
}

interface TeamPickerSheetProps {
  title: string
  closeLabel: string
  selectedId: string
  teams: readonly TeamPickerOption[]
  onClose: () => void
  onSelect: (id: string) => void
}

/** A focused selection surface; membership and team switching remain owned by Home. */
export function TeamPickerSheet({ title, closeLabel, selectedId, teams, onClose, onSelect }: TeamPickerSheetProps) {
  return (
    <Sheet title={title} closeLabel={closeLabel} onClose={onClose} responsive>
      <ul className="space-y-2">
        {teams.map(team => {
          const selected = team.id === selectedId
          return (
            <li key={team.id}>
              <button
                type="button"
                aria-pressed={selected}
                data-sheet-initial-focus={selected ? true : undefined}
                onClick={() => onSelect(team.id)}
                className={`focus-ring flex min-h-16 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${selected
                  ? 'border-[color:var(--brand)] bg-[color:var(--chip)]'
                  : 'border-[color:var(--line)] bg-[color:var(--card2)] hover:border-[color:var(--control-line)]'}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold leading-6 [overflow-wrap:anywhere]">{team.name}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-[color:var(--text3)] [overflow-wrap:anywhere]">{team.roleLabel}</span>
                </span>
                <span aria-hidden="true" className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${selected
                  ? 'border-[color:var(--brand)] bg-[color:var(--brand)] text-[color:var(--on-brand)]'
                  : 'border-[color:var(--control-line)]'}`}>
                  {selected && <Check size={16} strokeWidth={2.5} />}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </Sheet>
  )
}
