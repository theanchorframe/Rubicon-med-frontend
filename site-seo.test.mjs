import test from "node:test";
import assert from "node:assert/strict";
import { pageUrl, routeMeta, schemaFor, siteGraph, ORGANIZATION_ID, PERSON_ID } from "./site-seo.mjs";

test("public pages identify themselves on rubiconmed.us, not the homepage", () => {
  for (const route of ["/", "/about", "/services", "/blog", "/privacy-policy", "/terms-of-service"]) {
    assert.equal(pageUrl(route), `https://rubiconmed.us${route}`);
    const graph = schemaFor(route, routeMeta[route])["@graph"];
    const page = graph.find((entry) => entry["@id"] === `${pageUrl(route)}#webpage`);
    assert.equal(page?.url, pageUrl(route));
  }
});

test("services and founder reference the same organization identity", () => {
  const graph = siteGraph();
  const organization = graph.find((entry) => entry["@id"] === ORGANIZATION_ID);
  assert.equal(organization?.founder["@id"], PERSON_ID);
  assert.equal(organization?.hasOfferCatalog.itemListElement.length, 6);
  for (const offer of organization.hasOfferCatalog.itemListElement) {
    assert.equal(offer.itemOffered.provider["@id"], ORGANIZATION_ID);
    assert.equal(offer.itemOffered.url, "https://rubiconmed.us/services");
  }
});

test("article breadcrumb links to its blog and its own URL", () => {
  const schema = schemaFor("/blog/example", { title: "Example | Rubicon Medical", description: "Example" });
  const breadcrumbs = schema["@graph"].find((entry) => entry["@type"] === "BreadcrumbList");
  assert.deepEqual(breadcrumbs.itemListElement.map((entry) => entry.item), ["https://rubiconmed.us/", "https://rubiconmed.us/blog", "https://rubiconmed.us/blog/example"]);
});

test("consultation confirmation is excluded from search indexing", () => {
  assert.equal(routeMeta["/thank-you-consultation"].noindex, true);
  for (const route of ["/", "/about", "/services", "/blog"]) {
    assert.notEqual(routeMeta[route].noindex, true);
  }
});