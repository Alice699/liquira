import { isAddress } from "viem";
import { z } from "zod";

export const amountField = z
  .string()
  .min(1, "Amount is required.")
  .refine((value) => Number(value) > 0, "Enter an amount greater than zero.");

export const bridgeSchema = z.object({
  amount: amountField,
  fromChain: z.string().min(1, "Select a source chain."),
});

export const swapSchema = z
  .object({
    amountIn: amountField,
    tokenIn: z.string().min(1, "Select a source asset."),
    tokenOut: z.string().min(1, "Select a destination asset."),
  })
  .refine((value) => value.tokenIn !== value.tokenOut, {
    message: "Source and destination assets must be different.",
    path: ["tokenOut"],
  });

export const sendSchema = z.object({
  amount: amountField,
  recipient: z
    .string()
    .min(1, "Recipient address is required.")
    .refine((value) => isAddress(value), "Enter a valid EVM address."),
  token: z.string().min(1, "Select an asset."),
});

export function fieldErrors<T extends Record<string, unknown>>(result: z.SafeParseReturnType<T, T>) {
  if (result.success) {
    return {};
  }

  return result.error.flatten().fieldErrors as Record<string, string[] | undefined>;
}
