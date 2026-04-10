import { useState, useEffect } from 'react';
import User from './User';
interface User {
  id: number;
  name: string;
}
export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  useEffect(() => {
    fetch('http://localhost:3000/api/v1/users')
    .then(response => response.json())
    .then(data => setUsers(data))
    .catch(error => console.error('Error fetching users:', error));
  }, []);
  return (
    <div>
      <h1>User List</h1>
      {users.map((user) => {
        return <User key={user.id} id={user.id} name={user.name} />
      })}
    </div>
  )
}