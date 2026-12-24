import assert from "node:assert/strict";
import { test } from "node:test";
import { systemInstruction } from "../app/data/assistant";
import { education, experience, projects, siteDescription } from "../app/data/profile";

test("the assistant knows everything the page says", () => {
  const facts = [
    ...experience.flatMap(({ title, institution, duration }) => [title, institution, duration]),
    ...education.flatMap(({ study, institution, duration }) => [study, institution, duration]),
    ...Object.values(projects).flatMap(({ name, href, summary }) => [name, href, summary]),
  ];
  for (const fact of facts) assert.ok(systemInstruction.includes(fact), fact);
  assert.ok(!systemInstruction.includes("undefined"));
});

test("the text has no em dashes", () => {
  assert.doesNotMatch(JSON.stringify([experience, education, projects, siteDescription, systemInstruction]), /[—–]/);
});
