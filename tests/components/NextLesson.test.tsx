import React from "react";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import { NextLesson } from "@/components/mdx/NextLesson";
import { getMdxComponents, mdxComponents } from "@/generated/mdx-component-registry";
import { curriculumData, findPrevNextTopics } from "@/lib/curriculum-data";
import { getLessonContext } from "@/lib/curriculum/lesson-context";
import { resolveRoutes } from "@/lib/learning-paths";
import { writeSelectedRoute } from "@/lib/learning-route-state";

type MockNextLinkProps = React.PropsWithChildren<Omit<React.ComponentProps<"a">, "href"> & { href: string }>;

vi.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children, ...rest }: MockNextLinkProps) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const allLessons = curriculumData.flatMap((tier) =>
  tier.sections.flatMap((section) => section.topics.map((topic) => [tier.slug, section.slug, topic.slug] as const)),
);

describe("<NextLesson />", () => {
  it("is hidden on screen (the page's Next block repeats it) and kept in print", () => {
    render(<NextLesson lesson="T2_Intermediate/I-UVM-1B_The_UVM_Factory/index" />);
    const line = screen.getByTestId("next-lesson");
    expect(line).toHaveClass("hidden", "print:block");
    expect(line).not.toHaveClass("block");
    cleanup();
  });

  it("is registered for lessons", () => {
    expect(mdxComponents).toHaveProperty("NextLesson");
  });

  it("links the generated next lesson (core path) from every lesson, or ends the path", () => {
    for (const slug of allLessons) {
      render(<NextLesson lesson={slug} />);
      const line = screen.getByTestId("next-lesson");
      expect(line).toHaveTextContent(/^Next:/);
      const { next } = findPrevNextTopics([...slug]);
      if (next) {
        expect(within(line).getByRole("link"), slug.join("/")).toHaveAttribute("href", `/curriculum/${next.slug}`);
      } else {
        expect(line, slug.join("/")).toHaveTextContent(/this is the last lesson/);
        expect(within(line).getByRole("link", { name: "curriculum overview" })).toHaveAttribute("href", "/curriculum");
      }
      cleanup();
    }
  });

  it("describes the step: inside the module, to the next module, into the next tier", () => {
    render(<NextLesson lesson="/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-arbitration" />);
    expect(screen.getByTestId("next-lesson")).toHaveTextContent(/\(lesson 4 of 9 in this module\)\.$/);
    expect(within(screen.getByTestId("next-lesson")).getByRole("link")).toHaveAttribute(
      "href",
      "/curriculum/T2_Intermediate/I-UVM-3B_Advanced_Sequencing_and_Layering/sequence-libraries",
    );
    cleanup();

    render(<NextLesson lesson="T1_Foundational/F2C_Procedural_Code_and_Flow_Control/flow-control" />);
    expect(screen.getByTestId("next-lesson")).toHaveTextContent(/^Next: F2D: .*\(next module\)\.$/);
    cleanup();

    render(<NextLesson lesson="T2_Intermediate/I-UVM-6_UVM_Recording_Classes/index" />);
    expect(screen.getByTestId("next-lesson")).toHaveTextContent("(starts Tier 3: Advanced)");
    cleanup();

    render(<NextLesson lesson="T2_Intermediate/I-SV-8_Power_Intent_and_UPF/index" />);
    expect(screen.getByTestId("next-lesson")).toHaveTextContent("(starts Tier 3: Advanced)");
  });

  it("renders with no props in a lesson: the page supplies the current lesson", () => {
    const { NextLesson: Bound } = getMdxComponents([], {
      lessonSlug: ["T4_Expert", "E-PSS-1_Portable_Stimulus_Standard", "index"],
    }) as typeof mdxComponents;
    render(<Bound />);
    expect(within(screen.getByTestId("next-lesson")).getByRole("link")).toHaveAttribute(
      "href",
      "/curriculum/T4_Expert/E-PWR-1_Power_Aware_Verification/index",
    );
  });

  it("renders nothing without a lesson", () => {
    const { container } = render(<NextLesson />);
    expect(container).toBeEmptyDOMElement();
  });
});

