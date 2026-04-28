// src/services/footernav.api.ts

export interface FooterLink {
  id: string;
  label: string;
  url: string;
  newTab: boolean | null;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface FooterData {
  columns: FooterColumn[];
  socialLinks: SocialLink[];
  bottomLegalLinks: FooterLink[];
}

// Fallback mock data based on your Payload CMS structure
const MOCK_PAYLOAD = {
  "id": 1,
  "siteFooters": [
    {
      "id": "69f0cb2616f3733e834f8b56",
      "site": "ima",
      "columns": [
        {
          "id": "69f0cb2b16f3733e834f8b57",
          "title": "Organization",
          "links": [
            { "id": "69f0cb7416f3733e834f8b5c", "label": "About", "url": "/about", "newTab": null },
            { "id": "69f0cb5716f3733e834f8b5b", "label": "Leadership", "url": "/about#leadership", "newTab": null },
            { "id": "69f0cb8616f3733e834f8b5d", "label": "Partners & Cities", "url": "/partnerships", "newTab": null },
            { "id": "69f0cba216f3733e834f8b5e", "label": "Careers", "url": "/careers", "newTab": null }
          ]
        },
        {
          "id": "69f0cb2d16f3733e834f8b58",
          "title": "Programs",
          "links": [
            { "id": "69f0cbd016f3733e834f8b63", "label": "Programs & Initiatives", "url": "/programs", "newTab": null },
            { "id": "69f0cbd116f3733e834f8b64", "label": "Awards", "url": "/awards", "newTab": null },
            { "id": "69f0cbd216f3733e834f8b65", "label": "Festival", "url": "https://festival.imanational.org", "newTab": true },
            { "id": "69f0cbd416f3733e834f8b66", "label": "Education", "url": "/education", "newTab": null }
          ]
        },
        {
          "id": "69f0cbbd16f3733e834f8b5f",
          "title": "Get Involved",
          "links": [
            { "id": "69f0cc1716f3733e834f8b67", "label": "Membership", "url": "/membership", "newTab": null },
            { "id": "69f0cc1716f3733e834f8b68", "label": "Donate", "url": "/donate", "newTab": null },
            { "id": "69f0cc1916f3733e834f8b69", "label": "Sponsorships", "url": "/sponsors", "newTab": null },
            { "id": "69f0cc1a16f3733e834f8b6a", "label": "Volunteer", "url": "/volunteer", "newTab": null }
          ]
        },
        {
          "id": "69f0cbc616f3733e834f8b60",
          "title": "Resources",
          "links": [
            { "id": "69f0cbcc16f3733e834f8b61", "label": "Museum & Archive", "url": "/museum", "newTab": null },
            { "id": "69f0cbce16f3733e834f8b62", "label": "News & Press", "url": "/news", "newTab": null },
            { "id": "69f0cc6f16f3733e834f8b6b", "label": "Media Library", "url": "/media", "newTab": null }
          ]
        }
      ],
      "socialLinks": [
        { "id": "69f0cb3016f3733e834f8b59", "platform": "facebook", "url": "https://www.facebook.com/diversifycreativity" },
        { "id": "69f0cd3416f3733e834f8b71", "platform": "instagram", "url": "https://www.instagram.com/diversifycreativity" },
        { "id": "69f0cd3616f3733e834f8b72", "platform": "tiktok", "url": "https://www.tiktok.com/diversifycreativity" },
        { "id": "69f0cd4416f3733e834f8b74", "platform": "linkedin", "url": "https://www.linkedin.com/company/diversifycreativity" },
        { "id": "69f0cd3916f3733e834f8b73", "platform": "youtube", "url": "https://www.youtube.com/@diversifycreativity" }
      ],
      "bottomLegalLinks": [
        { "id": "69f0cb3316f3733e834f8b5a", "label": "Governance & Accountability", "url": "/legal/accountability", "newTab": null },
        { "id": "69f0ccad16f3733e834f8b6c", "label": "Privacy Policy", "url": "/legal/privacy", "newTab": null },
        { "id": "69f0ccae16f3733e834f8b6d", "label": "Terms of Use", "url": "/legal/terms", "newTab": null },
        { "id": "69f0ccb016f3733e834f8b6e", "label": "Financial Transparency", "url": "/legal/reports", "newTab": null },
        { "id": "69f0ccb116f3733e834f8b6f", "label": "IRS / 501(c)(3) Information", "url": "/legal/status", "newTab": null },
        { "id": "69f0ccdb16f3733e834f8b70", "label": "Accessibility", "url": "/legal/accessibility", "newTab": null }
      ]
    }
  ]
};

export async function fetchFooterData(site: string): Promise<FooterData | null> {
  // In production, replace with your actual fetch call to Payload CMS
  // const res = await fetch(`https://your-cms.com/api/globals/footer-navigation?depth=1`);
  // const data = await res.json();
  
  // Simulated network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  
  const siteFooter = MOCK_PAYLOAD.siteFooters.find((f) => f.site === site);
  if (!siteFooter) return null;

  return {
    columns: siteFooter.columns,
    socialLinks: siteFooter.socialLinks,
    bottomLegalLinks: siteFooter.bottomLegalLinks as FooterLink[],
  };
}