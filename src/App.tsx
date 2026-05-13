import './App.css'
import UserForm from "./components/UserForm.tsx";
import { useState } from "react";
import type { User } from "./types.ts";
import UserItem from "./components/UserItem.tsx";

const App = () => {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = (user: User) => {
    setUsers(prevState => [...prevState, user]);
  };

  return (
    <>
      <main className='container'>
        <div className='row mt-3'>
          <div className='col-4'>
            <UserForm
              onSubmit={addUser}
            />
          </div>
          <div className='col-8'>
            <h4>Users</h4>
            {users.length === 0 && <p>No users yet...</p>}

            {users.map((user) => (
              <UserItem
                key={user.id}
                name={user.name}
                email={user.email}
                active={user.active}
                role={user.role}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  )
};

export default App
