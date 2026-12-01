import rss from '@astrojs/rss';
import sanitizeHtml from 'sanitize-html';

export async function GET(context) {
    const posts = Object.values(
        import.meta.glob('./posts/*.md', { eager: true })
    );

    // Do you have to sort it? I don't know if feeders do this by itself...
    posts.sort(
        (a, b) => new Date(b.frontmatter.pubDate) - new Date(a.frontmatter.pubDate)
    );

    return rss({
        title: 'Stanfoc | Blog',
        description: 'My space to yap away into the void of the internet!',
        site: context.site,
        items: await Promise.all(
            posts.map(async (post) => ({
                title: post.frontmatter.title,
                pubDate: post.frontmatter.pubDate,
                description: post.frontmatter.description,
                link: post.url,
                content: sanitizeHtml(await post.compiledContent(), {
                    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
        }),
      }))
    ),
    customData: `<language>en-us</language>`,
  });
}