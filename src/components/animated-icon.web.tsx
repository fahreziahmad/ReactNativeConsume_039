// Versi web dari AnimatedIcon menggunakan CSS module
import styles from './animated-icon.module.css';

type AnimatedIconProps = {
  size?: number;
  color?: string;
  focused?: boolean;
};

export function AnimatedIcon({ size = 24, color = '#000', focused }: AnimatedIconProps) {
  return (
    <span
      className={styles.animatedIcon}
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        display: 'inline-block',
        borderRadius: 4,
        opacity: focused ? 1 : 0.7,
      }}
    />
  );
}
