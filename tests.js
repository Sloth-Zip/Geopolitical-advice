const assert = require("assert");
const { parse, classify, topStories, underRadar, render } = require("./build.js");
const item = (title, link = "https://example.com/a") => `<item><title><![CDATA[${title}]]></title><link>${link}</link><description>&lt;p&gt;Oil &amp;amp; trade&lt;/p&gt;</description><pubDate>Wed, 30 Dec 2026 10:00:00 GMT</pubDate></item>`;

const got = parse(item("India and China hold trade talks") + item("Bad link", "javascript:alert(1)"), "A");
assert.strictEqual(got.length, 1);
assert.strictEqual(got[0].summary, "Oil & trade");

const one = classify(got[0]);
assert.ok(one.regions.includes("South and Central Asia") && one.regions.includes("East and Southeast Asia"));
assert.ok(classify({ title: "Flood in Australia", summary: "" }).regions.includes("Oceania"));
assert.ok(one.topics.includes("Trade and economy") && one.topics.includes("Energy"));
assert.ok(!classify({ title: "Tell us about bus tours", summary: "" }).regions.includes("Americas"));
assert.ok(classify({ title: "US talks", summary: "" }).regions.includes("Americas"));

const two = classify({ ...got[0], source: "B", link: "https://example.com/b" });
assert.deepStrictEqual(topStories([one, two])[0].sources, ["A", "B"]);

const page = render([classify({ ...got[0], title: "<img src=x onerror=alert(1)>" })], "- **Hi** <script>");
assert.ok(!page.includes("<img src=x") && page.includes("<b>Hi</b> &lt;script&gt;"));
const mk = (kind, title) => classify({ kind, source: kind, title, summary: "", link: "https://example.com/" + title.length + kind });
assert.deepStrictEqual(underRadar([mk("world", "Sudan peace talks begin today"), mk("quiet", "Sudan peace talks begin"), mk("quiet", "Rivers are drying in Chad")]).map((i) => i.title), ["Rivers are drying in Chad"]);
console.log("tests passed");
