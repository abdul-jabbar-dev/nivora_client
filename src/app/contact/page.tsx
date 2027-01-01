"use client";

import { BRAND } from "@/lib/brand";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Mail, Phone, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { ENV } from "@/lib/env";

export default function ContactPage() {
  // The shop's real details come from Admin > Site Settings.
  const [settings, setSettings] = useState<Record<string, string | null>>({});
  useEffect(() => {
    fetch(`${ENV.NEXT_PUBLIC_API_URL}/site-settings`)
      .then((res) => (res.ok ? res.json() : {}))
      .then(setSettings)
      .catch(() => {});
  }, []);
  // What the admin has saved, otherwise the shop's own number.
  const { contactEmail, address } = settings;
  const contactPhone = settings.contactPhone || BRAND.phone;
  const whatsapp = settings.whatsapp || BRAND.phoneIntl;
  const whatsappNumber = whatsapp?.replace(/[^0-9]/g, "");

  // The message is sent from the visitor's own WhatsApp or email app.
  const sendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = `${form.get("message")}\n\n${form.get("firstName")} ${form.get("lastName")}\n${form.get("email")}`;
    window.open(
      whatsappNumber
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`
        : `mailto:${contactEmail}?subject=${encodeURIComponent("Message from the website")}&body=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <Container>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Contact Us</h1>
            <p className="text-muted-foreground text-lg">
              We're here to help. Reach out to us for any questions or support.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-muted/30 p-8 rounded-2xl border border-border">
                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  {contactEmail && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Email</h3>
                        <a href={`mailto:${contactEmail}`} className="font-medium hover:underline break-all">{contactEmail}</a>
                      </div>
                    </div>
                  )}
                  {contactPhone && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Phone</h3>
                        <a href={`tel:${contactPhone}`} className="font-medium hover:underline">{contactPhone}</a>
                      </div>
                    </div>
                  )}
                  {address && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Office</h3>
                        <p className="font-medium">{address}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-background p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <form className="space-y-4" onSubmit={sendMessage}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <input type="text" className="w-full h-11 px-3 rounded-md border border-input bg-background" name="firstName" placeholder="Jane" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <input type="text" className="w-full h-11 px-3 rounded-md border border-input bg-background" name="lastName" placeholder="Doe" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input type="email" className="w-full h-11 px-3 rounded-md border border-input bg-background" name="email" placeholder="jane@example.com" required />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message</label>
                  <textarea className="w-full p-3 rounded-md border border-input bg-background min-h-[120px]" name="message" placeholder="How can we help you?" required></textarea>
                </div>
                
                <Button type="submit" disabled={!whatsappNumber && !contactEmail} className="w-full h-11 mt-2">
                  {whatsappNumber ? "Send on WhatsApp" : "Send by Email"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
