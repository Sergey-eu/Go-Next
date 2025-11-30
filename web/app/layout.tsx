import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'City Demo',
  description: 'gRPC city service demo',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
