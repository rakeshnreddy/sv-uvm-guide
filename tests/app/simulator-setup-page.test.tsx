import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import SimulatorSetupPage, { metadata } from '@/app/(learning)/practice/setup/page';
import PracticeHub from '@/components/practice/PracticeHub';
import * as setup from '@/components/practice/simulator-setup';
import { findTopicBySlug } from '@/lib/curriculum-data';
import { requirePracticePage } from '@/lib/practice-links';
import { SIMULATOR_SETUP_HREF } from '@/lib/site-links';

const OUTPUTS = [setup.COUNTER_OUTPUT, setup.COUNTER_BUG_OUTPUT, setup.RAND_OUTPUT, setup.RAND_NO_SOLVER_OUTPUT, setup.UVM_OUTPUT];
const TEXTS = (Object.values(setup) as unknown[]).filter((value): value is string => typeof value === 'string');

/** The 1-based line of `code` that holds `text`. */
const lineOf = (code: string, text: string) => code.split('\n').findIndex((line) => line.includes(text)) + 1;

describe('/practice/setup', () => {
  it('shows every command, example file and captured output', () => {
    const { container } = render(<SimulatorSetupPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'Set up a simulator' })).toBeInTheDocument();
    expect(metadata.title).toBe('Set up a simulator');
    const listings = [...container.querySelectorAll('pre')].map((pre) => pre.textContent);
    for (const text of TEXTS.filter((value) => value !== setup.PLAYGROUND_VERILATOR)) expect(listings).toContain(text);
  });

  it('has no dead link: anchors are on the page, site links are real pages, the rest is official documentation', () => {
    const { container } = render(<SimulatorSetupPage />);
    const docs = new Set<string>(Object.values(setup.SETUP_DOCS));
    const seen = new Set<string>();
    for (const link of container.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href') as string;
      if (href.startsWith('#')) {
        expect(container.querySelector(`[id="${href.slice(1)}"]`), href).not.toBeNull();
      } else if (href.startsWith('/curriculum/')) {
        expect(findTopicBySlug(href.split('/').slice(2)), href).toBeDefined();
      } else if (href.startsWith('/practice/')) {
        expect(requirePracticePage(href).href).toBe(href);
      } else if (href.startsWith('/')) {
        expect(href).toMatch(/^\/practice(?:#[a-z-]+)?$/);
      } else {
        expect(docs.has(href), href).toBe(true);
        expect(link).toHaveAttribute('rel', 'noopener noreferrer');
        seen.add(href);
      }
    }
    expect(seen).toEqual(docs);
  });

  it('keeps the platform headings clear of the sticky header when a link jumps to them', () => {
    const { container } = render(<SimulatorSetupPage />);
    for (const id of ['macos', 'linux', 'windows']) expect(container.querySelector(`h3#${id}`)).toHaveClass('scroll-mt-24');
  });

  it('says what was tested and marks the platforms that were not', () => {
    const { container } = render(<SimulatorSetupPage />);
    expect(container).toHaveTextContent('Verilator 5.052 and uvm-core 2020.3.1, on macOS');
    expect(container).toHaveTextContent('Except for one run with Z3, the output on this page was captured on 24 December 2026');
    expect(container).toHaveTextContent('This run was made on 25 December 2026 with Z3 5.5.0, on Linux on x86-64.');
    expect(screen.getByRole('heading', { name: 'Linux (not tested here)' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Windows (not tested here)' })).toBeInTheDocument();
    expect(container).toHaveTextContent('Nothing was run on EDA Playground.');
    for (const version of setup.PLAYGROUND_UVM_VERSIONS) expect(container).toHaveTextContent(version);
  });

  it('names the one line that differs from the Verilator guide, and what the project compiles', () => {
    const { container } = render(<SimulatorSetupPage />);
    expect(setup.INSTALL_LINUX).not.toMatch(/\bzlibc\b|\bliblz4(?!-dev)/);
    expect(container).toHaveTextContent('One line differs: the guide also names the packages zlibc and liblz4');
    expect(container).toHaveTextContent('Short snippets in the lessons are not compiled.');
    expect(container).toHaveTextContent("Member 'cp_op' not found in covergroup");
  });

  it('keeps the captured output in step with the example files', () => {
    expect(setup.COUNTER_OUTPUT).toContain(`tb.sv:${lineOf(setup.COUNTER_TB_SV, '$finish')}:`);
    expect(setup.COUNTER_BUG_OUTPUT).toContain(`tb.sv:${lineOf(setup.COUNTER_TB_SV, '$error')}:`);
    expect(setup.COUNTER_SV).toContain("4'd1");
    expect(setup.RAND_OUTPUT).toContain(`rand_tb.sv:${lineOf(setup.RAND_TB_SV, '$finish')}:`);
    expect(setup.RAND_NO_SOLVER_OUTPUT.split('\n')[0]).toBe('VlRProcess::open: execvp(z3): No such file or directory');
    expect(setup.RAND_NO_SOLVER_OUTPUT).toContain(`rand_tb.sv:${lineOf(setup.RAND_TB_SV, '$error')}:`);
    expect(setup.UVM_OUTPUT).toContain(`hello_uvm.sv(${lineOf(setup.HELLO_UVM_SV, '`uvm_info')})`);
  });

  it('shows no path from the machine the output was captured on', () => {
    for (const text of [...TEXTS, ...OUTPUTS]) expect(text).not.toMatch(/\/Users\/|\/home\/|\/tmp\//);
  });

  it('uses the UVM release that CI compiles the course with', () => {
    const workflow = fs.readFileSync(path.resolve(__dirname, '../../.github/workflows/quality-gates.yml'), 'utf8');
    expect(workflow).toContain(`--branch ${setup.SETUP_TESTED.uvmCore} `);
    expect(workflow).toContain(`verilator/verilator:v${setup.SETUP_TESTED.verilator}`);
  });

  it('is linked from the Practice hub header and its Tools section', () => {
    render(<PracticeHub />);
    const header = screen.getByRole('heading', { level: 1 }).closest('[data-page-header]') as HTMLElement;
    expect(within(header).getByRole('link', { name: 'New here? Set up a simulator' })).toHaveAttribute('href', SIMULATOR_SETUP_HREF);
    const tools = screen.getByRole('region', { name: 'Tools' });
    expect(within(tools).getByRole('link', { name: 'Set up a simulator' })).toHaveAttribute('href', SIMULATOR_SETUP_HREF);
  });
});
