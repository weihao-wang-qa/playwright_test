import type { APIRequestContext, APIResponse } from "@playwright/test";

type ApiGetOptions = NonNullable<Parameters<APIRequestContext["get"]>[1]>;
type ApiPostOptions = NonNullable<Parameters<APIRequestContext["post"]>[1]>;
type ApiPutOptions = NonNullable<Parameters<APIRequestContext["put"]>[1]>;
type ApiPatchOptions = NonNullable<Parameters<APIRequestContext["patch"]>[1]>;
type ApiDeleteOptions = NonNullable<Parameters<APIRequestContext["delete"]>[1]>;

/** Shared Playwright API-request helpers for endpoint classes. */
export class BaseApi {
  constructor(protected readonly request: APIRequestContext) {}

  get<T = unknown>(
    url: string,
    options?: ApiGetOptions,
  ): Promise<APIResponse<T>> {
    return this.request.get<T>(url, options);
  }

  post<T = unknown>(
    url: string,
    options?: ApiPostOptions,
  ): Promise<APIResponse<T>> {
    return this.request.post<T>(url, options);
  }

  put<T = unknown>(
    url: string,
    options?: ApiPutOptions,
  ): Promise<APIResponse<T>> {
    return this.request.put<T>(url, options);
  }

  patch<T = unknown>(
    url: string,
    options?: ApiPatchOptions,
  ): Promise<APIResponse<T>> {
    return this.request.patch<T>(url, options);
  }

  delete<T = unknown>(
    url: string,
    options?: ApiDeleteOptions,
  ): Promise<APIResponse<T>> {
    return this.request.delete<T>(url, options);
  }
}
