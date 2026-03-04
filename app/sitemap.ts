import { MetadataRoute } from "next"

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  return res.json()
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts()

  const postUrls = posts.slice(0, 5).map((post: any) => ({
    url: `${baseUrl}/posts/${post.id}`,
    lastModified: new Date(),
  }))

  return [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
    },
    {
        url: `${baseUrl}/about`,
        lastModified: new Date(),
    },
    {
    url: `${baseUrl}/contact`,
    lastModified: new Date(),
    },
    {
      url: `${baseUrl}/posts`,
      lastModified: new Date(),
    },
    ...postUrls,
  ]
}