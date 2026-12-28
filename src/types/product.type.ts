export interface Product {
  id: number;
  name: string;
  price: number;
  categotry: string;
}

export type ProductState =
  | {
      status: 'idle';
      data: Product[];
      error: null;
    }
  | {
      status: 'loading';
      data: Product[];
      error: null;
    }
  | {
      status: 'success';
      data: Product[];
      error: null;
    }
  | {
      status: 'error';
      data: Product[];
      error: string;
    };

export type ProductAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: Product[] }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'RESET' };
