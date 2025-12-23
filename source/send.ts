interface SyncDataPlatform {
  name: string;
  injectUrl?: string;
  extraConfig?:
    | {
        customInjectUrls?: string[]; // Beta 功能，用于自定义注入 URL
      }
    | unknown;
}

interface SyncData {
  platforms: SyncDataPlatform[];
  isAutoPublish: boolean;
  data: DynamicData | ArticleData | VideoData | PodcastData;
  origin?: DynamicData | ArticleData | VideoData | PodcastData; // Beta 功能，用于临时存储，发布时不需要提供该字段
}

window.postMessage({
  type: 'request',
  traceId: '',
  action: 'MULTIPOST_EXTENSION_PUBLISH',
  data: {
    platforms: [{
      name: 'DYNAMIC_BILIBILI',
      injectUrl: 'https://t.bilibili.com/',
      extraConfig: {},
    }],
    isAutoPublish: true,
    data: {
      title: 'test',
      content: 'test',
      images: [],
      videos: [],
    },
  },
});