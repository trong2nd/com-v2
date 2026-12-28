function getData<T>(value: T): T | undefined {
  return value;
}

function getDataItem<T>(items: T[]): T[] | undefined {
  return items;
}

function getProperty<T, K extends keyof T>(object:T,key:K): T[K]{
  return object[key];
}

export { getData, getDataItem,getProperty };
