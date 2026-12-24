import { compileMDX } from "next-mdx-remote/rsc";
import React from "react";
import remarkGfm from "remark-gfm";

import { lessonScrollRegionComponents } from "@/components/curriculum/ScrollRegion";
import { MdxCodeBlock } from "@/components/mdx/MdxCodeBlock";
import { Prose } from "@/components/ui/Prose";
import { remarkHeadingIds } from "@/lib/curriculum/remark-heading-ids";
import { cn } from "@/lib/utils";

/** The page already has its h1 (the lab's title), so the guide's headings start one level down. */
const guideComponents = {
  h1: (props: React.ComponentPropsWithoutRef<"h2">) => <h2 {...props} />,
  h2: (props: React.ComponentPropsWithoutRef<"h3">) => <h3 {...props} />,
  h3: (props: React.ComponentPropsWithoutRef<"h4">) => <h4 {...props} />,
  h4: (props: React.ComponentPropsWithoutRef<"h5">) => <h5 {...props} />,
  pre: MdxCodeBlock,
  ...lessonScrollRegionComponents,
};

/** Hints and answers: a box that is closed until the learner opens it, with the browser's own marker. */
const detailsClass =
  "[&_details]:my-4 [&_details]:rounded-lg [&_details]:border [&_details]:border-border [&_details]:bg-background [&_details]:px-4 [&_summary]:-mx-4 [&_summary]:min-h-11 [&_summary]:cursor-pointer [&_summary]:rounded-lg [&_summary]:px-4 [&_summary]:py-2 [&_summary]:font-medium [&_summary]:text-foreground [&_summary]:focus-visible:outline-none [&_summary]:focus-visible:ring-2 [&_summary]:focus-visible:ring-ring";

/**
 * A lab's README.md as a page: headings with the ids its own links use, tables
 * and code in their own scroll boxes, and answers that stay closed until they
 * are opened. Compiled on the server, when the lab page is prerendered. The
 * text goes through the lessons' MDX compiler, so a "{" or "<" in a guide's
 * prose must be in code (tests/lib/lab-guide.test.tsx compiles every guide).
 */
export async function renderLabGuide(markdown: string): Promise<React.ReactElement> {
  const { content } = await compileMDX({
    source: markdown,
    components: guideComponents,
    options: { mdxOptions: { remarkPlugins: [remarkGfm, remarkHeadingIds], rehypePlugins: [] } },
  });
  return (
    <Prose
      data-testid="lab-guide"
      className={cn("break-words prose-headings:scroll-mt-4 [&_:is(th,td)]:!px-3", detailsClass)}
    >
      {content}
    </Prose>
  );
}
