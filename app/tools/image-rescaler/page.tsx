import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ImageRescalerTool from '@/components/tools/ImageRescalerTool';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: 'https://moonyth.app/tools/image-rescaler' },
  title: 'Image Rescaler',
  description: '브라우저에서 이미지를 확대하고 원본과 비교한 뒤 WebP, JPEG, PNG로 저장하세요.',
};

export default function ImageRescalerPage() {
  return (
    <>
      <Header />
      <main>
        <ImageRescalerTool />
      </main>
      <Footer />
    </>
  );
}
