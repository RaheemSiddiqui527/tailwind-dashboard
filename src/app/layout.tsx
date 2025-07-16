import './globals.css'
import ClientLayout from '../app/components/ClientLayout'

export const metadata = {
  title: 'Dashboard - Admin Panel',
  description: 'Modern admin dashboard built with Next.js and Tailwind CSS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-gray-50 antialiased">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
