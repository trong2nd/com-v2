import React, { useState } from 'react';
import { getData, getDataItem, getProperty } from '../advance/getAllTypeData';
import { User } from '../types/user';
import { OrderStatus } from '../types/orderStatus';

const Advance = () => {
  const [allTypeValue, setAllTypeValue] = useState<any>(undefined);

  const userList: Partial<User>[] = [
    { name: 'user1', age: 19 },
    { name: 'user2', age: 20 },
  ];

  const name = getData<string>('IO-Dev');
  const age = getData<number>(12);

  const product = {
    id: 'eycid-hadushd',
    name: 'bingchingling',
    price: 123456789,
  };

  type Product = typeof product;

  const tryGetProperty = getProperty(userList[0], 'name');
  // console.log('get list',getDataItem(userList));
  // console.log('get property',tryGetProperty);
  // console.log(Product);

  const updateUserA: Partial<User> = {
    name: 'Nguyen Van A',
    phone: '0901234567',
  };

  const updateUserB: Required<User> = {
    id: 1234567,
    name: 'Nguyen Van B',
    email: 'sasass@gmail.com',
    phone: '09090909090',
    address: '579 Nguyen Kim Cuong',
    age: 30,
  };

  const updateUserC: Pick<User, 'name' | 'phone' | 'address'> = {
    name: 'Nguyen Van C',
    phone: '0909090912',
    address: '539 Nguyen Kim Cuong',
  };

  // remove unnecessary properties
  const updateUserD: Omit<User, 'id' | 'age'> = {
    name: 'Nguyen Van D',
    email: 'blablabla@gmail.com',
    phone: '034567897',
    address: '6368 Nguyen Kim Cuong',
  };

  // create 1 object with type of key
  type ORDER_STATUS_LABEL = Record<OrderStatus, string>;

  interface StatusConfig {
    label: string;
    color: string;
  }

  const orderStatus: ORDER_STATUS_LABEL = {
    pending: 'đang chờ',
    processing: 'đang xử lý',
    completed: 'đã hoàn thành',
    cancelled: 'đã hủy',
  };

  const ORDER_STATUS_CONFIG: Record<OrderStatus, StatusConfig> = {
    pending: {
      label: 'đang chờ',
      color: 'red',
    },
    processing: {
      label: 'đang xử lý',
      color: 'green',
    },
    completed: {
      label: 'đã hoàn thành',
      color: 'blue',
    },
    cancelled: {
      label: 'đã hủy',
      color: 'orange',
    },
  };

  type Payment =
    | {
        type: 'cash';
        cashReceived: number;
      }
    | {
        type: 'card';
        cardNumber: string;
      }
    | {
        type: 'transfer';
        bankName: string;
      };

  function isPaymentType(value: string): value is Payment['type'] {
    return ['cash', 'card', 'transfer'].includes(value);
  }

  const handleProcessPayment = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (isPaymentType(value)) {
      // value đã được xác nhận là Payment['type']
      console.log(value);
    }
  };

  return (
    <>
      <input
        className="border"
        type="text"
        value={allTypeValue}
        onChange={(e) => {
          setAllTypeValue(e.target.value);
        }}
      />
      <div>{allTypeValue === undefined ? 'No data' : allTypeValue}</div>
      <span>Type of value : </span>
      <div>{typeof allTypeValue}</div>

      <div>
        <span>{name}</span>
        <span>{age}</span>
      </div>

      <div>
        <select
          name="selectTypeOfPayment"
          id="paymentform"
          onChange={handleProcessPayment}
        >
          <option value="">Select payment</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="transfer">Transfer</option>
        </select>
      </div>
    </>
  );
};

export default Advance;
