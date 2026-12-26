import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { TeamPickerSheet } from '@/components/home/TeamPickerSheet'
import { HomeHeader } from '@/components/home/HomeHeader'

const options = [
  { id: 'a', name: 'FC 노트', roleLabel: '코치' },
  { id: 'b', name: '서울 유나이티드', roleLabel: '멤버' },
  { id: 'c', name: '아주긴팀이름'.repeat(14), roleLabel: '보호자' },
]

describe('Home team picker accessibility and selection', () => {
  it('renders one selected team, role labels and accessible modal controls', () => {
    const html = renderToStaticMarkup(createElement(TeamPickerSheet, {
      title: '팀 선택', closeLabel: '닫기', selectedId: 'b',
      teams: options, onClose: vi.fn(), onSelect: vi.fn(),
    }))
    expect(html).toContain('role="dialog"')
    expect(html).toContain('aria-modal="true"')
    expect(html).toContain('aria-label="팀 선택"')
    expect(html).toContain('aria-label="닫기"')
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1)
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(2)
    expect(html).toContain('data-sheet-initial-focus="true"')
    expect(html).toContain('서울 유나이티드')
    expect(html).toContain('보호자')
    expect(html).toContain(options[2].name)
    expect(html).toContain('sn-sheet-backdrop--responsive')
  })

  it('exposes expanded dialog state on the trigger while preserving static previews', () => {
    const props = {
      teamName: 'FC 노트', displayName: '김', teamPickerLabel: '팀 선택',
      profileLabel: '프로필', notification: null,
    }
    const active = renderToStaticMarkup(createElement(HomeHeader, { ...props, onSelectTeam: vi.fn(), teamPickerOpen: true }))
    expect(active).toContain('aria-haspopup="dialog"')
    expect(active).toContain('aria-expanded="true"')
    const fixture = renderToStaticMarkup(createElement(HomeHeader, props))
    expect(fixture).not.toContain('aria-haspopup')
  })
})
