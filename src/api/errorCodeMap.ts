
// TOKEN_BLANK(9006, "令牌不能为空"),
// TOKEN_EXPIRED(9007, "令牌已过期或验证不正确"),
// INVALID_REQUEST(9001, "非法请求"),

// 处理这些错误码列表，在这些状态的需要重新登录
export const reloadLoginErrorCodeList = [9006, 9007, 9001];

// 处理这类的错误码，变为自定义的
export const customErrorMessage = {
  9006: '令牌不能为空1',
  9007: '令牌已过期或验证不正确',
  9001: '非法请求'
};

