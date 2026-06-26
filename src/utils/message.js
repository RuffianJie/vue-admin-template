import { Message } from 'element-ui'

const DEFAULT_DURATION = 5 * 1000

export function showErrorMessage(message) {
  Message({
    message,
    type: 'error',
    duration: DEFAULT_DURATION
  })
}
