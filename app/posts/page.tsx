import Link from "next/link"

type Post = {
  id: number
  title: string
  body: string
}

async function getPosts(): Promise<Post[]> {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store",
  })

  if (!res.ok) {
    throw new Error("Failed to fetch")
  }

  return res.json()
}

export default async function PostsPage() {
  const posts = await getPosts()

  return (
    <div>
      <h1>Posts</h1>

      {posts.slice(0, 5).map(post => (
        <div key={post.id} style={{ marginBottom: "20px" }}>
          
          <Link href={`/posts/${post.id}`}>
            <h2 style={{ cursor: "pointer", color: "blue" }}>
              {post.title}
            </h2>
          </Link>

          <p>{post.body.substring(0, 100)}...</p>
        </div>
      ))}

    </div>
  )
}