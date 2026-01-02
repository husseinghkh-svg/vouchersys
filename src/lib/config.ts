// App Configuration
// Change these values based on your country/locale

export const APP_CONFIG = {
    // Currency settings
    currency: {
        code: "JOD",        // ISO 4217 currency code (SAR, JOD, AED, USD, EUR, etc.)
        symbol: "د.أ",      // Currency symbol to display
        name: "دينار أردني", // Full currency name
    },

    // App settings
    appName: "فواتشر بلس",
    appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
}

// Helper function to format currency
export function formatCurrency(value: number, type: string): string {
    if (type === "PERCENTAGE") {
        return `${value}%`
    }
    return `${value} ${APP_CONFIG.currency.symbol}`
}
