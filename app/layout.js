import "./globals.css";

export const metadata = {
  title: "a2flab",
  description: "a2flab",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
