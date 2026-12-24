import fs from "node:fs";
import path from "node:path";

import { cleanup, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { renderLabGuide } from "@/app/(learning)/practice/lab/[labId]/LabGuide";
import { getAllLabs } from "@/lib/lab-registry";

const guides = getAllLabs()
  .filter((lab) => lab.status === "available")
  .flatMap((lab) =>
    lab.assets
      .filter((asset) => asset.role === "guide")
      .map((asset) => ({
        id: lab.id,
        markdown: fs.readFileSync(path.join(process.cwd(), lab.assetLocation, asset.path), "utf8"),
      })),
  );

/** The guide without its fenced code, where "#", "|" and tags are not markup. */
const withoutFences = (markdown: string) => markdown.replace(/^ *(```+|~~~+)[\s\S]*?^ *\1 *$/gm, "");
const count = (text: string, pattern: RegExp) => (text.match(pattern) ?? []).length;

afterEach(cleanup);

describe("lab guide page", () => {
  it("covers every available lab", () => {
    expect(guides.length).toBe(getAllLabs().filter((lab) => lab.status === "available").length);
  });

  it.each(guides)("renders the $id guide: headings, tables, code and closed answers", async ({ markdown }) => {
    const { container } = render(await renderLabGuide(markdown));
    const prose = withoutFences(markdown);

    expect(container.querySelectorAll("h1")).toHaveLength(0);
    expect(container.querySelectorAll("h2,h3,h4,h5,h6")).toHaveLength(count(prose, /^#{1,5} /gm));
    expect(container.querySelectorAll("details")).toHaveLength(count(prose, /<details/g));
    expect(container.querySelectorAll("details[open]")).toHaveLength(0);
    for (const details of container.querySelectorAll("details")) {
      expect(details.firstElementChild?.tagName).toBe("SUMMARY");
      expect(details.querySelector("summary")?.textContent?.trim()).not.toBe("");
    }
    expect(container.querySelectorAll("table")).toHaveLength(count(prose, /^ *\|?[ :|-]*-{3,}[ :|-]*\|[ :|-]*$/gm));
    // Each link inside the guide has its target there.
    for (const link of container.querySelectorAll('a[href^="#"]')) {
      expect(container.querySelector(`[id="${link.getAttribute("href")?.slice(1)}"]`), link.outerHTML).not.toBeNull();
    }
  });

  it("starts one level below the page's title and gives headings ids", async () => {
    const { container } = render(await renderLabGuide("# Lab: X\n\n## Running the lab\n\nText.\n"));
    expect(within(container).getByRole("heading", { level: 2, name: "Lab: X" })).toBeInTheDocument();
    expect(within(container).getByRole("heading", { level: 3 })).toHaveAttribute("id", "running-the-lab");
  });
});
