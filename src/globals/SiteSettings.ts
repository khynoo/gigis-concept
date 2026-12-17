import type { GlobalConfig } from "payload";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site Settings",
  admin: {
    group: "Settings",
    description: "Your core business settings. Changes here update across the entire website. TABS: General (business name, email, phone), Social (Instagram, TikTok, Facebook links), Pricing (deposit percentage), Theme (brand colors), SEO (Google settings). TIP: Make sure your contact email and phone are correct. These show on every page.",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "General",
          fields: [
            { name: "siteName", type: "text", defaultValue: "Gigi's Concept", admin: { description: "Your business name — shown in the browser tab and across the site" } },
            { name: "tagline", type: "text", defaultValue: "Content Creation & Luxury Photo Booth", admin: { description: "A short tagline that appears under your business name" } },
            { name: "contactEmail", type: "email", defaultValue: "hello@gigisconceptstudio.com", admin: { description: "Your main business email — shown on the website and used for notifications" } },
            { name: "phone", type: "text", admin: { description: "Your business phone number, if you want it displayed on the site" } },
          ],
        },
        {
          label: "Social",
          fields: [
            { name: "instagramUrl", type: "text", admin: { description: "Full URL to your Instagram profile (e.g. https://www.instagram.com/gigisconcept.studio/)" } },
            { name: "instagramHandle", type: "text", admin: { description: "Your Instagram handle without @ (e.g. gigisconcept.studio). Used for the embedded Instagram feed on your gallery page." } },
            { name: "instagramWidgetId", type: "text", admin: { description: "Optional: paste your Elfsight widget ID here for an auto-updating Instagram feed. Get one free at elfsight.com — no credit card needed. It looks like 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'" } },
            { name: "facebookUrl", type: "text", admin: { description: "Full URL to your Facebook page" } },
            { name: "tiktokUrl", type: "text", admin: { description: "Full URL to your TikTok profile" } },
            { name: "showInstagramFeed", type: "checkbox", defaultValue: true, admin: { description: "Show the Instagram feed on your Gallery page" } },
          ],
        },
        {
          label: "Pricing",
          fields: [
            { name: "boothRatePerHour", type: "number", defaultValue: 150, admin: { description: "Photo booth hourly rate in dollars — used for quote calculations" } },
            { name: "basicRatePerHour", type: "number", defaultValue: 50, admin: { description: "Basic content creation hourly rate in dollars" } },
            { name: "storytellerPrice", type: "number", defaultValue: 450, admin: { description: "Storyteller package price in dollars" } },
            { name: "shortEditPrice", type: "number", defaultValue: 30, admin: { description: "Price per short-form edit in dollars" } },
            { name: "longEditPrice", type: "number", defaultValue: 40, admin: { description: "Price per long-form edit in dollars" } },
          ],
        },
        {
          label: "Theme",
          fields: [
            { name: "primaryColor", type: "text", defaultValue: "#3A2D28", admin: { description: "Main brand color used for text and buttons (hex code like '#3A2D28')" } },
            { name: "accentColor", type: "text", defaultValue: "#76220B", admin: { description: "Accent color for highlights and hover effects (hex code)" } },
            { name: "backgroundColor", type: "text", defaultValue: "#F8F5F1", admin: { description: "Background color for the site (hex code)" } },
          ],
        },
        {
          label: "Display",
          fields: [
            { name: "showHomeGallery", type: "checkbox", defaultValue: true, admin: { description: "Show the gallery section on your Home page. Uncheck to hide it." } },
            { name: "showGalleryPage", type: "checkbox", defaultValue: true, admin: { description: "Show the photo gallery on your Gallery page. Uncheck to hide it (the Instagram feed and private client access still show)." } },
          ],
        },
        {
          label: "SEO",
          fields: [
            { name: "defaultMetaTitle", type: "text", defaultValue: "Gigi's Concept | Content Creation & Luxury Photo Booth — Dallas TX", admin: { description: "Default page title for search engines — shows in Google results" } },
            { name: "defaultMetaDescription", type: "textarea", defaultValue: "Editorial content and a timeless photo-booth experience in Dallas, Texas. Quietly crafted, beautifully delivered.", admin: { description: "Default description for search engines — shows under the title in Google results" } },
            { name: "googleVerification", type: "text", admin: { description: "Google Search Console verification code — paste the content value from Google here" } },
          ],
        },
      ],
    },
  ],
};
