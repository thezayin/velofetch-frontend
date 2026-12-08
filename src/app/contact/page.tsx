import type { Metadata } from "next";
import { ContactPageScreen } from "@/presentation/contact/components/ContactPageScreen";

export const metadata: Metadata = {
  title: "Contact & DMCA — VeloFetch",
  description: "Contact VeloFetch support, GDPR privacy desk, or submit a DMCA notice.",
};

export default function ContactPage() {
  return <ContactPageScreen />;
}
