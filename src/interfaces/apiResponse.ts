export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

