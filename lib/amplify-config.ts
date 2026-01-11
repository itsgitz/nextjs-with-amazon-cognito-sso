import { ResourcesConfig } from 'aws-amplify';

export const amplifyConfig: ResourcesConfig = {
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_USER_POOL_ID || '',
      userPoolClientId: process.env.NEXT_PUBLIC_USER_POOL_CLIENT_ID || '',
      identityPoolId: process.env.NEXT_PUBLIC_IDENTITY_POOL_ID || '',
      loginWith: {
        oauth: {
          domain: process.env.NEXT_PUBLIC_COGNITO_DOMAIN || '',
          scopes: ['openid', 'email', 'profile'],
          redirectSignIn: [
            typeof window !== 'undefined'
              ? `${window.location.origin}/dashboard`
              : 'http://localhost:3000/dashboard'
          ],
          redirectSignOut: [
            typeof window !== 'undefined'
              ? window.location.origin
              : 'http://localhost:3000'
          ],
          responseType: 'code',
        },
      },
    },
  },
};
