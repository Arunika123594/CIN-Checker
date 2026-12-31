const test = require("node:test");
const assert = require("node:assert/strict");
const { parseCIN, parseLLPIN, parseIdentifier } = require("../../frontend/parser.js");

test("parses a listed public limited CIN", () => {
  const result = parseCIN("L17110MH1973PLC019786");
  assert.equal(result.valid, true);
  assert.equal(result.kind, "CIN");
  assert.equal(result.listing, "Listed");
  assert.equal(result.state, "Maharashtra");
  assert.equal(result.year, "1973");
  assert.equal(result.type, "Public Limited Company");
});

test("parses an unlisted private limited CIN", () => {
  const result = parseCIN("U72900DL2020PTC123456");
  assert.equal(result.valid, true);
  assert.equal(result.listing, "Unlisted");
  assert.equal(result.state, "Delhi");
  assert.equal(result.type, "Private Limited Company");
});

test("identifies CIN length errors exactly", () => {
  const result = parseCIN("L17110MH1973PLC01978");
  assert.equal(result.valid, false);
  assert.match(result.errors[0], /exactly 21 characters/);
});

test("reports invalid listing status", () => {
  const result = parseCIN("X17110MH1973PLC019786");
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("Character 1")));
});

test("reports invalid state code", () => {
  const result = parseCIN("L17110XX1973PLC019786");
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("unknown state code")));
});

test("parses valid LLPIN", () => {
  const result = parseLLPIN("AAA-1234");
  assert.equal(result.valid, true);
  assert.equal(result.kind, "LLPIN");
  assert.equal(result.type, "Limited Liability Partnership");
});

test("classifies LLPIN missing hyphen as invalid", () => {
  const result = parseLLPIN("AAA1234");
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("missing the hyphen")));
});

test("classifies CIN and LLPIN automatically", () => {
  assert.equal(parseIdentifier("L17110MH1973PLC019786").kind, "CIN");
  assert.equal(parseIdentifier("AAA-1234").kind, "LLPIN");
});
