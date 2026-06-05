import { Linking, TouchableOpacity } from 'react-native';
import type { ComponentProps } from 'react';

type ExternalLinkProps = Omit<ComponentProps<typeof TouchableOpacity>, 'onPress'> & {
  href: string;
  children: React.ReactNode;
};

export function ExternalLink({ href, children, ...props }: ExternalLinkProps) {
  return (
    <TouchableOpacity
      {...props}
      onPress={() => Linking.openURL(href)}
      accessibilityRole="link"
    >
      {children}
    </TouchableOpacity>
  );
}
