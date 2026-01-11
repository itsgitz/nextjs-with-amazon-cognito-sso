# Amazon Cognito & Google OAuth Configuration Guide

This guide will help you configure Amazon Cognito and Google OAuth for this Next.js SSO application.

## Prerequisites

- AWS Account with access to Amazon Cognito
- Google Cloud Console account
- Your CDK Cognito stack should be already deployed

## Step 1: Configure Environment Variables

Update the `.env.local` file with your actual Cognito values:

```env
NEXT_PUBLIC_AWS_REGION=us-east-1  # Your AWS region
NEXT_PUBLIC_USER_POOL_ID=us-east-1_XXXXXXXXX  # Your User Pool ID
NEXT_PUBLIC_USER_POOL_CLIENT_ID=your-app-client-id  # Your App Client ID
NEXT_PUBLIC_IDENTITY_POOL_ID=us-east-1:xxxxx-xxxx-xxxx-xxxx-xxxxxxxxxx  # Your Identity Pool ID
NEXT_PUBLIC_COGNITO_DOMAIN=your-domain.auth.us-east-1.amazoncognito.com  # Your Cognito domain
```

### How to find these values:

1. **User Pool ID**: AWS Console → Cognito → User Pools → Select your pool → Copy the Pool ID
2. **User Pool Client ID**: In your User Pool → App integration → App client list → Copy the Client ID
3. **Identity Pool ID**: Cognito → Identity Pools → Select your pool → Copy the Identity Pool ID
4. **Cognito Domain**: In your User Pool → App integration → Domain → Copy the domain

## Step 2: Configure Google OAuth Provider

### 2.1 Create Google OAuth Application

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth client ID**
5. Select **Web application**
6. Configure the following:

   **Authorized JavaScript origins:**
   ```
   http://localhost:3000
   https://your-production-domain.com
   ```

   **Authorized redirect URIs:**
   ```
   https://your-domain.auth.us-east-1.amazoncognito.com/oauth2/idpresponse
   ```

7. Click **Create** and save your:
   - Client ID
   - Client Secret

### 2.2 Configure Google as Identity Provider in Cognito

1. Go to AWS Console → Amazon Cognito → User Pools
2. Select your User Pool
3. Navigate to **Sign-in experience** → **Federated identity provider sign-in**
4. Click **Add identity provider**
5. Select **Google**
6. Enter the following:
   - **Client ID**: Your Google OAuth Client ID
   - **Client secret**: Your Google OAuth Client Secret
   - **Authorized scopes**: `openid email profile`
7. Click **Add identity provider**

### 2.3 Configure App Client Settings

1. In your User Pool, go to **App integration** → **App client list**
2. Select your app client
3. Scroll to **Hosted UI settings** and click **Edit**
4. Configure:

   **Allowed callback URLs:**
   ```
   http://localhost:3000/dashboard
   https://your-production-domain.com/dashboard
   ```

   **Allowed sign-out URLs:**
   ```
   http://localhost:3000
   https://your-production-domain.com
   ```

   **Identity providers:**
   - Check **Google**

   **OAuth 2.0 grant types:**
   - Check **Authorization code grant**

   **OpenID Connect scopes:**
   - Check **openid**
   - Check **email**
   - Check **profile**

5. Click **Save changes**

## Step 3: Update Cognito Domain (If not configured)

1. In your User Pool, go to **App integration** → **Domain**
2. Choose **Create Cognito domain** or **Create custom domain**
3. For Cognito domain:
   - Enter a unique prefix (e.g., `my-app-sso`)
   - Your domain will be: `my-app-sso.auth.us-east-1.amazoncognito.com`
4. Click **Create Cognito domain**
5. Update the `NEXT_PUBLIC_COGNITO_DOMAIN` in `.env.local`

## Step 4: Test Your Configuration

1. Start the development server:
   ```bash
   bun dev
   ```

2. Open http://localhost:3000
3. Click "Sign In with Google"
4. You should be redirected to the Cognito Hosted UI
5. Click on Google to sign in
6. After successful authentication, you should be redirected to the dashboard

## Troubleshooting

### Common Issues:

1. **Redirect Mismatch Error**
   - Ensure the callback URLs in Cognito match exactly with your application URLs
   - Check that the redirect URIs in Google OAuth settings match your Cognito domain

2. **Invalid Client Error**
   - Verify that the User Pool Client ID is correct
   - Check that Google OAuth is enabled for your app client

3. **Access Denied**
   - Verify that Google OAuth scopes include `openid`, `email`, and `profile`
   - Ensure Google OAuth credentials are correctly configured in Cognito

4. **Domain Not Found**
   - Verify that the Cognito domain is created and active
   - Check that `NEXT_PUBLIC_COGNITO_DOMAIN` matches your actual domain

## Additional Configuration for Production

### HTTPS Requirements
- Google OAuth requires HTTPS for production URLs
- Ensure your production domain uses HTTPS

### Environment Variables
- Never commit `.env.local` to version control
- Use environment variable management for production (AWS Secrets Manager, AWS Systems Manager Parameter Store, etc.)

### CORS Configuration
- If you encounter CORS issues, check your Cognito App Client settings
- Ensure allowed origins include your application domain

## Verifying Your CDK Stack

To verify your Cognito stack is configured correctly, check:

1. **User Pool** exists and is active
2. **App Client** is created with correct settings
3. **Identity Pool** is created (if using AWS services)
4. **Google OAuth** provider is added
5. **Domain** is configured
6. **Callback/Redirect URLs** match your application URLs

## Next Steps

Once configuration is complete:
- Test the login flow
- Test the logout flow
- Verify user information is displayed correctly on the dashboard
- Test authentication persistence across page refreshes

For issues with your CDK stack configuration, refer to your CDK code and CloudFormation stack outputs.
