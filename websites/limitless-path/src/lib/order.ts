import {shipping} from './catalog';

export type Method = 'standard' | 'express';
export const methods: {key: Method; label: string; eta: string}[] = [
  {key: 'standard', label: 'Standard', eta: '3 to 5 working days'},
  {key: 'express', label: 'Express', eta: '1 to 2 working days'}
];

export function shippingCost(subtotal: number, method: Method) {
  if (method === 'express') return shipping.express;
  return subtotal >= shipping.freeOver ? 0 : shipping.standard;
}

/* What the confirmation page shows. No personal details are kept, only what was ordered. */
export type PlacedOrder = {
  number: string;
  items: {id: string; c: number; size: string; qty: number}[];
  subtotal: number;
  shipping: number;
  method: Method;
  total: number;
};
export const ORDER_KEY = 'lp-last-order';