const ISV2A_LESSON = "T2_Intermediate/I-SV-2A_Constrained_Randomization_Fundamentals/constraint-blocks";
const ISV2B_LESSON = "T2_Intermediate/I-SV-2B_Advanced_Constrained_Randomization/solver-debug";
const ISV3A_HREF = "/curriculum/T2_Intermediate/I-SV-3A_Functional_Coverage_Fundamentals/index";

describe("<NextLesson /> on the learner's route", () => {
  afterEach(() => {
    act(() => writeSelectedRoute(null));
    cleanup();
  });

  const coreNextHref = getLessonContext(ISV2A_LESSON.split("/"))!.next!.href;

  it("names the core path's next lesson in the server render, whatever route this browser follows", () => {
    act(() => writeSelectedRoute("junior"));
    const html = renderToString(<NextLesson lesson={ISV2A_LESSON} />);
    expect(html).toContain(`href="${coreNextHref}"`);
    expect(html).not.toContain(ISV3A_HREF);
    expect(html).not.toContain("data-route");
  });

  it("switches to the route's next lesson after hydration, without a hydration mismatch", async () => {
    act(() => writeSelectedRoute("junior"));
    const element = <NextLesson lesson={ISV2A_LESSON} />;
    const container = document.createElement("div");
    container.innerHTML = renderToString(element);
    document.body.appendChild(container);
    const errors = vi.spyOn(console, "error").mockImplementation(() => undefined);
    const root = await act(async () => hydrateRoot(container, element));
    try {
      expect(errors).not.toHaveBeenCalled();
      const line = within(container).getByTestId("next-lesson");
      expect(line).toHaveAttribute("data-route", "junior");
      expect(line).toHaveClass("hidden", "print:block");
      expect(line).toHaveTextContent(/^Next on your Junior route: I-SV-3A: Functional Coverage Fundamentals \(Step \d+ of \d+: .+\)\./);
      expect(within(line).getAllByRole("link")[0]).toHaveAttribute("href", ISV3A_HREF);
      // The core path's next lesson is still named, as the screen's Next block shows both.
      expect(line).toHaveTextContent("The core path goes on to");
      expect(within(line).getAllByRole("link")[1]).toHaveAttribute("href", coreNextHref);
    } finally {
      errors.mockRestore();
      act(() => root.unmount());
      container.remove();
    }
  });

  it("follows the route when it is chosen or cleared on the page", () => {
    render(<NextLesson lesson={ISV2A_LESSON} />);
    const line = screen.getByTestId("next-lesson");
    expect(line).toHaveTextContent(/^Next:/);
    expect(within(line).getByRole("link")).toHaveAttribute("href", coreNextHref);
    act(() => writeSelectedRoute("junior"));
    expect(line).toHaveTextContent(/^Next on your Junior route:/);
    act(() => writeSelectedRoute(null));
    expect(line).toHaveTextContent(/^Next:/);
    expect(within(line).getByRole("link")).toHaveAttribute("href", coreNextHref);
  });

  it("keeps the core path when the lesson is not on the chosen route", () => {
    act(() => writeSelectedRoute("junior"));
    render(<NextLesson lesson={ISV2B_LESSON} />);
    const line = screen.getByTestId("next-lesson");
    expect(line).not.toHaveAttribute("data-route");
    expect(line).toHaveTextContent(/^Next:/);
    const { next } = findPrevNextTopics(ISV2B_LESSON.split("/"));
    expect(within(line).getByRole("link")).toHaveAttribute("href", `/curriculum/${next!.slug}`);
  });

  it("says when the lesson is the last on the chosen route and links to the route", () => {
    for (const route of resolveRoutes(curriculumData)) {
      act(() => writeSelectedRoute(route.id));
      const last = route.sequence.at(-1)!;
      render(<NextLesson lesson={last.href} />);
      const line = screen.getByTestId("next-lesson");
      expect(line, route.id).toHaveTextContent(`Next: this is the last lesson on your ${route.name} route.`);
      expect(within(line).getByRole("link", { name: "curriculum overview" })).toHaveAttribute("href", `/curriculum#route-${route.id}`);
      cleanup();
    }
  });
});
