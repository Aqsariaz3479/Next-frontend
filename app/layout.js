import Links from "next/link";
import React from "react";
export default function PlatformLayout({ children }) {
    return (
        <html>
            <body>

                {children}

            </body>
        </html>
    );
}