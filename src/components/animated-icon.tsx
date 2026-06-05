import { StyleSheet, View } from 'react-native';
import { type IconProps } from './ui/icon';

type AnimatedIconProps = IconProps & {
  focused?: boolean;
};

export function AnimatedIcon({ size = 24, color, focused }: AnimatedIconProps) {
  return (
    <View style={[styles.container, focused && styles.focused]}>
      {/* Icon placeholder — ganti dengan ikon sesuai kebutuhan */}
      <View style={[styles.icon, { width: size, height: size, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  focused: {
    opacity: 1,
  },
  icon: {
    borderRadius: 4,
    opacity: 0.8,
  },
});
