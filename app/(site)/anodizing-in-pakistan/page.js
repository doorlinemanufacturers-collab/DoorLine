import { ANOD } from '@/lib/anodizingPages';
import AnswerPageView from '@/components/AnswerPageView';

const cfg = ANOD.pakistan;

export const metadata = {
  title: { absolute: cfg.title },
  description: cfg.description,
  alternates: { canonical: cfg.path },
  openGraph: { title: cfg.title, description: cfg.description, url: cfg.path, type: 'article', images: ['/images/og-default.jpg'] },
};

export default function Page() {
  return <AnswerPageView cfg={cfg} />;
}
