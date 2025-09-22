import { ClerkProvider } from '@clerk/nextjs'

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html>
        <head>
          <title>AI 同声传译</title>
        </head>
        <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}