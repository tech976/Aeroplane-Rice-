import { useEffect } from 'react';
import { BLOG, findPost, longDate, postPath, posts, readingMinutes, type Post } from '../blog';
import { setSeo } from '../seo';
import { Longform } from './Article';
import { Crumbs } from './Crumbs';
import { NotFound } from './CompanyPage';
import { Band, Img } from './ui';

function Byline({ post }: { post: Post }) {
  return (
    <p className="post__byline">
      <span>By Aeroplane Rice</span>
      <time dateTime={post.published}>{longDate(post.published)}</time>
      <span>{readingMinutes(post)} min read</span>
    </p>
  );
}

export function BlogPost({ slug }: { slug: string }) {
  const post = findPost(slug);
  const path = post ? postPath(post) : `${BLOG.path}/${slug}`;

  useEffect(() => {
    if (post) setSeo({ title: post.seoTitle, description: post.seoDescription, path });
  }, [post, path]);

  if (!post) return <NotFound path={path} />;

  return (
    <main id="main" className="page post light">
      <article>
        <header className="wrap post__head">
          <Crumbs path={path} className="page__crumb" />
          <h1 className="post__title">{post.title}</h1>
          <p className="lede">{post.lede}</p>
          <Byline post={post} />
        </header>

        <figure className="wrap post__hero">
          <Img name={post.image.name} alt={post.image.alt} sizes="(min-width: 1100px) 62rem, 100vw" eager className="post__hero-img" />
        </figure>

        <Longform blocks={post.blocks} faqHeading="Frequently asked questions about buying basmati rice online" questions={post.faq} label="About this post">
          <div className="page__promo dark">
            <div className="pattern" aria-hidden="true" />
            <p className="label">Aeroplane basmati</p>
            <p>Aged eight months, delivered free across India.</p>
            <a className="btn btn--yellow btn--small" href="/shop/basmati">Shop basmati</a>
          </div>
        </Longform>
      </article>

      <Band art="harvest" />
    </main>
  );
}

export function BlogIndex() {
  useEffect(() => { setSeo({ title: BLOG.seoTitle, description: BLOG.seoDescription, path: BLOG.path }); }, []);

  return (
    <main id="main" className="page blog light">
      <div className="wrap page__head">
        <Crumbs path={BLOG.path} className="page__crumb" />
        <h1 className="display">{BLOG.title}</h1>
        <p className="lede">{BLOG.lede}</p>
      </div>

      <div className="wrap blog__list">
        {posts.map((post) => (
          <article className="blog__card" key={post.slug}>
            <div className="blog__shot">
              <Img name={post.image.name} alt="" sizes="(min-width: 900px) 48rem, 100vw" eager />
            </div>
            <div className="blog__copy">
              <Byline post={post} />
              <h2><a href={postPath(post)}>{post.title}</a></h2>
              <p>{post.seoDescription}</p>
              <span className="btn btn--small" aria-hidden="true">Read the guide</span>
            </div>
          </article>
        ))}
      </div>

      <Band art="harvest" />
    </main>
  );
}
