import { Text, type TextProps, StyleSheet } from 'react-native';

type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'subtitle' | 'link' | 'muted';
};

export function ThemedText({ type = 'default', style, ...props }: ThemedTextProps) {
  return (
    <Text
      style={[
        styles.default,
        type === 'title' && styles.title,
        type === 'subtitle' && styles.subtitle,
        type === 'link' && styles.link,
        type === 'muted' && styles.muted,
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    color: '#111827',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
  },
  link: {
    fontSize: 16,
    color: '#4F46E5',
    textDecorationLine: 'underline',
  },
  muted: {
    fontSize: 14,
    color: '#6B7280',
  },
});
