import { getAuth } from "firebase/auth";

export const getIdToken = async () => {
  const user = getAuth().currentUser;
  if (user) {
    const idToken = await user.getIdToken();
    return idToken;
  }
};
