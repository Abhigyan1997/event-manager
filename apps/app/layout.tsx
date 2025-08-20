// app/layout.tsx
import type { ReactNode } from "react";
import "./global.css"; // ✅ Import global Tailwind styles

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-gray-50 text-gray-900">
                {children}
            </body>
        </html>
    );
}
