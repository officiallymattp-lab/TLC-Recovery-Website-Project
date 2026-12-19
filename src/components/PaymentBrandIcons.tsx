export type PaymentPlatformId = 'zeffy' | 'venmo' | 'paypal' | 'cashapp';

export interface PaymentPlatform {
  id: PaymentPlatformId;
  name: string;
  handleOrNote: string;
  url: string;
  ariaLabel: string;
}

export const PAYMENT_PLATFORMS: ReadonlyArray<PaymentPlatform> = [
  {
    id: 'zeffy',
    name: 'Zeffy',
    handleOrNote: '0% platform fees · Card & bank',
    url: 'https://www.zeffy.com/en-US/o/fundraising/campaigns',
    ariaLabel: 'Donate to TLC Recovery House via Zeffy',
  },
  {
    id: 'venmo',
    name: 'Venmo',
    handleOrNote: 'Tap or scan to give',
    url: 'https://venmo.com/code?user_id=3631633689216580905&created=1758374964.0248508&printed=1',
    ariaLabel: 'Donate to TLC Recovery House via Venmo',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    handleOrNote: 'paypal.me/tlcrecoveryhouse',
    url: 'https://www.paypal.me/tlcrecoveryhouse',
    ariaLabel: 'Donate to TLC Recovery House via PayPal',
  },
  {
    id: 'cashapp',
    name: 'Cash App',
    handleOrNote: '$tlcrecoveryhouse',
    url: 'https://cash.app/$tlcrecoveryhouse',
    ariaLabel: 'Donate to TLC Recovery House via Cash App',
  },
];

export function PaymentBrandIcon({
  id,
  className = 'w-9 h-9',
}: {
  id: PaymentPlatformId;
  className?: string;
}) {
  switch (id) {
    case 'zeffy':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect width="36" height="36" rx="9" fill="#5A45FF" />
          <path
            d="M11.5 11.75H24.25C24.85 11.75 25.2 12.43 24.84 12.92L15.65 24.25H24.5"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="11.5" cy="24.25" r="1.7" fill="#C4B5FD" />
        </svg>
      );

    case 'venmo':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect width="36" height="36" rx="9" fill="#008CFF" />
          <path
            d="M25.05 9.6C25.68 10.64 25.96 11.71 25.96 13.08C25.96 17.42 22.25 23.06 19.24 27H12.56L9.88 10.94L15.72 10.38L17.14 21.84C18.47 19.67 20.11 16.26 20.11 13.94C20.11 12.66 19.89 11.79 19.53 11.08L25.05 9.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'paypal':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect width="36" height="36" rx="9" fill="#003087" />
          <path
            d="M14.3 9.5H20.85C23.95 9.5 25.7 11.05 25.22 14.08C24.66 17.6 22.24 19.42 18.88 19.42H16.65L15.65 25.75H11.8L14.3 9.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M17.35 13.4H22.6C25.18 13.4 26.64 14.7 26.24 17.2C25.78 20.14 23.76 21.66 20.96 21.66H19.1L18.28 26.9H15.05L17.35 13.4Z"
            fill="#38BDF8"
            fillOpacity="0.92"
          />
        </svg>
      );

    case 'cashapp':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect width="36" height="36" rx="9" fill="#00D632" />
          <path
            d="M22.25 13.95C21.65 12.9 20.28 12.2 18.42 12.2C16.38 12.2 15.08 13.15 15.08 14.52C15.08 15.72 15.96 16.35 18.18 16.82L19.95 17.2C22.92 17.82 24.48 19.16 24.48 21.55C24.48 24.16 22.38 25.95 19.2 26.25V28.3H16.95V26.24C14.52 25.98 12.66 24.84 11.78 23.16L14.12 21.74C14.82 23.02 16.25 23.88 18.28 23.88C20.42 23.88 21.72 22.98 21.72 21.64C21.72 20.46 20.88 19.74 18.68 19.26L16.9 18.88C13.95 18.26 12.35 16.92 12.35 14.62C12.35 12.1 14.34 10.28 17.2 9.96V7.9H19.45V9.98C21.56 10.24 23.22 11.16 24.14 12.54L22.25 13.95Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}
