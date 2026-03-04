import { notFound } from "next/navigation"

type Props = {
  params: Promise<{ id: string }>
}

async function getPost(id: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { next: { revalidate: 60 } } // ISR: 60 sec
  )

  if (!res.ok) return null

  return res.json()
}

export default async function PostDetail({ params }: Props) {
  const { id } = await params

  const post = await getPost(id)

  if (!post) notFound()

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  )
}