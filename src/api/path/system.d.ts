export interface LoginParams {
  username: string
  password: string
  verCode: string
  verKey: string
}

export interface LoginUserInfo {
  /**
   * 昵称
   */
  nickname: string
  /**
   * 用户名
   */
  username: string
  /**
   * 用户 id
   */
  id: string
  roles?: string[]
  permissions?: string[]
}

export interface LoginResult {
  token: {
    /**
     * token 值
     */
    tokenValue: string
    /**
     * token key
     */
    tokenName: string
  }
  userinfo: LoginUserInfo
}
