import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import yaml from 'js-yaml';
import fs from 'node:fs';

const site = yaml.load(fs.readFileSync('src/data/site.yaml', 'utf8'));

export async function GET(context) {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  return rss({
    title: site.name,
    description: site.heroBio,
    site: context.site,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary,
      link: `/writing/${p.id}/`
    }))
  });
}
