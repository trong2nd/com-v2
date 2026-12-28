interface CashPayment {
  type: 'cash';
  amount: number;
  cashReceived: number;
}

interface CardPayment {
  type: 'card';
  amount: number;
  cardNumber: string;
}

interface TransferPayment {
  type: 'transfer';
  amount: number;
  bankName: string;
}

type Payment = CashPayment | CardPayment | TransferPayment;

export default Payment;
