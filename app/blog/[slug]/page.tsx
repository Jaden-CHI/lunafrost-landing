import Link from "next/link";
import { getBlogPost, getBlogPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShareButtons from "@/components/blog/ShareButtons";
import Image from "next/image";
import { formatDate, estimateReadingTime } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export async function generateStaticParams() {
  try {
    const posts = await getBlogPosts();
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  try {
    const post = await getBlogPost(slug);
    const canonical = `https://moonyth.app/blog/${encodeURIComponent(post.slug)}`;
    return {
      alternates: { canonical },
      title: post.title,
      description: post.description,
      openGraph: {
        url: canonical,
        title: post.title,
        description: post.description,
        images: post.cover ? [post.cover] : [],
        type: "article",
        publishedTime: post.date,
        modifiedTime: post.updated || post.date,
      },
    };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post;
  try {
    post = await getBlogPost(slug);
  } catch {
    notFound();
  }
  if (!post) notFound();
  const posts = await getBlogPosts();
  const related = posts.find(p => p.slug === post.related) ??
    posts.find(p => p.slug !== slug && p.category === post.category);

  return (
    <>
      <div className="fixed inset-0 z-0" style={{ background: "var(--dark)" }} />
      <Header />

      <main className="relative z-10 flex-1">
        <article className="max-w-3xl mx-auto px-6 py-16">
          {/* Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm mb-4" style={{ color: "var(--text-muted)" }}>
              {post.category && (
                <span
                  className="px-3 py-1 rounded-full text-xs border"
                  style={{ borderColor: "rgba(0,122,255,0.15)", color: "var(--tertiary)" }}
                >
                  {post.category}
                </span>
              )}
              <Link href="/about" className="underline">Moonyth</Link>
              {post.recoveredAt && <span>편성일</span>}
              {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
              {post.recoveredAt && <span>보완 발행 {new Date(post.recoveredAt).toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" })}</span>}
              {post.updated && <span>수정 <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>}
              {post.automated && <span>AI 초안 기반</span>}
              <span>{estimateReadingTime(post.content)} 읽기</span>
            </div>

            <h1
              className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl font-light mb-4 leading-tight"
              style={{ color: "var(--text)" }}
            >
              {post.title}
            </h1>

            {post.description && (
              <p className="text-lg leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {post.description}
              </p>
            )}

            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-sm" style={{ color: "var(--text-muted)" }}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Cover image */}
          {post.cover && (
            <div className="relative w-full h-80 mb-10 rounded-lg overflow-hidden">
              <Image
                src={post.cover}
                alt=""
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-8">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>

          {related && <aside className="my-8 border-t pt-5 leading-7" style={{borderColor: "var(--border)"}}>
            함께 읽기 · <Link className="underline" href={`/blog/${related.slug}`}>{related.title}</Link>
          </aside>}
          <ShareButtons title={post.title} url={`/blog/${post.slug}`} />
        </article>
      </main>

      <Footer />
    </>
  );
}
