import { Router } from 'vue-router';
import { PageEnum, PreviewEnum } from '@/enums/pageEnum'
import { loginCheck, resolveLoginRedirect } from '@/utils'

// 路由白名单
const routerAllowList = [
  // 登录
  PageEnum.BASE_LOGIN_NAME,
  // 预览
  PreviewEnum.CHART_PREVIEW_NAME
]

export function createRouterGuards(router: Router) {
  // 前置
  router.beforeEach(async (to, from, next) => {
    // http://localhost:3000/#/chart/preview/792622755697790976?t=123
    // 把外部动态参数放入window.route.params，后续API动态接口可以用window.route?.params?.t来拼接参数
    // @ts-ignore
    if (!window.route) window.route = {params: {}}
    // @ts-ignore
    Object.assign(window.route.params, to.query)

    const Loading = window['$loading'];
    Loading && Loading.start();
    const isErrorPage = router.getRoutes().findIndex((item) => item.name === to.name);
    if (isErrorPage === -1) {
      next({ name: PageEnum.ERROR_PAGE_NAME_404 })
      return
    }

    const toName = typeof to.name === 'string' ? to.name : ''
    const hasLogin = loginCheck()

    // 已登录访问登录页：回跳原页面或项目首页
    if (toName === PageEnum.BASE_LOGIN_NAME && hasLogin) {
      const redirect = resolveLoginRedirect(to.query.redirect)
      if (redirect) {
        next(redirect)
        return
      }
      next({ name: PageEnum.BASE_HOME_NAME })
      return
    }

    // 未登录访问业务页：去登录并带 redirect；预览页保持免登
    if (!routerAllowList.includes(toName as typeof routerAllowList[number]) && !hasLogin) {
      next({
        name: PageEnum.BASE_LOGIN_NAME,
        query: {
          redirect: to.fullPath
        }
      })
      return
    }

    next()
  })

  router.afterEach((to, _, failure) => {
    const Loading = window['$loading'];
    document.title = (to?.meta?.title as string) || document.title;
    Loading && Loading.finish();
  })

  // 错误
  router.onError((error) => {
    console.log(error, '路由错误');
  });
}
