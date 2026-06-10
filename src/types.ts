export interface NavItem {
  id: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: {
    title: string;
    description: string;
    iconName?: string;
  }[];
}

export interface PartnerLogo {
  name: string;
  svgPath: string;
  width?: string;
}

export interface IntegrationApp {
  name: string;
  iconName: string;
  category: 'mcp' | 'integration';
  status: 'live' | 'upcoming' | 'development';
  description: string;
}
