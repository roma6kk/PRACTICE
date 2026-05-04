export default function User({ id, name }: { id: number, name: string }) {
  return (
    <div>
      <h1>User {id}: {name}</h1>
    </div>
  )
}