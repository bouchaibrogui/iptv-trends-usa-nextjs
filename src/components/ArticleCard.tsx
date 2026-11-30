import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card overflow-hidden transition hover:border-brand/60 hover:shadow-md">
      <Link href={`/blog/${article.slug}`} className="block">
        <Image src={article.image} alt={article.title} width={960} height={540} loading="lazy" className="h-44 w-full object-cover" />
      </Link>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-brand">★ {article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-slate-900">
          <Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-3 inline-block rounded-lg bg-navy-deep px-4 py-2 text-sm font-bold text-white hover:bg-navy">
          Read the guide →
        </Link>
      </div>
    </article>
  );
}
