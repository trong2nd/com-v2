import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { useAppDispatch } from '../../app/hooks';
import { addUsers, editUsers } from '../../features/users/usersSlice';
import { getErrorMessage } from '../../utils/errors';
import type { User, UserFormValues } from '../../types';

interface FormUserProps {
  editingUser: User | null;
  onCancelEdit: () => void;
  onSuccess: () => void;
}

const emptyForm: UserFormValues = {
  name: '',
  username: '',
  email: '',
  phone: '',
  website: '',
};
const FormUser = ({ editingUser, onCancelEdit, onSuccess }: FormUserProps) => {
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name || '',
        username: editingUser.username || '',
        email: editingUser.email || '',
        phone: editingUser.phone || '',
        website: editingUser.website || '',
      });
    } else setFormData(emptyForm);
    setError('');
  }, [editingUser]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      if (editingUser) {
        await dispatch(
          editUsers({ id: editingUser.id, userData: formData })
        ).unwrap();
      } else {
        await dispatch(addUsers(formData)).unwrap();
      }

      onSuccess();
    } catch (error: unknown) {
      setError(getErrorMessage(error, 'Unable to save user'));
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-4 rounded-xl border bg-white p-6 shadow-md"
    >
      <div>
        <label className="mb-1 block font-medium">Name *</label>
        <input
          className={inputClass}
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">Username *</label>
        <input
          className={inputClass}
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Enter username"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">Email *</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="example@gmail.com"
          className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">Phone</label>
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter phone"
          className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />
      </div>

      <div>
        <label className="mb-1 block font-medium">Website</label>
        <input
          name="website"
          value={formData.website}
          onChange={handleChange}
          placeholder="example.com"
          className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancelEdit}
          className="rounded-lg border px-4 py-2 hover:bg-gray-100"
          disabled={saving}
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? 'Saving...' : editingUser ? 'Update User' : 'Add User'}
        </button>
      </div>
    </form>
  );
};

export default FormUser;
