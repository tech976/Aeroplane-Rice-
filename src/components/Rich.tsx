import { Fragment } from 'react';
import { runs } from '../article';

/** Text with its **bold** and [link](href) markup turned into elements. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {runs(text).map((run, i) => {
        const external = run.href?.startsWith('http');
        const node = run.href
          ? <a href={run.href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>{run.text}{external && <span className="sr"> (opens in a new tab)</span>}</a>
          : run.text;
        return run.bold ? <strong key={i}>{node}</strong> : <Fragment key={i}>{node}</Fragment>;
      })}
    </>
  );
}
