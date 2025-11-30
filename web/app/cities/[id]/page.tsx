import { getCity } from '@/lib/grpcClient'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{
    id: string
  }>
}

export default async function CityPage({ params }: Props) {
  const { id } = await params

  try {
    const city = await getCity(id)

    return (
      <div style={{ fontFamily: 'Arial', maxWidth: '600px', margin: '50px auto' }}>
        <h1>{city.name}</h1>
        <h2>Next.js SSR</h2>
        <p>{city.description}</p>
        <br />
        <a href="/go/cities" > &larr; Back to cities</a>
      </div>
    )
  } catch (error) {
    return (
      <div style={{ fontFamily: 'Arial', maxWidth: '600px', margin: '50px auto' }}>
        <h1>City not found</h1>
        <h2>Next.js SSR</h2>
        <a href="/go/cities" > &larr; Back to cities</a>
      </div>
    )
  }
}
