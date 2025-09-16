import Clients from "./components/Clients";
import FAQs from "./components/FAQs";
import Form from "./components/Form";
import HeroSection from "./components/HeroSection";
import Inducement from "./components/Inducement";
import Navigation from "../components/Navigation";
import News from "./components/News";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();
  
  return (
    <>
      <div className='w-[85%] mx-auto'>
        {/* i18n example - this will display translated text based on the selected language */}
        {/*<div className="my-8 p-6 bg-gray-100 rounded-lg text-center">*/}
        {/*  <h2 className="text-2xl font-bold mb-4">{t('welcome')}</h2>*/}
        {/*  <p className="mb-2">{t('language_selection')}</p>*/}
        {/*  <p className="text-sm text-gray-600">{t('current_language')}: {t('language_name')}</p>*/}
        {/*</div>*/}
        
        <HeroSection t={t} />
        {/*<Navigation />*/}
        <Inducement t={t} />
        <Services t={t} />
        <News t={t} />
        <Testimonials t={t} />
        <Clients t={t} />
        <FAQs t={t} />
        {/*<Form />*/}
      </div>
    </>
  );
}
