// Turns plain Markdown output into the post design: numbered figures with
// captions, scrollable tables, copy buttons under code, and a contents list.
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });
const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

// Heading contents for the contents list, without links nested inside a link.
const withoutLinks = (nodes) =>
  nodes.flatMap((n) => {
    if (n.type !== 'element') return [n];
    const children = withoutLinks(n.children);
    return n.tagName === 'a' ? children : [{ ...n, children }];
  });

const onlyImage = (node) => {
  if (node.tagName !== 'p') return null;
  const kids = node.children.filter((c) => c.type !== 'text' || c.value.trim());
  return kids.length === 1 && kids[0].tagName === 'img' ? kids[0] : null;
};

export function rehypePost() {
  return (tree) => {
    let figures = 0;

    const walk = (parent) => {
      parent.children = parent.children.flatMap((node) => {
        if (node.type !== 'element') return [node];
        const img = onlyImage(node);
        if (img) {
          const caption = (img.properties.alt ?? '').trim();
          if (!caption) return [el('figure', {}, [img])];
          figures += 1;
          return [
            el('figure', {}, [
              img,
              el('figcaption', { className: ['s'] }, [
                el('b', {}, [text(`Figure ${figures}.`)]),
                text(` ${caption}`),
              ]),
            ]),
          ];
        }
        if (node.tagName === 'table') return [el('div', { className: ['scroll'] }, [node])];
        if (node.tagName === 'pre') {
          return [node, el('button', { type: 'button', className: ['copy'] }, [text('Copy code')])];
        }
        walk(node);
        return [node];
      });
    };
    walk(tree);

    const headings = tree.children.filter((n) => n.tagName === 'h2' && textOf(n).trim());
    if (headings.length > 1) {
      const toc = el(
        'ul',
        { className: ['toc'] },
        headings.map((h) =>
          el('li', {}, [el('a', { href: `#${h.properties.id}` }, withoutLinks(h.children))]),
        ),
      );
      tree.children.splice(tree.children.indexOf(headings[0]), 0, toc);
    }
  };
}
