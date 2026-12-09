import { feedPlugin } from "@11ty/eleventy-plugin-rss";

const site = {
  name: "Roman(s) Bermans",
  author: "Roman(s) Bermans",
  url: "https://romans.bermans.cc",
};

export default function (eleventyConfig) {
  eleventyConfig.addGlobalData("site", site);

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy("src/writing/**/images/**");

  eleventyConfig.ignores.add("src/writing/**/deck.njk");
  eleventyConfig.addCollection("article", (api) =>
    api.getFilteredByGlob("src/writing/*/index.*").filter((p) => !p.data.draft),
  );
  eleventyConfig.addCollection("feed", (api) =>
    api.getFilteredByGlob("src/writing/*/index.*").filter((p) => !p.data.draft && (p.data.feed || p.data.layout))
      .map((p) =>
        p.data.feed ? Object.create(p, { content: { value: `<p>${p.data.feed}</p>` } }) : p,
      ),
  );

  eleventyConfig.addFilter("readableDate", (d) =>
    d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
  );
  eleventyConfig.addFilter("htmlDateString", (d) => d.toISOString().slice(0, 10));

  eleventyConfig.addPlugin(feedPlugin, {
    type: "atom",
    outputPath: "/feed.xml",
    collection: { name: "feed", limit: 0 },
    metadata: {
      language: "en",
      title: site.name,
      subtitle: "Writing",
      base: site.url + "/",
      author: { name: site.author },
    },
  });

  return {
    dir: { input: "src", output: "site", includes: "includes" },
    markdownTemplateEngine: false,
    templateFormats: ["md", "njk", "html"],
  };
}
