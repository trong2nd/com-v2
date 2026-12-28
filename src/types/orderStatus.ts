// Union Type
type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

type OrderWithDate = {
  order: OrderStatus;
  date: Date;
};


const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  CANCELLED:'cancelled' ,
} as const;

type Order_Status =(typeof ORDER_STATUS)[keyof typeof ORDER_STATUS]

export type { OrderStatus, OrderWithDate ,ORDER_STATUS,Order_Status};
