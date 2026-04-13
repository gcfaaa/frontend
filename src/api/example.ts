import { get } from '@/utils/request'

/** 示例：按实际后端路径修改 */
export function fetchHealth() {
  return get<{ status: string }>('/health')
}
