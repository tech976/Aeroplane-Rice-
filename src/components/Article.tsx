import { useEffect, useId, useState, type ReactNode } from 'react';
import { type ArticleBlock, type Question } from '../article';
import { Rich } from './Rich';
import { products } from '../products';
import { ProductCard } from './Range';

function Table({ block }: { block: Extract<ArticleBlock, { t: 'table' }> }) {
  const id = useId();
  return (
    // the region scrolls sideways where the table is wider than the column, and can be reached by keyboard
    <div className="post__table" role="region" aria-labelledby={id} tabIndex={0}>
      <table>
        <caption id={id} className={block.hideCaption ? 'sr' : undefined}>{block.caption}</caption>
        <thead>
          <tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]}>
              <th scope="row"><Rich text={row[0]} /></th>
              {/* on narrow screens each row becomes a card, and the column name is shown beside each value */}
              {row.slice(1).map((cell, i) => <td key={i} data-label={block.head[i + 1]}><Rich text={cell} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A run of article blocks: the blog's posts and the guides on the shop pages. */
export function Blocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.t) {
          case 'p':
            return <p className="post__p" key={i}><Rich text={block.text} /></p>;
          case 'h':
            return <h2 className="post__h" id={block.id} tabIndex={-1} key={i}>{block.text}</h2>;
          case 'step':
            return (
              <h3 className="post__step" key={i}>
                <span className="post__n" aria-hidden="true">{block.n}</span>
                <span><span className="sr">{block.n}. </span>{block.text}</span>
              </h3>
            );
          case 'list':
            return <ul className="page__list post__list" key={i}>{block.items.map((item) => <li key={item}><Rich text={item} /></li>)}</ul>;
          case 'ol':
            return <ol className="post__ol" role="list" key={i}>{block.items.map((item) => <li key={item}><Rich text={item} /></li>)}</ol>;
          case 'answer':
            return <p className="post__answer" key={i}><Rich text={block.text} /></p>;
          case 'note':
            return <p className="post__note" key={i}><Rich text={block.text} /></p>;
          case 'source':
            return <p className="post__source" key={i}><Rich text={block.text} /></p>;
          case 'table':
            return <Table block={block} key={i} />;
          case 'products': {
            const items = block.ids.map((id) => products.find((p) => p.id === id)).filter((p) => p !== undefined);
            return (
              <section className="post__shop" aria-label="Rice mentioned here" key={i}>
                <div className="products">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
              </section>
            );
          }
        }
      })}
    </>
  );
}

/** Questions under their heading, each one opening on its own. */
export function Questions({ heading, questions }: { heading: string; questions: Question[] }) {
  return (
    <section className="faq post__faq" aria-labelledby="faq">
      <h2 className="post__h" id="faq" tabIndex={-1}>{heading}</h2>
      <div className="faq__list">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p><Rich text={answer} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The sections of some blocks, with the one being read marked as it scrolls by. */
function Contents({ blocks, className }: { blocks: ArticleBlock[]; className: string }) {
  const sections = blocks.filter((b) => b.t === 'h');
  const key = sections.map((s) => s.id).join(' ');
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const targets = [...key.split(' '), 'faq'].map((id) => document.getElementById(id)).filter((el) => el !== null);
    // a section counts as being read once its heading passes the upper third of the screen
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let reading: string | undefined;
      for (const el of targets) if (el.getBoundingClientRect().top <= line) reading = el.id;
      setCurrent(reading);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [key]);

  return (
    <nav className={`page__toc post__toc ${className}`} aria-label="On this page">
      <h2 className="label">On this page</h2>
      <ul>
        {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} aria-current={current === s.id ? 'true' : undefined}>{s.nav}</a></li>)}
        <li><a href="#faq" aria-current={current === 'faq' ? 'true' : undefined}>Questions</a></li>
      </ul>
    </nav>
  );
}

/**
 * A long piece of writing and its questions, with its contents in a sidebar on wide screens (beside
 * `children`, such as a shop panel) and folded above it on narrow ones.
 */
export function Longform({ blocks, faqHeading, questions, label, children }: { blocks: ArticleBlock[]; faqHeading: string; questions: Question[]; label: string; children?: ReactNode }) {
  return (
    <div className="wrap page__layout post__layout">
      <div className="page__body post__body">
        <details className="post__toc-fold">
          <summary>On this page</summary>
          <Contents blocks={blocks} className="post__toc--inline" />
        </details>

        <Blocks blocks={blocks} />

        <Questions heading={faqHeading} questions={questions} />
      </div>

      <aside className="page__aside post__aside" aria-label={label}>
        <Contents blocks={blocks} className="post__toc--side" />
        {children}
      </aside>
    </div>
  );
}
