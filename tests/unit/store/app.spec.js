import Cookies from 'js-cookie'
import app from '@/store/modules/app.js'

const { mutations, actions } = app

describe('Store:app', () => {
  afterEach(() => {
    Cookies.remove('sidebarStatus')
  })

  describe('mutations', () => {
    it('TOGGLE_SIDEBAR closes an opened sidebar', () => {
      const state = {
        sidebar: { opened: true, withoutAnimation: true },
        device: 'desktop'
      }
      mutations.TOGGLE_SIDEBAR(state)
      expect(state.sidebar.opened).toBe(false)
      expect(state.sidebar.withoutAnimation).toBe(false)
      expect(Cookies.get('sidebarStatus')).toBe('0')
    })

    it('TOGGLE_SIDEBAR opens a closed sidebar', () => {
      const state = {
        sidebar: { opened: false, withoutAnimation: true },
        device: 'desktop'
      }
      mutations.TOGGLE_SIDEBAR(state)
      expect(state.sidebar.opened).toBe(true)
      expect(state.sidebar.withoutAnimation).toBe(false)
      expect(Cookies.get('sidebarStatus')).toBe('1')
    })

    it('CLOSE_SIDEBAR closes the sidebar with animation flag', () => {
      const state = {
        sidebar: { opened: true, withoutAnimation: false },
        device: 'desktop'
      }
      mutations.CLOSE_SIDEBAR(state, true)
      expect(state.sidebar.opened).toBe(false)
      expect(state.sidebar.withoutAnimation).toBe(true)
      expect(Cookies.get('sidebarStatus')).toBe('0')
    })

    it('CLOSE_SIDEBAR closes the sidebar without animation flag', () => {
      const state = {
        sidebar: { opened: true, withoutAnimation: false },
        device: 'desktop'
      }
      mutations.CLOSE_SIDEBAR(state, false)
      expect(state.sidebar.opened).toBe(false)
      expect(state.sidebar.withoutAnimation).toBe(false)
    })

    it('TOGGLE_DEVICE sets the device', () => {
      const state = {
        sidebar: { opened: true, withoutAnimation: false },
        device: 'desktop'
      }
      mutations.TOGGLE_DEVICE(state, 'mobile')
      expect(state.device).toBe('mobile')
    })
  })

  describe('actions', () => {
    it('toggleSideBar commits TOGGLE_SIDEBAR', () => {
      const commit = jest.fn()
      actions.toggleSideBar({ commit })
      expect(commit).toHaveBeenCalledWith('TOGGLE_SIDEBAR')
    })

    it('closeSideBar commits CLOSE_SIDEBAR with animation flag', () => {
      const commit = jest.fn()
      actions.closeSideBar({ commit }, { withoutAnimation: true })
      expect(commit).toHaveBeenCalledWith('CLOSE_SIDEBAR', true)
    })

    it('closeSideBar commits CLOSE_SIDEBAR without animation flag', () => {
      const commit = jest.fn()
      actions.closeSideBar({ commit }, { withoutAnimation: false })
      expect(commit).toHaveBeenCalledWith('CLOSE_SIDEBAR', false)
    })

    it('toggleDevice commits TOGGLE_DEVICE', () => {
      const commit = jest.fn()
      actions.toggleDevice({ commit }, 'mobile')
      expect(commit).toHaveBeenCalledWith('TOGGLE_DEVICE', 'mobile')
    })
  })
})
