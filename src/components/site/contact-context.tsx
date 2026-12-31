import { createContext, useContext, type ReactNode } from "react";

import { copy } from "../../content/site";

/** Contact details come from the console (storage), with the content file as
 *  the fallback so pages still render if the read fails. */
export type ContactInfo = { phone: string; email: string };

const fallback: ContactInfo = { phone: copy.en.brand.phone, email: copy.en.brand.email };

const ContactContext = createContext<ContactInfo>(fallback);

export function ContactProvider({ value, children }: { value?: ContactInfo; children: ReactNode }) {
  return <ContactContext.Provider value={value ?? fallback}>{children}</ContactContext.Provider>;
}

export function useContactInfo(): ContactInfo {
  return useContext(ContactContext);
}
