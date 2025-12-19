'use client'

import { ClerkProvider } from '@clerk/nextjs'
import { ThemeProvider } from 'next-themes'
import { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <ClerkProvider
                appearance={{
                    variables: {
                        colorPrimary: '#3b82f6',
                    },
                    elements: {
                        formButtonPrimary: 'bg-accent hover:bg-accent/90 text-accent-foreground',
                    },
                }}
            >
                {children}
            </ClerkProvider>
        </ThemeProvider>
    )
}

