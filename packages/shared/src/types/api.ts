export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type ApiMessageResponse = {
  message: string;
};