import { MobileDeviceWrapper } from './components/MobileDeviceWrapper';
import { TabBar } from './components/TabBar';
import { AuthGateModal } from './components/AuthGateModal';
import { MarketplaceProvider, useMarketplace } from './store/MarketplaceContext';

import { SplashScreen } from './screens/SplashScreen';
import { WelcomeAuthScreen } from './screens/WelcomeAuthScreen';
import { HomeFeedScreen } from './screens/home/HomeFeedScreen';
import { CategoriesScreen } from './screens/browse/CategoriesScreen';
import { ArtworkGridScreen } from './screens/browse/ArtworkGridScreen';
import { SearchResultsScreen } from './screens/search/SearchResultsScreen';

import { ArtworkDetailScreen } from './screens/shared/ArtworkDetailScreen';
import { ArtistProfileScreen } from './screens/shared/ArtistProfileScreen';
import { ChooseProductScreen } from './screens/shared/ChooseProductScreen';
import { CustomizeProductScreen } from './screens/shared/CustomizeProductScreen';

import { CartScreen } from './screens/cart/CartScreen';
import { CheckoutAuthScreen } from './screens/cart/CheckoutAuthScreen';
import { ShippingAddressScreen } from './screens/cart/ShippingAddressScreen';
import { PaymentScreen } from './screens/cart/PaymentScreen';
import { OrderConfirmationScreen } from './screens/cart/OrderConfirmationScreen';
import { OrderStatusScreen } from './screens/cart/OrderStatusScreen';

import { AccountRootScreen } from './screens/account/AccountRootScreen';
import { FavoritesScreen } from './screens/account/FavoritesScreen';
import { OrderHistoryScreen } from './screens/account/OrderHistoryScreen';
import { SellArtIntroScreen } from './screens/account/SellArtIntroScreen';
import { AccountTypeScreen } from './screens/account/AccountTypeScreen';
import { SellerCreateAccountScreen } from './screens/account/SellerCreateAccountScreen';
import { SellerProfileSetupScreen } from './screens/account/SellerProfileSetupScreen';
import { UploadArtworkScreen } from './screens/account/UploadArtworkScreen';
import { ChooseSellerProductsScreen } from './screens/account/ChooseSellerProductsScreen';
import { SetPricesScreen } from './screens/account/SetPricesScreen';
import { PublishArtworkScreen } from './screens/account/PublishArtworkScreen';
import { SellerDashboardScreen } from './screens/account/SellerDashboardScreen';
import { SalesOrdersScreen } from './screens/account/SalesOrdersScreen';
import { PayoutsScreen } from './screens/account/PayoutsScreen';
import { ManageArtworkScreen } from './screens/account/ManageArtworkScreen';

const SCREEN_REGISTRY = {
  HomeFeed: HomeFeedScreen,
  Categories: CategoriesScreen,
  ArtworkGrid: ArtworkGridScreen,
  SearchResults: SearchResultsScreen,
  ArtworkDetail: ArtworkDetailScreen,
  ArtistProfile: ArtistProfileScreen,
  ChooseProduct: ChooseProductScreen,
  CustomizeProduct: CustomizeProductScreen,
  Cart: CartScreen,
  CheckoutAuth: CheckoutAuthScreen,
  ShippingAddress: ShippingAddressScreen,
  Payment: PaymentScreen,
  OrderConfirmation: OrderConfirmationScreen,
  OrderStatus: OrderStatusScreen,
  AccountRoot: AccountRootScreen,
  Favorites: FavoritesScreen,
  OrderHistory: OrderHistoryScreen,
  SellArtIntro: SellArtIntroScreen,
  AccountType: AccountTypeScreen,
  SellerCreateAccount: SellerCreateAccountScreen,
  SellerProfileSetup: SellerProfileSetupScreen,
  UploadArtwork: UploadArtworkScreen,
  ChooseSellerProducts: ChooseSellerProductsScreen,
  SetPrices: SetPricesScreen,
  PublishArtwork: PublishArtworkScreen,
  SellerDashboard: SellerDashboardScreen,
  SalesOrders: SalesOrdersScreen,
  Payouts: PayoutsScreen,
  ManageArtwork: ManageArtworkScreen,
};

function AppShell() {
  const { splashDone, welcomeAuthDone, theme, currentRoute } = useMarketplace();
  const ActiveScreen = SCREEN_REGISTRY[currentRoute.screen] || HomeFeedScreen;

  return (
    <MobileDeviceWrapper theme={theme}>
      {!splashDone ? (
        <SplashScreen />
      ) : !welcomeAuthDone ? (
        <WelcomeAuthScreen />
      ) : (
        <>
          <ActiveScreen params={currentRoute.params} />
          <TabBar />
        </>
      )}
      <AuthGateModal />
    </MobileDeviceWrapper>
  );
}

export default function App() {
  return (
    <MarketplaceProvider>
      <AppShell />
    </MarketplaceProvider>
  );
}
