import { signInWithRedirect, signOut, getCurrentUser, fetchAuthSession } from 'aws-amplify/auth';

export async function handleSignIn() {
  try {
    await signInWithRedirect({
      provider: 'Google',
    });
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
}

export async function handleSignOut() {
  try {
    await signOut();
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
}

export async function getUser() {
  try {
    const user = await getCurrentUser();
    return user;
  } catch (error) {
    return null;
  }
}

export async function getUserAttributes() {
  try {
    const session = await fetchAuthSession();
    return session.tokens?.idToken?.payload;
  } catch (error) {
    return null;
  }
}
