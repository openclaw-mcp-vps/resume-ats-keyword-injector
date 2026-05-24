import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ATS Keyword Injector — Beat the Bots, Land the Interview',
  description: 'Auto-inject missing ATS keywords into your resume. AI-powered analysis that recommends exact placement locations so you pass filters without keyword stuffing.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="777f18bf-e6c1-4686-9cd0-47bb1deaf5cf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
