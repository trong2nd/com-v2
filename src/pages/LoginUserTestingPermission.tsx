import React, { useState } from 'react';
import { Role } from '../utils/permission';

const LoginUserTestingPermission = () => {
  const [name, setName] = useState<string>('');
  const [role, setRole] = useState<Role>('user');

  const handleButtonClick = () => {
    console.log(role);

    if (name === '') {
      window.alert('Nhập tên đi trời');
    }

    localStorage.setItem(
      'user',
      JSON.stringify({
        name: name,
        role: role,
      })
    );
  };
  return (
    <div>
      <div>
        <span>Tên nè </span>
        <input
          required
          className="border"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <br />
        <span>Role nè</span>
        <select
          name=""
          id=""
          onChange={(e) => {
            setRole(e.target.value as Role);
          }}
          defaultValue={'user'}
          className="p-5"
        >
          <option value="">Select</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
          <option value="viewer">Viewer</option>
          <option value="editor">Editor</option>
        </select>
        <br />

        <button
          className="bg-blue-700 p-2 rounded-lg"
          onClick={handleButtonClick}
        >
          {' '}
          Login Test
        </button>
      </div>
    </div>
  );
};

export default LoginUserTestingPermission;
