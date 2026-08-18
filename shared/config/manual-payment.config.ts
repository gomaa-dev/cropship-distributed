import { registerAs } from '@nestjs/config';

export default registerAs('manual-payment', () => ({
  instapayNumber: process.env.MANUAL_PAYMENT_INSTAPAY_NUMBER,
  vodafoneNumber: process.env.MANUAL_PAYMENT_VODAFONE_NUMBER,
  orangeNumber: process.env.MANUAL_PAYMENT_ORANGE_NUMBER,
  etisalatNumber: process.env.MANUAL_PAYMENT_ETISALAT_NUMBER,
}));
