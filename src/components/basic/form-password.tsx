import React, { useState, type ChangeEvent } from 'react';
const FormPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginObject, setLoginObject] = useState({
    username: '',
    password: '',
  });

  const handleChangeInformationForm = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setLoginObject((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangeShowPassword = () => {
    setShowPassword((prev) => !showPassword);
  };
  return (
    <>
      <input
        id="nameInputUsername"
        name="username"
        type="text"
        value={loginObject.username} // Controlled value
        onChange={handleChangeInformationForm} // Update state on change
        placeholder="Type here..."
      />

      <input
        id="nameInput"
        name="password"
        type={!showPassword ? 'password' : 'text'}
        value={loginObject.password} // Controlled value
        onChange={handleChangeInformationForm} // Update state on change
        placeholder="Type here..."
      />
      <button type="button" onClick={handleChangeShowPassword}>
        {/* <FaEye></FaEye> */}
      </button>
    </>
  );
};
export default FormPassword;
