// Run with: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { validateContact } from "../src/lib/contact.ts";

const services = ["Branding", "Websites"];
const ok = { name: " Asha  Rao ", email: "asha@brand.com", service: "Branding", handle: "@asha", company: "", elapsed: 6000 };

test("accepts a valid request and tidies the name", () => {
  const r = validateContact(ok, services);
  assert.equal(r.ok && r.spam, false);
  assert.equal(r.ok && r.data.name, "Asha Rao");
});
test("rejects a bad email, missing name and unknown service", () => {
  assert.equal(validateContact({ ...ok, email: "nope" }, services).ok, false);
  assert.equal(validateContact({ ...ok, name: "  " }, services).ok, false);
  assert.equal(validateContact({ ...ok, service: "Something else" }, services).ok, false);
});
test("flags bots: filled honeypot or instant submit", () => {
  assert.equal(validateContact({ ...ok, company: "Acme" }, services).spam, true);
  assert.equal(validateContact({ ...ok, elapsed: 300 }, services).spam, true);
  assert.equal(validateContact({ ...ok, elapsed: undefined }, services).spam, true);
});
test("rejects non-objects", () => {
  assert.equal(validateContact(null, services).ok, false);
  assert.equal(validateContact("hi", services).ok, false);
});
