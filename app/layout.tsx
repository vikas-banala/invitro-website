import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased text-invitro-charcoal bg-invitro-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
