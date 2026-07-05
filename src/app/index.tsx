import { Redirect } from 'expo-router';

import { useAuth } from '@/lib/auth';

// Launch: the splash is still up while the flag loads. Once resolved,
// route to the gate (not subscribed) or the volume front door (subscribed).
export default function Launch() {
  const { isSubscribed } = useAuth();

  if (isSubscribed === null) return null; // splash stays visible

  return <Redirect href={isSubscribed ? '/volume' : '/welcome'} />;
}
