// Partial<T>:
// Required<T>
// Pick<T, K>
// Omit<T, K>
// Record<K, T>

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  age:number;
}


type UserKeys = keyof User
export type { User, UserKeys };
