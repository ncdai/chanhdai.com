"use client"

import { useId, useState } from "react"

import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { ChanhDaiMark } from "@/components/chanhdai-mark"
import {
  getPaymentCardBrand,
  PaymentCard,
  PaymentCardBack,
  PaymentCardBrand,
  PaymentCardChip,
  PaymentCardContactless,
  PaymentCardCvv,
  PaymentCardExpiry,
  PaymentCardFront,
  PaymentCardIssuer,
  PaymentCardMagstripe,
  PaymentCardName,
  PaymentCardNumber,
  PaymentCardSignature,
} from "@/registry/components/payment-card"

function formatNumber(input: string) {
  return input
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})(?=.)/g, "$1 ")
}

function formatExpiry(input: string) {
  const digits = input.replace(/\D/g, "").slice(0, 4)
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
}

export default function PaymentCardCheckoutDemo() {
  const id = useId()
  const [number, setNumber] = useState("")
  const [name, setName] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvc, setCvc] = useState("")
  const [flipped, setFlipped] = useState(false)

  const brand = getPaymentCardBrand(number)
  const digits = number.replace(/\D/g, "")
  const expiryDigits = expiry.replace(/\D/g, "").padEnd(4, "•")

  return (
    <div className="flex w-full max-w-86 flex-col gap-8">
      <PaymentCard flipped={flipped} className="w-full">
        <PaymentCardFront className="bg-primary text-primary-foreground">
          <PaymentCardIssuer>
            <ChanhDaiMark />
          </PaymentCardIssuer>
          <PaymentCardChip />
          <PaymentCardContactless />
          <PaymentCardNumber value={digits.padEnd(16, "•")} />
          <PaymentCardExpiry>
            {`${expiryDigits.slice(0, 2)}/${expiryDigits.slice(2)}`}
          </PaymentCardExpiry>
          <PaymentCardName>{name || "Your name"}</PaymentCardName>
          {brand && <PaymentCardBrand brand={brand} />}
        </PaymentCardFront>

        <PaymentCardBack className="bg-primary text-primary-foreground">
          <PaymentCardMagstripe />
          <PaymentCardSignature />
          <PaymentCardCvv>{cvc.padEnd(3, "•")}</PaymentCardCvv>
          {brand && <PaymentCardBrand brand={brand} />}
        </PaymentCardBack>
      </PaymentCard>

      <FieldGroup className="grid grid-cols-2 gap-4">
        <Field className="col-span-2">
          <FieldLabel htmlFor={`${id}-number`}>Card number</FieldLabel>
          <Input
            id={`${id}-number`}
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="4242 4242 4242 4242"
            value={number}
            onChange={(event) => setNumber(formatNumber(event.target.value))}
          />
        </Field>

        <Field className="col-span-2">
          <FieldLabel htmlFor={`${id}-name`}>Name on card</FieldLabel>
          <Input
            id={`${id}-name`}
            autoComplete="cc-name"
            placeholder="NGUYEN CHANH DAI"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor={`${id}-expiry`}>Expiry</FieldLabel>
          <Input
            id={`${id}-expiry`}
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            value={expiry}
            onChange={(event) => setExpiry(formatExpiry(event.target.value))}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor={`${id}-cvc`}>CVC</FieldLabel>
          <Input
            id={`${id}-cvc`}
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="123"
            value={cvc}
            onChange={(event) =>
              setCvc(event.target.value.replace(/\D/g, "").slice(0, 3))
            }
            onFocus={() => setFlipped(true)}
            onBlur={() => setFlipped(false)}
          />
        </Field>
      </FieldGroup>
    </div>
  )
}
