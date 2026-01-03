import { Toaster } from "react-hot-toast";
import "./globals.css";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html>
            <body>
                {children}
                   <Toaster
          position="top-right"
          toastOptions={{
            duration: 2000,
            style: {
              background: "#111",
              color: "#fff",
            },
          }}
        />
            </body>
        </html>
    );
}
