import "./globals.css";
import { cookies } from 'next/headers'

export const metadata = {
  title: "a2f",
  description: "a2f",
};

export default async function RootLayout({ children }) {
  
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}