export default function BlogPage({
  params: { slug, locale },
}: {
  params: { slug: string; locale: string };
}) {
  const post = { slug, title: `Blog: ${slug.replace("-", " ")}`, locale };

  return (
    <div>
      <h1>
        Blog page {post.title} ({locale})
      </h1>
    </div>
  );
}
