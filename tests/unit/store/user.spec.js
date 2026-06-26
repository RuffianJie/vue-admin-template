import user from '@/store/modules/user.js'
import { getToken, setToken, removeToken } from '@/utils/auth'

jest.mock('@/api/user', () => ({
  login: jest.fn(),
  logout: jest.fn(),
  getInfo: jest.fn()
}))

jest.mock('@/router', () => ({
  resetRouter: jest.fn()
}))

const { login, logout, getInfo } = require('@/api/user')
const { resetRouter } = require('@/router')
const { mutations, actions } = user

describe('Store:user', () => {
  afterEach(() => {
    removeToken()
    jest.clearAllMocks()
  })

  describe('mutations', () => {
    it('SET_TOKEN sets the token', () => {
      const state = { token: '', name: '', avatar: '' }
      mutations.SET_TOKEN(state, 'new-token')
      expect(state.token).toBe('new-token')
    })

    it('SET_NAME sets the name', () => {
      const state = { token: '', name: '', avatar: '' }
      mutations.SET_NAME(state, 'admin')
      expect(state.name).toBe('admin')
    })

    it('SET_AVATAR sets the avatar', () => {
      const state = { token: '', name: '', avatar: '' }
      mutations.SET_AVATAR(state, 'https://example.com/avatar.png')
      expect(state.avatar).toBe('https://example.com/avatar.png')
    })

    it('RESET_STATE resets state to defaults', () => {
      const state = { token: 'old-token', name: 'admin', avatar: 'avatar.png' }
      mutations.RESET_STATE(state)
      expect(state.name).toBe('')
      expect(state.avatar).toBe('')
    })
  })

  describe('actions', () => {
    it('login commits SET_TOKEN and sets cookie on success', async() => {
      login.mockResolvedValue({ data: { token: 'login-token' } })
      const commit = jest.fn()
      await actions.login({ commit }, { username: 'admin', password: '111111' })
      expect(login).toHaveBeenCalledWith({ username: 'admin', password: '111111' })
      expect(commit).toHaveBeenCalledWith('SET_TOKEN', 'login-token')
      expect(getToken()).toBe('login-token')
    })

    it('login rejects on API failure', async() => {
      const error = new Error('login failed')
      login.mockRejectedValue(error)
      const commit = jest.fn()
      await expect(
        actions.login({ commit }, { username: 'bad', password: 'wrong' })
      ).rejects.toThrow('login failed')
    })

    it('login trims username whitespace', async() => {
      login.mockResolvedValue({ data: { token: 'token' } })
      const commit = jest.fn()
      await actions.login({ commit }, { username: '  admin  ', password: '111111' })
      expect(login).toHaveBeenCalledWith({ username: 'admin', password: '111111' })
    })

    it('getInfo commits SET_NAME and SET_AVATAR on success', async() => {
      getInfo.mockResolvedValue({
        data: { name: 'admin', avatar: 'https://example.com/avatar.png' }
      })
      const commit = jest.fn()
      const state = { token: 'test-token' }
      const result = await actions.getInfo({ commit, state })
      expect(getInfo).toHaveBeenCalledWith('test-token')
      expect(commit).toHaveBeenCalledWith('SET_NAME', 'admin')
      expect(commit).toHaveBeenCalledWith('SET_AVATAR', 'https://example.com/avatar.png')
      expect(result).toEqual({ name: 'admin', avatar: 'https://example.com/avatar.png' })
    })

    it('getInfo rejects when data is empty', async() => {
      getInfo.mockResolvedValue({ data: null })
      const commit = jest.fn()
      const state = { token: 'test-token' }
      await expect(
        actions.getInfo({ commit, state })
      ).rejects.toBe('Verification failed, please Login again.')
    })

    it('getInfo rejects on API failure', async() => {
      const error = new Error('network error')
      getInfo.mockRejectedValue(error)
      const commit = jest.fn()
      const state = { token: 'test-token' }
      await expect(
        actions.getInfo({ commit, state })
      ).rejects.toThrow('network error')
    })

    it('logout clears token and resets state on success', async() => {
      setToken('existing-token')
      logout.mockResolvedValue()
      const commit = jest.fn()
      const state = { token: 'existing-token' }
      await actions.logout({ commit, state })
      expect(logout).toHaveBeenCalledWith('existing-token')
      expect(getToken()).toBeUndefined()
      expect(resetRouter).toHaveBeenCalled()
      expect(commit).toHaveBeenCalledWith('RESET_STATE')
    })

    it('logout rejects on API failure', async() => {
      const error = new Error('logout failed')
      logout.mockRejectedValue(error)
      const commit = jest.fn()
      const state = { token: 'test-token' }
      await expect(
        actions.logout({ commit, state })
      ).rejects.toThrow('logout failed')
    })

    it('resetToken removes token and resets state', async() => {
      setToken('old-token')
      const commit = jest.fn()
      await actions.resetToken({ commit })
      expect(getToken()).toBeUndefined()
      expect(commit).toHaveBeenCalledWith('RESET_STATE')
    })
  })
})
