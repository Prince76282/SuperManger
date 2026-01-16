// import "./globals.css";
// import Navbar from "../components/Navbar";


// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className="min-h-screen flex flex-col">
//         {/* Navbar */}
//         <Navbar />

//         {/* Main Content */}
//         <main className="flex-1 pt-16">{children}</main>
//       </body>
//     </html>
//   );
// }



// import "./globals.css";
// import Navbar from "../components/Navbar";

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className="min-h-screen flex flex-col" suppressHydrationWarning>
//         {/* Navbar */}
//         <Navbar />

//         {/* Main Content */}
//         <main className="flex-1 pt-16">
//           {children}
//           <Footer />
//         </main>
//       </body>
//     </html>
//   );
// }

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
