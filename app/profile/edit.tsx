import CardHeading from "@/components/CardHeading";
import Input from "@/components/input/Input";
import ThemedButton from "@/components/ThemedButton";
import { ThemedCard } from "@/components/ThemedCard";
// // import { usePopup } from "@/store/loadingPopupStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { StyleSheet, View, Text } from "react-native";
// import Select from "@/components/input/Select";
import {  UserData } from "@/types";
import { useUser } from "@/store/userStore";
import { ThemedView } from "@/components/ThemedView";
import { SafeAreaView } from "react-native-safe-area-context";
import { DynamicStyleView } from "@/constants/DynamicStyle.types";
import { useColors } from "@/hooks/useColorScheme";
import PageHeading from "@/components/PageHeading";
import Animated from "react-native-reanimated";

const ProfileEditTitle = React.memo(() => {
  const router = useRouter();
  const colors = useColors();
  const [data, setData] = useState<Partial<UserData>>({});
  const [loaded, setLoaded] = useState<boolean>(false);
  const { updateProfile, user } = useUser();
  // const popup = usePopup();
  
  console.log("ProfileEdit: user data:", user);
  // console.log("ProfileEdit: loaded state:", loaded);

  const handleSubmit = async () => {
    await updateProfile(data);
  };

  const backButtonCallback = () => {
    router.replace(`/?tab=Profile`);
    // console.log("backButtonCallback");
  };

  useEffect(() => {
    if (user && !loaded) {
      setData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobileNumber: user.mobileNumber,
        whatsappNumber: user.whatsappNumber,
      });
      setLoaded(true);
    }
  }, [user, loaded]);

  const dynamicStyles = useMemo<DynamicStyleView>(() => {
    return {
      page: [
        styles.page,
        {
          backgroundColor: colors.background50,
        },
      ],
    };
  }, [colors]);

  return (
    <ThemedView style={dynamicStyles.page}>
      <SafeAreaView style={styles.scrollview}>
        <PageHeading title="Profile" backButtonCallback={backButtonCallback} />
        <Animated.ScrollView>
          <View style={styles.col}>
            <ThemedCard style={styles.container}>
              <CardHeading title="First Name"></CardHeading>
              <Input
                value={data.firstName || ""}
                updateValue={(d) => setData({ ...data, firstName: d })}
              />
              <CardHeading title="Last Name"></CardHeading>
              <Input
                value={data.lastName || ""}
                updateValue={(d) => setData({ ...data, lastName: d })}
              ></Input>
              <CardHeading title="Email"></CardHeading>
              <Input
                value={data.email || ""}
                updateValue={(d) => setData({ ...data, email: d })}
              ></Input>
              <CardHeading title="Mobile Number"></CardHeading>
              <Input
                value={data.mobileNumber || ""}
                updateValue={(d) => setData({ ...data, mobileNumber: d })}
                inputProps={{ readOnly: true }}
                style={{ backgroundColor: colors.background50 }}
              ></Input>
              <CardHeading title="Whatsapp Number"></CardHeading>
              <Input
                value={data.whatsappNumber || ""}
                updateValue={(d) => setData({ ...data, whatsappNumber: d })}
              ></Input>
            </ThemedCard>
            <ThemedButton title="Save" callback={handleSubmit} />
          </View>
        </Animated.ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
});

const styles = StyleSheet.create({
  page: {
    paddingHorizontal: 10,
  },
  col: { display: "flex", flexDirection: "column", gap: 10 },
  container: {
    display: "flex",
    flexDirection: "column",
    padding: 20,
    gap: 10,
  },
  errorText: {
    fontSize: 20,
  },
  scrollview: {
    // flex: 1,  // causing problem in app
  },
});

export default ProfileEditTitle;
