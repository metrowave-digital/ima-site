// @/services/headernav.api.ts

/* -------------------------------------------------------------------------- */
/* HEADER ACTIONS (BUTTONS)                         */
/* -------------------------------------------------------------------------- */
export interface HeaderButton {
  id: string;
  label: string;
  url: string;
  variant: 'primary' | 'outline' | string;
  newTab: boolean | null;
}

export interface SiteAction {
  id: string;
  site: string;
  buttons: HeaderButton[];
}

export interface HeaderActionsResponse {
  id: number;
  siteActions: SiteAction[];
  updatedAt: string;
  createdAt: string;
  globalType: string;
}

export async function fetchHeaderActions(siteId: string): Promise<HeaderButton[]> {
  try {
    const endpoint = 'https://cms.imanational.org/api/globals/header-actions?depth=2&draft=false';
    const response = await fetch(endpoint, { cache: 'no-store' });

    if (!response.ok) throw new Error(`HTTP Error! Status: ${response.status}`);

    const data: HeaderActionsResponse = await response.json();
    const siteConfig = data.siteActions?.find((action) => action.site === siteId);

    return siteConfig?.buttons || [];
  } catch (error) {
    console.error('[API] Failed to fetch Header Actions:', error);
    return []; 
  }
}

/* -------------------------------------------------------------------------- */
/* HEADER NAVIGATION (LINKS)                        */
/* -------------------------------------------------------------------------- */
export interface NavChild {
  id: string;
  label: string;
  url: string;
  newTab: boolean | null;
}

export interface NavItem {
  id: string;
  label: string;
  type: 'link' | 'dropdown' | 'mega'; // Based on your Payload schema
  url?: string;
  newTab?: boolean | null;
  children?: NavChild[];
  megaMenu?: any; // Leaving flexible for future expansion
}

export interface SiteNavigation {
  id: string;
  site: string;
  items: NavItem[];
}

export interface HeaderNavResponse {
  id: number;
  siteNavigations: SiteNavigation[];
  updatedAt: string;
  createdAt: string;
  globalType: string;
}

export async function fetchHeaderNav(siteId: string): Promise<NavItem[]> {
  try {
    const endpoint = 'https://cms.imanational.org/api/globals/header-navigation?depth=2&draft=false';
    const response = await fetch(endpoint, { cache: 'no-store' });

    if (!response.ok) throw new Error(`HTTP Error! Status: ${response.status}`);

    const data: HeaderNavResponse = await response.json();
    const siteConfig = data.siteNavigations?.find((nav) => nav.site === siteId);

    return siteConfig?.items || [];
  } catch (error) {
    console.error('[API] Failed to fetch Header Nav:', error);
    return [];
  }
}