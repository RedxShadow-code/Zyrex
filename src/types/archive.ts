export type PageId = 'home' | 'dossier' | 'characters' | 'services';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface IdentityCardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface FactItem {
  label: string;
  value: string;
}

export interface CharacterItem {
  id: string;
  name: string;
  subtitle: string;
  imageClass: string;
  traitLabel: string;
  traitTitle: string;
  traitDescription: string;
}

export type ServiceStatus = 'active' | 'soon';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  status: ServiceStatus;
  statusLabel: string;
}
