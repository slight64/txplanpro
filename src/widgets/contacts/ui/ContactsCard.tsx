import { MapPin, Mail, Phone, Instagram, Facebook } from "lucide-react";

function ContactsCard() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Contacts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-1">
          <div className="font-medium">Address</div>
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4" />
            <span>129 - 131 Mar St London E8 3RH</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4" />
            <a href="mailto:info@txplanpro.pro" className="hover:underline">
              info@txplanpro.pro
            </a>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4" />
            <a href="tel:+44123456789" className="hover:underline">
              (+44)123456789
            </a>
          </div>
        </div>
        <div className="space-y-2">
          <div className="font-medium">Social Media</div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full border p-2 hover:bg-muted"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="rounded-full border p-2 hover:bg-muted"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
