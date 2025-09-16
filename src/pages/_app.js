import "@/styles/globals.css";
import { ThemeProvider } from "@material-tailwind/react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "../i18n/i18n"; // Import i18n configuration

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <div className="">
        <Header />
        <Component {...pageProps} />
        {/*<Footer />*/}
      </div>
    </ThemeProvider>
  );
}
