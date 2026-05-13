import type { User, UserMutation } from "../types.ts";
import { type ChangeEvent, useState } from "react";

interface Props {
  onSubmit: (user: User) => void;
}

const UserForm = ({onSubmit}: Props) => {
  const [user, setUser] = useState<UserMutation>({
    name: '',
    email: '',
    active: false,
    role: ''
  });

  const onInputChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const {name, value} = event.target;
    setUser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const onCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name, checked} = event.target;
    setUser((prevState) => ({
      ...prevState,
      [name]: checked,
    }));
  }

  const onFormSubmit = (event: SubmitEvent) => {
    event.preventDefault();

    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
    };

    onSubmit(newUser);

    setUser({
      name: '',
      email: '',
      active: false,
      role: ''
    });
  };

  return (
    <form
      onSubmit={onFormSubmit}
    >
      <h4>Add user</h4>
      <div className='form-group'>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          className="form-control"
          value={user.name}
          onChange={onInputChange}
          required
        />
      </div>
      <div className='form-group'>
        <label htmlFor="email">Email</label>
        <input
          type="text"
          name="email"
          id="email"
          className="form-control"
          value={user.email}
          onChange={onInputChange}
          required
        />
      </div>
      <div className='form-check mb-2 mt-2'>
        <label className='form-check-label' htmlFor="active">Active</label>
        <input
          type="checkbox"
          name="active"
          id="active"
          className="form-check-input"
          checked={user.active}
          onChange={onCheckboxChange}
        />
      </div>
      <div className='form-group'>
        <label htmlFor="role">Role</label>
        <select
          name="role"
          id="role"
          className="form-control"
          value={user.role}
          onChange={onInputChange}
          required
        >
          <option value="" disabled>Select a role</option>
          <option value="user">User</option>
          <option value="editor">Editor</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <button
        type='submit'
        className='btn btn-primary mt-3 w-100'>Create</button>
    </form>
  );
};

export default UserForm;