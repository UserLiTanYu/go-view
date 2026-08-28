import { useSystemStore } from '@/store/modules/systemStore/systemStore'
import { SystemStoreEnum, SystemStoreUserInfoEnum } from '@/store/modules/systemStore/systemStore.d'
import { ResultEnum } from '@/enums/httpEnum'
import { getInfoApi, ossUrlApi } from '@/api/path'
import { loginCheck } from '@/utils'


// * 初始化
export const useSystemInit = async () => {
  const systemStore = useSystemStore()

  // 获取 OSS 信息的 url 地址，用来拼接展示图片的地址
  const getOssUrl = async () => {
    const res = await ossUrlApi({})
    if (res && res.code === ResultEnum.SUCCESS) {
      systemStore.setItem(SystemStoreEnum.FETCH_INFO, {
        OSSUrl: res.data?.bucketURL
      })
    }
  }

  const refreshUserInfo = async () => {
    if (!loginCheck()) return
    const res = await getInfoApi()
    if (res && res.code === ResultEnum.SUCCESS && res.data) {
      const current = systemStore.getUserInfo
      systemStore.setItem(SystemStoreEnum.USER_INFO, {
        ...current,
        [SystemStoreUserInfoEnum.USER_ID]: res.data.id || current.userId,
        [SystemStoreUserInfoEnum.USER_NAME]: res.data.username || current.userName,
        [SystemStoreUserInfoEnum.NICK_NAME]: res.data.nickname || current.nickName
      })
    }
  }

  // 执行
  getOssUrl()
  refreshUserInfo()
}