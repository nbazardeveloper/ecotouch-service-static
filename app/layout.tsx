"use client";

import { Plus_Jakarta_Sans, Bebas_Neue } from "next/font/google";
import { Providers } from "./providers";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import "node_modules/react-modal-video/css/modal-video.css";
import "../styles/index.css";
import Script from 'next/script';

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-jakarta',
});

const bebasNeue = Bebas_Neue({ 
  weight: ['400'],
  subsets: ["latin"],
  variable: '--font-bebas',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
      <script
    src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
    async
    defer
  />
      </head>
      <body className={`bg-[#FCFCFC] ${jakarta.variable} ${bebasNeue.variable} font-sans`}>
        <Providers>
          <Header />
          {children}
          <Footer />
          <ScrollToTop />
        </Providers>
      </body>
    </html>
  );
}



// "use client";

// import { Plus_Jakarta_Sans, Bebas_Neue } from "next/font/google"; // Импортируем нужные шрифты
// import { Providers } from "./providers";
// import Footer from "@/components/Footer";
// import Header from "@/components/Header";
// import ScrollToTop from "@/components/ScrollToTop";
// import "node_modules/react-modal-video/css/modal-video.css";
// import "../styles/index.css";

// // Настраиваем Plus_Jakarta_Sans (основной текст)
// const jakarta = Plus_Jakarta_Sans({ 
//   subsets: ["latin"],
//   variable: '--font-jakarta',
// });

// // Настраиваем Bebas Neue (заголовки)
// const bebasNeue = Bebas_Neue({ 
//   weight: ['400'],
//   subsets: ["latin"],
//   variable: '--font-bebas',
// });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head />
//      <body className={`bg-[#FCFCFC] ${jakarta.variable} ${bebasNeue.variable} font-sans`}>
//         <Providers>
//           <Header />
//           {children}
//           <Footer />
//           <ScrollToTop />
//         </Providers>
//       </body>
//     </html>
//   );
// }


// "use client";

// import { Inter } from "next/font/google"; // 1. Импортируем шрифт
// import { Providers } from "./providers";
// import Footer from "@/components/Footer";
// import Header from "@/components/Header";
// import ScrollToTop from "@/components/ScrollToTop";
// import "node_modules/react-modal-video/css/modal-video.css";
// import "../styles/index.css";

// // 2. Инициализируем шрифт ВНЕ компонента
// const inter = Inter({ subsets: ["latin"] });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head />
//       {/* 3. Теперь inter.className будет работать корректно */}
//       <body className={`bg-[#FCFCFC] ${inter.className}`}>
//         <Providers>
//           <Header />
//           {children}
//           <Footer />
//           <ScrollToTop />
//         </Providers>
//       </body>
//     </html>
//   );
// }

// "use client";

// import Footer from "@/components/Footer";
// import Header from "@/components/Header";
// import ScrollToTop from "@/components/ScrollToTop";
// import { Inter } from "next/font/google";
// import "node_modules/react-modal-video/css/modal-video.css";
// import "../styles/index.css";

// const inter = Inter({ subsets: ["latin"] });

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html suppressHydrationWarning lang="en">
//       {/*
//         <head /> will contain the components returned by the nearest parent
//         head.js. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
//       */}
//       <head />

//       <body className={`bg-[#FCFCFC] ${inter.className}`}>
//         <Providers>
//           <Header />
//           {children}
//           <Footer />
//           <ScrollToTop />
//         </Providers>
//       </body>
//     </html>
//   );
// }

// import { Providers } from "./providers";
