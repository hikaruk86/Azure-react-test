/**
 * リクエストデータの型
 */
export interface RequestOptions {
  body?: BodyInit | null | undefined;
  cache?: RequestCache;
  cookie?: string;
  credentials?: RequestCredentials | undefined;
  headers?: Record<string, string>;
  method?: string;
  next?: NextFetchRequestConfig;
  params?: string | undefined | null;
}

/**
 * リクエストボディの型
 *
 * @template T - リクエストボディの型
 */
export type RequestBody<T> = T | BodyInit | null | undefined;

/**
 * レスポンスデータの型
 *
 * @template T - 成功時のレスポンスデータの型
 */
export interface FetchApiResponse<T> {
  failure?: FailureResponse;
  success?: SuccessResponse<T>;
}

/**
 * API成功レスポンスの型
 *
 * @template T - 成功時のレスポンスデータの型
 */
export interface SuccessResponse<T> {
  data: T | undefined;
  headers?: Headers;
  status: number;
}

/**
 * API失敗レスポンスの型
 */
export interface FailureResponse {
  message: string;
  status?: number;
}
