import { cryptoDecode, cryptoEncode } from '@/utils/crypto'
import { clearLocalStorage, getLocalStorage, setLocalStorage } from '@/utils/storage'
import { StorageEnum } from '@/enums/storageEnum'

type RememberPayload = {
  remember: boolean
  username: string
}

export const readRememberedUsername = (): string => {
  try {
    const raw = getLocalStorage(StorageEnum.GO_LOGIN_REMEMBER)
    if (!raw || typeof raw !== 'string') return ''
    const parsed = JSON.parse(cryptoDecode(raw)) as RememberPayload
    if (parsed?.remember && parsed.username) {
      return String(parsed.username)
    }
    return ''
  } catch {
    return ''
  }
}

export const saveRememberedUsername = (username: string) => {
  setLocalStorage(
    StorageEnum.GO_LOGIN_REMEMBER,
    cryptoEncode(
      JSON.stringify({
        remember: true,
        username
      } as RememberPayload)
    )
  )
}

export const clearRememberedUsername = () => {
  clearLocalStorage(StorageEnum.GO_LOGIN_REMEMBER)
}
