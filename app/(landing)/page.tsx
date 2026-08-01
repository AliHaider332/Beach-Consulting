import Image from 'next/image';
import Hero from '@/components/Home/Hero';
import Header from '@/components/Header';
import Content from '@/components/Home/Content';
import Feedback from '@/components/Home/Feedback';
import Footer from '@/components/Footer';
export default function Home() {
  return (
    <div>
      {/* <Header /> */}
      <Hero />
      <Content />
      <Feedback />
      {/* <Footer /> */}
    </div>
  );
}
