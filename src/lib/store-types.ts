/** Types shared by both storage implementations (filesystem on Node, D1 on
 *  Cloudflare). The two stores must expose exactly this surface. */

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  interest: string;
  message: string;
};

export type StoredEnquiry = Enquiry & {
  id: string;
  createdAt: string;
};

export type SiteSettings = {
  phone: string;
  email: string;
  updatedAt: string | null;
};

export type StoreApi = {
  saveEnquiry: (row: Enquiry) => Promise<string>;
  listEnquiries: (limit?: number) => Promise<StoredEnquiry[]>;
  getSettings: () => Promise<SiteSettings>;
  updateSettings: (patch: Partial<Pick<SiteSettings, "phone" | "email">>) => Promise<SiteSettings>;
};
