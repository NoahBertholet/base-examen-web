import { eq } from 'drizzle-orm'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { deleteItem } from '@/app/actions'
import ItemDate from '@/components/ItemDate'
import { db } from '@/db'
import { items } from '@/db/schema'

type ItemPageProps = {
  params: Promise<{ id: string }>
}

export default async function ItemPage({ params }: ItemPageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [item] = await db.select().from(items).where(eq(items.id, id))
  if (!item) notFound()

  return (
    <article>
      <h1 className="text-2xl font-bold">{item.title}</h1>
      <ItemDate date={item.createdAt} />
      <p className="mt-4 whitespace-pre-line">{item.description}</p>
      <div className="mt-6 flex gap-3">
        <Link
          href={`/items/${item.id}/edit`}
          className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          Modifier
        </Link>
        <form action={deleteItem.bind(null, item.id)}>
          <button
            type="submit"
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-500"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  )
}
