import { readFileSync } from "node:fs";
import { join } from "node:path";

const CONTENT_DIR = join(process.cwd(), "content");

/**
 * Renders a parish page's verbatim prototype markup + its page-scoped <style>.
 * The HTML lives untouched in content/<slug>.html (only .html links were
 * rewritten to clean routes); the CSS in content/<slug>.css.
 */
export function PageContent({ slug }: { slug: string }) {
  const html = readFileSync(join(CONTENT_DIR, `${slug}.html`), "utf8");
  const css = readFileSync(join(CONTENT_DIR, `${slug}.css`), "utf8");
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
