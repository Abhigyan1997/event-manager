// apps/web/app/layout.tsx
import type { ReactNode } from "react";
import "./[locale]/styles.css"; // import your global css

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body className="bg-gray-50 text-gray-900">
                {children}
            </body>
        </html>
    );
}
