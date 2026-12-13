const allowedEvents = new Set(["windows_first_open", "app_open"]);
const clientIdPattern = /^[1-9]\d{0,9}\.[1-9]\d{0,9}$/;

export function parseWindowsAnalyticsPayload(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return null;

  const keys = Object.keys(value);
  if (keys.length !== 2 || !keys.includes("client_id") || !keys.includes("events")) return null;
  if (typeof value.client_id !== "string" || !clientIdPattern.test(value.client_id)) return null;
  if (!Array.isArray(value.events) || value.events.length < 1 || value.events.length > 2) return null;
  if (value.events.some((event) => typeof event !== "string" || !allowedEvents.has(event))) return null;
  if (new Set(value.events).size !== value.events.length) return null;

  return {
    clientId: value.client_id,
    events: [...value.events],
  };
}
