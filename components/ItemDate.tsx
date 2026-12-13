type ItemDateProps = {
  date: Date
}

export default function ItemDate({ date }: ItemDateProps) {
  return (
    <p className="text-sm text-slate-500">
      Ajouté le{' '}
      <time dateTime={date.toISOString()}>
        {date.toLocaleDateString('fr-BE')}
      </time>
    </p>
  )
}
