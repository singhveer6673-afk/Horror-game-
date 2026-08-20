import { useState } from 'react';
import { useCart } from '../contexts/CartContext';

export function Checkout() {
  const cart = useCart();
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('');
  const pay = async () => {
    const response = await fetch('/api/razorpay-create-order', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ items: cart.items.map((item) => ({ productId: item.product.id, quantity: item.quantity })) }) });
    const data = await response.json() as { error?: string };
    setMessage(response.ok ? 'Razorpay order created server-side. Configure test keys and load checkout.js to complete payment.' : `Payment setup failed safely: ${data.error ?? 'UNKNOWN_ERROR'}`);
  };
  return <section className="mx-auto max-w-4xl px-6 py-10"><h1 className="text-4xl font-black">Secure Checkout</h1><p className="mt-2">Step {step} of 4</p><div className="mt-6 rounded-3xl bg-white p-6 shadow">{step === 1 && <><h2 className="text-2xl font-bold">Customer information</h2><input className="m-2 rounded-xl border p-3" placeholder="Name" /><input className="m-2 rounded-xl border p-3" placeholder="Email" /><input className="m-2 rounded-xl border p-3" placeholder="Phone" /></>}{step === 2 && <><h2 className="text-2xl font-bold">Shipping address</h2>{['Address', 'City', 'State', 'Pincode', 'Country'].map((field) => <input className="m-2 rounded-xl border p-3" placeholder={field} key={field} />)}</>}{step === 3 && <><h2 className="text-2xl font-bold">Order summary</h2><p>Total preview: ₹{cart.total}. Backend recalculates before payment.</p></>}{step === 4 && <><h2 className="text-2xl font-bold">Razorpay payment</h2><button onClick={pay} className="rounded-2xl bg-indigo-600 px-6 py-4 font-bold text-white">Create Razorpay Order</button><p className="mt-4 text-slate-600">{message}</p></>}<div className="mt-6"><button disabled={step === 1} onClick={() => setStep(step - 1)}>Back</button><button className="ml-3" disabled={step === 4} onClick={() => setStep(step + 1)}>Next</button></div></div></section>;
}
