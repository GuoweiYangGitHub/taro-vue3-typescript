import * as sentry from './sentry-mina.js'
import config from '~/setting'
const { sentryConfig } = config

const initSentry = () => {
  if (__wxConfig.envVersion !== 'release') return
  // config Sentry
  sentry.init({
    dsn: sentryConfig.dsn
  })

  // Add a breadcrumb for future events
  sentry.addBreadcrumb({
    message: sentryConfig.addBreadcrumbMessage || 'My Breadcrumb'
  })

  // Capture exceptions, messages or manual events
  // sentry.captureMessage('Hello, world!');
  // sentry.captureException(new Error('Good bye'));
  // sentry.captureEvent({
  //   message: 'Manual',
  //   stacktrace: [
  //   ],
  // });

  new sentry.Integrations.Breadcrumbs({
    console: true,
    realtimeLog: ['info', 'warn', 'error'], // https://developers.weixin.qq.com/miniprogram/dev/framework/realtimelog/
    request: true,
    navigation: true,
    api: true,
    lifecycle: true,
    unhandleError: true
  })

  new sentry.Integrations.TryCatch()
  new sentry.Integrations.LogManager({
    level: 0
  })
  new sentry.Integrations.GlobalHandlers()
  sentry.init({
    transportOptions: {
      retry: 2
    }
  })
}

/** *
 * 在sentry打tag标签
 * @param data  用户数据
 * setUser中的id在sentery为user
 */

const setSentryTag = (data) => {
  if (__wxConfig.envVersion !== 'develop') {return}
  // Set user information, as well as tags and further extras
  sentry.configureScope((scope) => {
    scope.setUser({
      id: data.memberId
    })
    scope.setTag('openId', data.openId)
    // scope.setExtra('battery', 0.7);
    // scope.clear();
  })
}
export default {
  initSentry,
  setSentryTag
}
