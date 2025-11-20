export interface FeatureProps {
  title: string;
  description: string;
  image?: string;
  align?: 'left' | 'right';
  color?: string;
}

export interface NavItem {
  label: string;
  href: string;
}
