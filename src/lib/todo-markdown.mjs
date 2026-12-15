/**
 * Sätteri hast plugin: wraps "TODO..." in markdown text in the same placeholder
 * markup that <Todo> renders, so body TODOs look like field TODOs and the deploy
 * gate finds them. Wraps from "TODO" to the end of that text node.
 *
 * Also strips HTML comments, so private notes in content files
 * (<!-- TODO: someday ... -->) never reach the built site.
 */
const COMMENT = /<!--[\s\S]*?-->/g;
const PATTERN = /\bTODO\b/;
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const todoMarkdown = {
  name: 'todo-placeholders',
  comment(node, ctx) {
    ctx.removeNode(node);
  },
  raw(node, ctx) {
    if (!(node.value ?? '').includes('<!--')) return;
    const rest = node.value.replace(COMMENT, '');
    if (rest.trim()) ctx.replaceNode(node, { type: 'raw', value: rest });
    else ctx.removeNode(node);
  },
  text(node, ctx) {
    const value = node.value ?? '';
    const i = value.search(PATTERN);
    if (i === -1) return;
    const todo = value.slice(i).trimEnd();
    const after = value.slice(i + todo.length);
    ctx.replaceNode(node, {
      type: 'raw',
      value: `${escape(value.slice(0, i))}<span class="todo" data-todo>${escape(todo)}</span>${escape(after)}`,
    });
  },
};
