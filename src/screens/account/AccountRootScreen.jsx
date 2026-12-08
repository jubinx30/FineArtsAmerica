import { useMarketplace } from '../../store/MarketplaceContext';
import { AccountAuthScreen } from './AccountAuthScreen';
import { ProfileSettingsScreen } from './ProfileSettingsScreen';

export function AccountRootScreen() {
  const { isSignedIn } = useMarketplace();
  return isSignedIn ? <ProfileSettingsScreen /> : <AccountAuthScreen />;
}
