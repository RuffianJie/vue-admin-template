import getters from '@/store/getters.js'

describe('Store:getters', () => {
  const state = {
    app: {
      sidebar: { opened: true, withoutAnimation: false },
      device: 'desktop'
    },
    user: {
      token: 'test-token',
      avatar: 'https://example.com/avatar.png',
      name: 'admin'
    }
  }

  it('sidebar returns app.sidebar', () => {
    expect(getters.sidebar(state)).toEqual({
      opened: true,
      withoutAnimation: false
    })
  })

  it('device returns app.device', () => {
    expect(getters.device(state)).toBe('desktop')
  })

  it('token returns user.token', () => {
    expect(getters.token(state)).toBe('test-token')
  })

  it('avatar returns user.avatar', () => {
    expect(getters.avatar(state)).toBe('https://example.com/avatar.png')
  })

  it('name returns user.name', () => {
    expect(getters.name(state)).toBe('admin')
  })
})
