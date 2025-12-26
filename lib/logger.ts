export const logger = {
  info: (message: string, extra?: any) => {
    console.log(`[INFO] ${message}`, extra);
  },

  error: (message: string, error?: Error, extra?: any) => {
    console.error(`[ERROR] ${message}`, error, extra);
  },

  warn: (message: string, extra?: any) => {
    console.warn(`[WARN] ${message}`, extra);
  },

  order: (orderId: string, action: string, extra?: any) => {
    const message = `Order ${orderId}: ${action}`;
    console.log(`[ORDER] ${message}`, extra);
  },

  webhook: (eventType: string, eventId: string, extra?: any) => {
    const message = `Webhook ${eventType}: ${eventId}`;
    console.log(`[WEBHOOK] ${message}`, extra);
  },
};
