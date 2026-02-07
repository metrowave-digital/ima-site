// src/app/components/system/Header/useAnnouncement.ts

import { getActiveCampaign } from '../../config/campaignContext';

export function getActiveAnnouncement() {
  const campaign = getActiveCampaign();
  return campaign.announcement ?? null;
}