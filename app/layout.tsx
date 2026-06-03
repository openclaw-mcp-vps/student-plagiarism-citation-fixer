import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CiteFix AI — Fix Citations & Detect Plagiarism',
  description: 'Scan academic papers to fix citation formatting and flag potential plagiarism with AI-powered suggestions for proper attribution.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="af165fdb-9cdf-4ece-ae18-817b2f16778b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
