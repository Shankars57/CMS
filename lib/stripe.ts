import Stripe from "stripe";

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return new Stripe(secretKey, {
    apiVersion: "2025-02-24.acacia"
  });
}

export function canUseStripeApi() {
  return Boolean(process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_")) &&
    process.env.STRIPE_SECRET_KEY !== "sk_test_replace_me";
}
