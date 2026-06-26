import settings from '@/store/modules/settings.js'

const { mutations, actions } = settings

describe('Store:settings', () => {
  describe('mutations', () => {
    it('CHANGE_SETTING updates an existing key', () => {
      const state = {
        fixedHeader: false,
        sidebarLogo: false
      }
      mutations.CHANGE_SETTING(state, { key: 'fixedHeader', value: true })
      expect(state.fixedHeader).toBe(true)
    })

    it('CHANGE_SETTING ignores a non-existing key', () => {
      const state = {
        fixedHeader: false,
        sidebarLogo: false
      }
      mutations.CHANGE_SETTING(state, { key: 'nonExistent', value: true })
      expect(state.nonExistent).toBeUndefined()
    })

    it('CHANGE_SETTING updates sidebarLogo', () => {
      const state = {
        fixedHeader: false,
        sidebarLogo: false
      }
      mutations.CHANGE_SETTING(state, { key: 'sidebarLogo', value: true })
      expect(state.sidebarLogo).toBe(true)
    })
  })

  describe('actions', () => {
    it('changeSetting commits CHANGE_SETTING', () => {
      const commit = jest.fn()
      const data = { key: 'fixedHeader', value: true }
      actions.changeSetting({ commit }, data)
      expect(commit).toHaveBeenCalledWith('CHANGE_SETTING', data)
    })
  })
})
