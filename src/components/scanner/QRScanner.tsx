"use client"

import { useEffect, useRef, useState } from "react"
import { Html5Qrcode } from "html5-qrcode"

interface QRScannerProps {
    onScan: (code: string) => void
    isActive: boolean
}

export default function QRScanner({ onScan, isActive }: QRScannerProps) {
    const scannerRef = useRef<Html5Qrcode | null>(null)
    const isRunningRef = useRef(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const stopScanner = async () => {
            if (scannerRef.current && isRunningRef.current) {
                try {
                    await scannerRef.current.stop()
                    isRunningRef.current = false
                } catch {
                    // Ignore stop errors
                }
            }
        }

        if (!isActive) {
            stopScanner()
            return
        }

        const startScanner = async () => {
            try {
                // Clean up any existing scanner
                await stopScanner()

                scannerRef.current = new Html5Qrcode("qr-reader")
                await scannerRef.current.start(
                    { facingMode: "environment" },
                    {
                        fps: 10,
                        qrbox: { width: 250, height: 250 }
                    },
                    (decodedText) => {
                        onScan(decodedText)
                    },
                    () => { }
                )
                isRunningRef.current = true
                setError(null)
            } catch (err) {
                console.error("Scanner error:", err)
                isRunningRef.current = false
                setError("لا يمكن الوصول للكاميرا. تأكد من الإذونات.")
            }
        }

        // Small delay to ensure DOM is ready
        const timer = setTimeout(startScanner, 100)

        return () => {
            clearTimeout(timer)
            stopScanner()
        }
    }, [isActive, onScan])

    return (
        <div className="relative">
            <div
                id="qr-reader"
                className="w-full max-w-md mx-auto rounded-2xl overflow-hidden bg-slate-900"
                style={{ minHeight: 300 }}
            />
            {error && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 rounded-2xl">
                    <p className="text-red-400 text-center px-4">{error}</p>
                </div>
            )}
        </div>
    )
}
