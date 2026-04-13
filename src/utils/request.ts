import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'

const baseURL = import.meta.env.VITE_API_BASE_URL

const instance: AxiosInstance = axios.create({
  baseURL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    return config
  },
  (error: unknown) => Promise.reject(error),
)

instance.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: unknown) => {
    const err = error as {
      response?: { data?: { message?: string } }
      message?: string
    }
    const raw = err.response?.data?.message ?? err.message ?? '请求失败'
    const text = typeof raw === 'string' ? raw : '请求失败'
    ElMessage.error(text)
    return Promise.reject(error)
  },
)

export type RequestConfig = AxiosRequestConfig

export function get<T = unknown>(url: string, config?: RequestConfig): Promise<T> {
  return instance.get(url, config) as Promise<T>
}

export function post<T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig,
): Promise<T> {
  return instance.post(url, data, config) as Promise<T>
}

export function put<T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig,
): Promise<T> {
  return instance.put(url, data, config) as Promise<T>
}

export function del<T = unknown>(url: string, config?: RequestConfig): Promise<T> {
  return instance.delete(url, config) as Promise<T>
}

/** 需要拿到完整 `AxiosResponse`（如文件下载）时使用 */
export const http = instance
