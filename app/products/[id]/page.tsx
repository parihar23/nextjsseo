import { notFound } from "next/navigation"

type Props = {
  params: Promise<{
    id: string
  }>
}

const products = [
  { id: "1", name: "Laptop" },
  { id: "2", name: "Mobile" },
  { id: "3", name: "Tablet" },
]

export default async function ProductPage({ params }: Props) {

  const { id } = await params

  const product = products.find(p => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <div>
      <h1>{product.name}</h1>
    </div>
  )
}