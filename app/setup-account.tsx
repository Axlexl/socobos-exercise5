import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "./_auth";

interface SetupForm {
  profilePhoto: string;
  firstName: string;
  lastName: string;
  homepageRedirect: string;
}

export default function SetupAccountScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<SetupForm>();
  const router = useRouter();
  const auth = useAuth();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!auth.user) {
      router.replace("/register");
    }
  }, [auth.user, router]);

  const inputColor = useThemeColor({}, "text");
  const placeholderColor = useThemeColor(
    { light: "#888", dark: "#aaa" },
    "text",
  );
  const inputBgColor = useThemeColor(
    { light: "#fff", dark: "#1a1a1a" },
    "background",
  );
  const cardBg = useThemeColor({ light: "#fff", dark: "#111" }, "background");
  const primary = useThemeColor({}, "tint");

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      setSelectedImage(imageUri);
      setValue("profilePhoto", imageUri);
    }
  };

  const onSubmit = (data: SetupForm) => {
    auth.updateProfile(data);
    const redirectTo = data.homepageRedirect?.trim() || "/";
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.replace(redirectTo);
  };

  if (!auth.user) {
    return null;
  }

  return (
    <ThemedView style={styles.outer}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.center}>
          <ThemedView
            style={[
              styles.card,
              {
                backgroundColor: cardBg,
                borderWidth: 1,
                borderColor: useThemeColor(
                  { light: "#e0e0e0", dark: "#222" },
                  "background",
                ),
              },
            ]}
          >
            <ThemedView style={[styles.header, { backgroundColor: primary }]}>
              <ThemedText style={[styles.title, { color: "#fff" }]}>
                Complete Your Profile
              </ThemedText>
              <ThemedText style={[styles.subtitle, { color: "#f0f0f0" }]}>
                Let's set up your account details
              </ThemedText>
            </ThemedView>

            <View style={styles.formInner}>
              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>Profile Photo</ThemedText>
                <Controller
                  control={control}
                  name="profilePhoto"
                  rules={{
                    required: "Please select a profile photo",
                  }}
                  render={({ field: { value } }) => (
                    <>
                      <TouchableOpacity
                        style={[
                          styles.imagePicker,
                          errors.profilePhoto && styles.inputError,
                          { backgroundColor: inputBgColor },
                        ]}
                        onPress={pickImage}
                      >
                        <ThemedText style={styles.imagePickerText}>
                          {selectedImage ? "✓ Photo Selected" : "📷 Pick Photo"}
                        </ThemedText>
                      </TouchableOpacity>
                      {selectedImage && (
                        <ThemedText style={styles.photoSelected}>
                          Photo ready to upload
                        </ThemedText>
                      )}
                    </>
                  )}
                />
                {errors.profilePhoto && (
                  <ThemedText style={styles.errorText}>
                    {errors.profilePhoto.message}
                  </ThemedText>
                )}
              </View>

              <View style={styles.twoColumn}>
                <View style={styles.col}>
                  <ThemedText style={styles.label}>First Name</ThemedText>
                  <Controller
                    control={control}
                    name="firstName"
                    rules={{
                      required: "First name is required",
                      minLength: {
                        value: 2,
                        message: "First name must be at least 2 characters",
                      },
                      maxLength: {
                        value: 50,
                        message: "First name must not exceed 50 characters",
                      },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <TextInput
                        style={[
                          styles.input,
                          errors.firstName && styles.inputError,
                          { color: inputColor, backgroundColor: inputBgColor },
                        ]}
                        placeholder="First name"
                        placeholderTextColor={placeholderColor}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    )}
                  />
                  {errors.firstName && (
                    <ThemedText style={styles.errorText}>
                      {errors.firstName.message}
                    </ThemedText>
                  )}
                </View>

                <View style={styles.col}>
                  <ThemedText style={styles.label}>Last Name</ThemedText>
                  <Controller
                    control={control}
                    name="lastName"
                    rules={{
                      required: "Last name is required",
                      minLength: {
                        value: 2,
                        message: "Last name must be at least 2 characters",
                      },
                      maxLength: {
                        value: 50,
                        message: "Last name must not exceed 50 characters",
                      },
                    }}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <TextInput
                        style={[
                          styles.input,
                          errors.lastName && styles.inputError,
                          { color: inputColor, backgroundColor: inputBgColor },
                        ]}
                        placeholder="Last name"
                        placeholderTextColor={placeholderColor}
                        onBlur={onBlur}
                        onChangeText={onChange}
                        value={value}
                      />
                    )}
                  />
                  {errors.lastName && (
                    <ThemedText style={styles.errorText}>
                      {errors.lastName.message}
                    </ThemedText>
                  )}
                </View>
              </View>

              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>
                  Homepage Redirect (Optional)
                </ThemedText>
                <Controller
                  control={control}
                  name="homepageRedirect"
                  rules={{
                    pattern: {
                      value: /^(\/|https?:\/\/).*/,
                      message: "Enter a valid path (e.g. /dashboard) or URL",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.homepageRedirect && styles.inputError,
                        { color: inputColor, backgroundColor: inputBgColor },
                      ]}
                      placeholder="e.g. /dashboard (leave empty for home)"
                      placeholderTextColor={placeholderColor}
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      autoCapitalize="none"
                    />
                  )}
                />
                {errors.homepageRedirect && (
                  <ThemedText style={styles.errorText}>
                    {errors.homepageRedirect.message}
                  </ThemedText>
                )}
              </View>

              <TouchableOpacity
                style={[styles.primaryButton, { backgroundColor: primary }]}
                onPress={handleSubmit(onSubmit)}
                activeOpacity={0.85}
              >
                <ThemedText style={styles.primaryButtonText}>
                  Complete Setup
                </ThemedText>
              </TouchableOpacity>
            </View>
          </ThemedView>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingVertical: 32,
    paddingHorizontal: 20,
    justifyContent: "flex-start",
  },
  center: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
  },
  header: {
    marginBottom: 12,
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 6,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: "#888",
    textAlign: "center",
  },
  card: {
    borderRadius: 12,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    marginTop: 14,
  },
  formInner: {
    width: "100%",
  },
  fieldContainer: {
    marginBottom: 12,
  },
  twoColumn: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 8,
  },
  col: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  inputError: {
    borderColor: "#ff4444",
  },
  errorText: {
    color: "#c62828",
    fontSize: 12,
    marginTop: 6,
  },
  primaryButton: {
    backgroundColor: "#0a84ff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  imagePicker: {
    borderWidth: 2,
    borderColor: "#0a84ff",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 8,
  },
  imagePickerText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0a84ff",
  },
  photoSelected: {
    fontSize: 12,
    color: "#4caf50",
    marginBottom: 4,
    fontWeight: "500",
  },
});
