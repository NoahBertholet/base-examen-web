import { desc } from 'drizzle-orm'
import Link from 'next/link'
import { connection } from 'next/server'
import ItemDate from '@/components/ItemDate'
import { db } from '@/db'
import { items } from '@/db/schema'

export default async function HomePage() {
  await connection()
  const allItems = await db.select().from(items).orderBy(desc(items.createdAt))

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Items</h1>
      {allItems.length === 0 ? (
        <p className="text-slate-500">Aucun item pour l’instant.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {allItems.map((item) => (
            <li key={item.id}>
              <article className="rounded border border-slate-200 bg-white p-4">
                <h2 className="text-lg font-semibold">
                  <Link href={`/items/${item.id}`} className="hover:underline">
                    {item.title}
                  </Link>
                </h2>
                <ItemDate date={item.createdAt} />
                <p className="mt-2 line-clamp-2">{item.description}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
