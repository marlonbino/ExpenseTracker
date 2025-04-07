import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image } from 'react-native';
import { COLORS, FONTS, SPACING } from '../constants/theme';
import Button from '../components/Button';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Image source={require('../assets/images/welcome.png')} style={styles.image} />
      <Text style={[FONTS.title, styles.title]}>Welcome to Expense Tracker</Text>
      <Text style={[FONTS.subtitle, styles.subtitle]}>Manage your expenses effortlessly</Text>
      <View style={styles.buttonContainer}>
        <Button
          title="Sign In"
          onPress={() => navigation.navigate('SignIn')}
          style={styles.signInButton}
          accessibilityLabel="Sign In button"
          accessibilityHint="Navigate to Sign In screen"
        />
        <Button
          title="Sign Up"
          onPress={() => navigation.navigate('SignUp')}
          style={styles.signUpButton}
          accessibilityLabel="Sign Up button"
          accessibilityHint="Navigate to Sign Up screen"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.large,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: SPACING.medium,
    resizeMode: 'contain',
  },
  title: {
    color: COLORS.text,
    marginBottom: SPACING.small,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: SPACING.large,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '80%',
    gap: SPACING.medium,
    flexDirection: 'column',
  },
  signInButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.small,
  },
  signUpButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: SPACING.small,
  },
});