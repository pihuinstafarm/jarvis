import { usePopup } from "@/store/loadingPopupStore";
import { useBankDetails, useProperties } from "@/store/propertyStore";
import { useUser } from "@/store/userStore";
import { usePathname, useRouter } from "expo-router";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import SimpleAuthScreen from "./SimpleAuthScreen";
import AuthLoader from "./AuthLoader";
import { useBookings } from "@/store/bookingStore";
import { useDateInfo } from "@/store/dateInfoStore";
import AuthScreen from "./AuthScreen";

interface AuthObserverProps {
  children: React.ReactNode;
}

// Redirects away from authorized pages to SignIn if there is no user
const AuthObserver = ({ children }: AuthObserverProps) => {
  const auth = getAuth();
  const { user, storeInitialized, reset: resetUserStore, actions } = useUser();
  const { reset: resetPropertyStore } = useProperties();
  const { reset: resetBankDetailStore } = useBankDetails();
  const { reset: resetBookingStore } = useBookings();
  const { reset: resetDateInfoStore } = useDateInfo();
  const route = usePathname();
  const router = useRouter();
  const popup = usePopup();

  // BACK TO FIREBASE AUTH BEGIN
  // useEffect(() => {
  //   if (storeInitialized) {
  //     resetPropertyStore(true);
  //     resetBankDetailStore(true);
  //     resetBookingStore(true);
  //     resetDateInfoStore();
  //   }
  // }, [user, storeInitialized]);

  // useEffect(() => {
  //   // Initialize the store for simple authentication
  //   resetUserStore();
  // }, []);
  // BACK TO FIREBASE AUTH END

  // FIREBASE_AUTH_APP_BEGIN
  useEffect(() => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      console.log("auth cb", firebaseUser ? "user exists" : "no user");
      if (firebaseUser) {
        console.log("Firebase user detected, calling resetUserStore");
        resetUserStore();
      } else {
        console.log("No Firebase user, setting user to null");
        actions.updateUser(null);
      }
    });
  }, []);

  useEffect(() => {
    if (storeInitialized) {
      resetPropertyStore(true);
      resetBankDetailStore(true);
      resetBookingStore(true);
      resetDateInfoStore();
    }
  }, [user, storeInitialized]);
  // FIREBASE_AUTH_APP_END

  // BACK TO FIREBASE AUTH BEGIN
  // return storeInitialized ? user ? children : <SimpleAuthScreen /> : <AuthLoader />;
  // BACK TO FIREBASE AUTH END
  
  // FIREBASE_AUTH_APP_BEGIN
  return storeInitialized ? user ? children : <AuthScreen /> : <AuthLoader />;
  // FIREBASE_AUTH_APP_END
};

export default AuthObserver;
