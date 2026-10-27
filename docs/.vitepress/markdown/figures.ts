import type { MarkdownRenderer } from "vitepress";

/** Give standalone Markdown images real figure semantics without guessing
 * that the following prose paragraph is a caption. Authors can still use
 * explicit <figure> and <figcaption> markup when a visible caption is needed. */
export function imageFigures(md: MarkdownRenderer) {
  md.core.ruler.after("inline", "image-figures", (state) => {
    for (let index = 0; index < state.tokens.length - 2; index += 1) {
      const open = state.tokens[index];
      const inline = state.tokens[index + 1];
      const close = state.tokens[index + 2];

      if (
        open.type !== "paragraph_open" ||
        inline.type !== "inline" ||
        close.type !== "paragraph_close"
      ) {
        continue;
      }

      const content = inline.children?.filter(
        (token) => token.type !== "text" || token.content.trim().length > 0,
      );
      if (content?.length !== 1 || content[0].type !== "image") continue;

      open.type = "figure_open";
      open.tag = "figure";
      close.type = "figure_close";
      close.tag = "figure";
    }
  });
}
