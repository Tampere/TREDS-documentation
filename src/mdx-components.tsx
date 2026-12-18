import { isValidElement } from 'react';
import type { MDXComponents } from 'mdx/types';
import { TextLink, Typography } from '@/treds';
import { Prose } from '@/docs-ui/Prose';
import { CodeBlock } from '@/docs-ui/CodeBlock';

// Shiki's addLanguageClass puts `language-<name>` on the <code> inside each <pre>.
function languageOf(code: unknown): string | undefined {
  if (!isValidElement<{ className?: string }>(code)) return undefined;
  return code.props.className?.match(/language-(\w+)/)?.[1];
}

// `id` comes from rehype-slug and feeds the "On this page" links. A heading that a link points
// to takes focus, so following the link also moves a screen reader there; the h1 takes it after
// a page change (RouteFocus).
const components: MDXComponents = {
  wrapper: ({ children }) => <Prose>{children}</Prose>,
  h1: ({ children, id }) => (
    <Typography variant="h1" id={id} tabIndex={-1}>
      {children}
    </Typography>
  ),
  h2: ({ children, id }) => (
    <Typography variant="h2" id={id} tabIndex={id ? -1 : undefined}>
      {children}
    </Typography>
  ),
  h3: ({ children, id }) => (
    <Typography variant="h3" id={id} tabIndex={id ? -1 : undefined}>
      {children}
    </Typography>
  ),
  p: ({ children }) => <Typography variant="p1">{children}</Typography>,
  a: ({ href, children }) => <TextLink href={href}>{children}</TextLink>,
  ul: ({ children }) => <ul className="list">{children}</ul>,
  pre: (props) => (
    <CodeBlock language={languageOf(props.children)}>
      <pre {...props} />
    </CodeBlock>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
