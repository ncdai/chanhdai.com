"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { ChanhDaiMark } from "@/components/chanhdai-mark"
import {
  PaymentCard,
  PaymentCardBack,
  PaymentCardBrand,
  PaymentCardChip,
  PaymentCardContactless,
  PaymentCardCvv,
  PaymentCardExpiry,
  PaymentCardFront,
  PaymentCardGlare,
  PaymentCardIssuer,
  PaymentCardMagstripe,
  PaymentCardName,
  PaymentCardNumber,
  PaymentCardSignature,
  PaymentCardTilt,
} from "@/registry/components/payment-card"

export default function PaymentCardDemo() {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-6">
      <PaymentCardTilt>
        <PaymentCard flipped={flipped}>
          <PaymentCardFront className="bg-primary text-primary-foreground">
            <PaymentCardIssuer>
              <ChanhDaiMark />
            </PaymentCardIssuer>
            <PaymentCardChip />
            <PaymentCardContactless />
            <PaymentCardNumber value="4242 4242 4242 4242" />
            <PaymentCardExpiry>12/30</PaymentCardExpiry>
            <PaymentCardName>NGUYEN CHANH DAI</PaymentCardName>
            <PaymentCardBrand brand="visa" />
            <PaymentCardGlare />
          </PaymentCardFront>

          <PaymentCardBack className="bg-primary text-primary-foreground">
            <PaymentCardMagstripe />
            <PaymentCardSignature />
            <PaymentCardCvv>123</PaymentCardCvv>
            <PaymentCardBrand brand="visa" />
            <PaymentCardGlare />
          </PaymentCardBack>
        </PaymentCard>
      </PaymentCardTilt>

      <Button variant="outline" onClick={() => setFlipped(!flipped)}>
        {flipped ? "Show front" : "Show back"}
      </Button>
    </div>
  )
}
