import { View, type ViewProps, StyleSheet } from 'react-native';

type ThemedViewProps = ViewProps & {
  children?: React.ReactNode;
};

export function ThemedView({ style, children, ...props }: ThemedViewProps) {
  return (
    <View style={[styles.base, style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
});
