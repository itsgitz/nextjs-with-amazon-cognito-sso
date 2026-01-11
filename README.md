# Next.js with Amazon Cognito SSO

A proof-of-concept Next.js application demonstrating Single Sign-On (SSO) authentication using Amazon Cognito and Google OAuth 2.0, built with AWS Amplify 6 Gen 2.

## Features

- AWS Amplify 6 Gen 2 integration
- Amazon Cognito authentication
- Google OAuth 2.0 provider
- Protected routes with automatic redirects
- User profile dashboard
- TypeScript support
- Tailwind CSS styling

## Prerequisites

- Node.js 18+ or Bun runtime
- AWS Account with Amazon Cognito configured
- Google Cloud Console account with OAuth credentials
- AWS Cognito CDK stack deployed

## Getting Started

### 1. Install Dependencies

```bash
bun install
```

### 2. Configure Environment Variables

Copy the `.env.local` file and update it with your actual Cognito credentials:

```env
NEXT_PUBLIC_AWS_REGION=us-east-1
NEXT_PUBLIC_USER_POOL_ID=your-user-pool-id
NEXT_PUBLIC_USER_POOL_CLIENT_ID=your-user-pool-client-id
NEXT_PUBLIC_IDENTITY_POOL_ID=your-identity-pool-id
NEXT_PUBLIC_COGNITO_DOMAIN=your-cognito-domain.auth.us-east-1.amazoncognito.com
```

See [COGNITO_SETUP.md](./COGNITO_SETUP.md) for detailed configuration instructions.

### 3. Run the Development Server

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

```
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Protected dashboard showing user info
│   ├── login/
│   │   └── page.tsx          # Login page with Google OAuth
│   ├── layout.tsx            # Root layout with Amplify provider
│   └── page.tsx              # Home page with auth status
├── components/
│   └── AmplifyProvider.tsx   # Amplify configuration provider
├── hooks/
│   └── useAuth.ts            # Authentication hook
├── lib/
│   ├── amplify-config.ts     # Amplify configuration
│   └── auth.ts               # Authentication utilities
├── .env.local                # Environment variables (not in git)
└── COGNITO_SETUP.md          # Detailed setup instructions
```

## How It Works

1. **Home Page**: Shows authentication status and navigation
2. **Login Flow**: Redirects to Cognito Hosted UI → Google OAuth → Back to dashboard
3. **Dashboard**: Protected route showing user information (email, name, profile picture)
4. **Logout**: Signs out and redirects to home page

## Configuration Guide

For detailed instructions on configuring Amazon Cognito and Google OAuth, see [COGNITO_SETUP.md](./COGNITO_SETUP.md).

### Quick Configuration Checklist:

- [ ] Create/Configure Amazon Cognito User Pool
- [ ] Create App Client in Cognito
- [ ] Set up Cognito Domain
- [ ] Create Google OAuth credentials
- [ ] Add Google as Identity Provider in Cognito
- [ ] Configure callback/redirect URLs
- [ ] Update `.env.local` with credentials

## Testing Your CDK Stack

This application helps verify that your Amazon Cognito CDK stack is configured correctly by:

1. Testing the OAuth flow with Google
2. Verifying user pool and app client configuration
3. Checking redirect URLs and domain setup
4. Validating user attribute mapping

## Technologies Used

- [Next.js 16](https://nextjs.org/) - React framework
- [AWS Amplify 6 Gen 2](https://docs.amplify.aws/) - AWS integration
- [Amazon Cognito](https://aws.amazon.com/cognito/) - Authentication service
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling

## Troubleshooting

If you encounter issues, check:

1. All environment variables are correctly set
2. Cognito domain is active
3. Google OAuth redirect URIs match Cognito configuration
4. Callback URLs in Cognito match your application URLs
5. Browser console for any error messages

See [COGNITO_SETUP.md](./COGNITO_SETUP.md) for detailed troubleshooting steps.

## Learn More

- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [Amazon Cognito Documentation](https://docs.aws.amazon.com/cognito/)
- [Next.js Documentation](https://nextjs.org/docs)

## License

This is a proof-of-concept project for testing Amazon Cognito configuration.
