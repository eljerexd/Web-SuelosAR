export type WindowsAnalyticsEvent = "windows_first_open" | "app_open";

export interface WindowsAnalyticsPayload {
  clientId: string;
  events: WindowsAnalyticsEvent[];
}

export function parseWindowsAnalyticsPayload(
  value: unknown,
): WindowsAnalyticsPayload | null;
