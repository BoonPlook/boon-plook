export interface TestPayload {
  userId?: string;
  action: string;
  data?: Record<string, any>;
}