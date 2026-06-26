import { getToken, setToken, removeToken } from '@/utils/auth.js'
import Cookies from 'js-cookie'

const TOKEN_KEY = 'vue_admin_template_token'

describe('Utils:auth', () => {
  afterEach(() => {
    Cookies.remove(TOKEN_KEY)
  })

  it('setToken stores token in cookie', () => {
    setToken('test-token-123')
    expect(Cookies.get(TOKEN_KEY)).toBe('test-token-123')
  })

  it('getToken retrieves stored token', () => {
    Cookies.set(TOKEN_KEY, 'my-token')
    expect(getToken()).toBe('my-token')
  })

  it('getToken returns undefined when no token set', () => {
    expect(getToken()).toBeUndefined()
  })

  it('removeToken removes the token cookie', () => {
    Cookies.set(TOKEN_KEY, 'to-be-removed')
    expect(Cookies.get(TOKEN_KEY)).toBe('to-be-removed')
    removeToken()
    expect(Cookies.get(TOKEN_KEY)).toBeUndefined()
  })

  it('setToken overwrites existing token', () => {
    setToken('first-token')
    expect(getToken()).toBe('first-token')
    setToken('second-token')
    expect(getToken()).toBe('second-token')
  })
})
