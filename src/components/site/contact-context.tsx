import { createContext, useContext, type ReactNode } from "react";

import { copy } from "../../content/site";

/** Contact details come from the console (storage), with the content file as
 *  the fallback so pages still render if the read fails. */
export type ContactInfo = { phone: string; email: string; address: string; addressAr: string };

const fallback: ContactInfo = {
  phone: copy.en.brand.phone,
  email: copy.en.brand.email,
  address: copy.en.brand.city,
  addressAr: copy.ar.brand.city,
};

const ContactContext = createContext<ContactInfo>(fallback);

export function ContactProvider({ value, children }: { value?: ContactInfo; children: ReactNode }) {
  return <ContactContext.Provider value={value ?? fallback}>{children}</ContactContext.Provider>;
}

export function useContactInfo(): ContactInfo {
  return useContext(ContactContext);
}
