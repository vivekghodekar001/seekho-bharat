import Razorpay from 'razorpay';
import crypto from 'crypto';
export const razorpayConfigured = () => Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
export function razorpayClient(){ return new Razorpay({ key_id:process.env.RAZORPAY_KEY_ID, key_secret:process.env.RAZORPAY_KEY_SECRET }); }
export function verifyPaymentSignature({razorpay_order_id, razorpay_payment_id, razorpay_signature}){
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest('hex');
  const given=Buffer.from(razorpay_signature || ''); const exp=Buffer.from(expected); return given.length===exp.length && crypto.timingSafeEqual(exp, given);
}
export function verifyWebhookSignature(rawBody, signature){
  if(!process.env.RAZORPAY_WEBHOOK_SECRET || !signature) return false;
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET).update(rawBody).digest('hex');
  const given=Buffer.from(signature); const exp=Buffer.from(expected); return given.length===exp.length && crypto.timingSafeEqual(exp, given);
}
