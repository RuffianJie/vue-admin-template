import getPageTitle from '@/utils/get-page-title.js'

describe('Utils:getPageTitle', () => {
  it('returns full title with page title', () => {
    expect(getPageTitle('Dashboard')).toBe('Dashboard - Vue Admin Template')
  })

  it('returns default title when no page title provided', () => {
    expect(getPageTitle()).toBe('Vue Admin Template')
  })

  it('returns default title when page title is empty string', () => {
    expect(getPageTitle('')).toBe('Vue Admin Template')
  })

  it('returns default title when page title is null', () => {
    expect(getPageTitle(null)).toBe('Vue Admin Template')
  })

  it('returns default title when page title is undefined', () => {
    expect(getPageTitle(undefined)).toBe('Vue Admin Template')
  })
})
