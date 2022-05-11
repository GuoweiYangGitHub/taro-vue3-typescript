export interface BuryConfig {
  appKey:string,
  appVersion:string,
  appId:string,
  accountId:string,
  getLocation:boolean,
  autoOnPullDownRefresh:boolean,
  autoOnReachBottom:boolean,
  baseUrl:string,
}

export interface SentryConfig {
  dsn: string,
  addBreadcrumbMessage: string
}

export interface CepTrackConfig {
  releaseUrl: string,
  uatUrl: string,
}

// setting config配置
export interface ConfigSetting {
  systemInfo: any;
  envVersion: string;
  appid: string;
  shaKey: string;
  host: string;
  prefix: string;
  clientCode: string;
  fontFamilyUrl: string;
  buryingConfig: BuryConfig;
  sentryConfig: SentryConfig;
  cepTrackConfig: CepTrackConfig;

}

