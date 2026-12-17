import type { CollectionConfig, Where } from "payload";

export const GalleryImages: CollectionConfig = {
  slug: "gallery-images",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "collectionName", "eventDate"],
    group: "Website",
    description: "Client gallery photos and videos organized by event. HOW TO USE: 1) Click 'Create New'. 2) Upload the image/video, give it a title, and enter the Collection Name (e.g. 'Smith Wedding 2026') to group photos together. 3) Set Category: 'Public' for your portfolio, 'Password Protected' for client galleries (enter a password), or 'Private' for internal use. 4) Add the client's name and email for password-protected galleries. 5) Share the gallery link with clients. TIP: All photos with the same Collection Name appear together.",
    components: {
      beforeList: ["@/components/admin/InstructionsBox#InstructionsBox"],
    },
  },
  access: {
    // Logged-in admins see everything. Visitors only see public, non-hidden photos.
    // (The site's own pages load galleries on the server and are not affected.)
    read: ({ req: { user } }) => {
      if (user) return true;
      const publicOnly: Where = {
        and: [
          { category: { equals: "public" } },
          { hidden: { not_equals: true } },
        ],
      };
      return publicOnly;
    },
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      admin: { description: "A title for this image or video (e.g. 'Smith Wedding - First Dance')" },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
      admin: {
        components: { afterInput: ["@/components/admin/AIImageButton#AIImageButton"] },
        description: "Upload a photo or video here. Drag and drop works! Supports JPG, PNG, MP4, MOV, and more.",
      },
    },
    {
      name: "collectionName",
      type: "text",
      admin: { description: "Group images into a collection (e.g. 'Smith Wedding 2026', 'Johnson Birthday'). Images with the same collection name are grouped together." },
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Public", value: "public" },
        { label: "Password Protected", value: "password" },
        { label: "Private (Client Only)", value: "private" },
      ],
      defaultValue: "public",
      admin: { description: "Public = anyone can see. Password = visitors need a code you share. Private = only that client through their portal." },
    },
    {
      name: "password",
      type: "text",
      access: { read: ({ req: { user } }) => Boolean(user) },
      admin: {
        condition: (data) => data?.category === "password",
        description: "The password visitors enter to view this collection. Share this with your client.",
      },
    },
    {
      name: "clientName",
      type: "text",
      access: { read: ({ req: { user } }) => Boolean(user) },
      admin: {
        condition: (data) => data?.category === "private" || data?.category === "password",
        description: "Client's name — helps you find their gallery in the list",
      },
    },
    {
      name: "clientEmail",
      type: "email",
      access: { read: ({ req: { user } }) => Boolean(user) },
      admin: {
        condition: (data) => data?.category === "private" || data?.category === "password",
        description: "Client's email — used to send them the gallery link",
      },
    },
    {
      name: "eventDate",
      type: "date",
      admin: {
        date: { pickerAppearance: "dayOnly" },
        description: "When was this photo/video taken?",
      },
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
      admin: { description: "Controls display order — lower numbers appear first" },
    },
    {
      name: "hidden",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Check to hide this photo from the public gallery. To hide a whole collection, check this on every photo in that collection." },
    },
  ],
};
