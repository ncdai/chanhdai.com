import { ChanhDaiMark } from "@/components/chanhdai-mark"
import {
  PaymentCard,
  PaymentCardBrand,
  PaymentCardChip,
  PaymentCardContactless,
  PaymentCardExpiry,
  PaymentCardFront,
  PaymentCardIssuer,
  PaymentCardName,
  PaymentCardNumber,
} from "@/registry/components/payment-card"

export default function PaymentCardSavedDemo() {
  return (
    <ul role="list" className="flex flex-col gap-4">
      <li>
        <PaymentCard className="w-72">
          <PaymentCardFront className="bg-primary text-primary-foreground">
            <PaymentCardIssuer>
              <ChanhDaiMark />
            </PaymentCardIssuer>
            <PaymentCardChip />
            <PaymentCardContactless />
            <PaymentCardNumber value="4242 4242 4242 4242" masked />
            <PaymentCardExpiry>12/30</PaymentCardExpiry>
            <PaymentCardName>NGUYEN CHANH DAI</PaymentCardName>
            <PaymentCardBrand brand="visa" />
          </PaymentCardFront>
        </PaymentCard>
      </li>

      <li>
        <PaymentCard className="w-72">
          <PaymentCardFront>
            <PaymentCardIssuer>
              <ChanhDaiMark />
            </PaymentCardIssuer>
            <PaymentCardChip />
            <PaymentCardContactless />
            <PaymentCardNumber value="5555 5555 5555 4444" masked />
            <PaymentCardExpiry>09/29</PaymentCardExpiry>
            <PaymentCardName>NGUYEN CHANH DAI</PaymentCardName>
            <PaymentCardBrand brand="mastercard" />
          </PaymentCardFront>
        </PaymentCard>
      </li>
    </ul>
  )
}
