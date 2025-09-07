import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-luxury bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to transform your look? Contact us today to schedule your appointment 
            or learn more about our services.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="p-8 shadow-elegant bg-card border-border">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    First Name
                  </label>
                  <Input placeholder="Your first name" className="bg-background border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Last Name
                  </label>
                  <Input placeholder="Your last name" className="bg-background border-border" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <Input type="email" placeholder="your.email@example.com" className="bg-background border-border" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone
                </label>
                <Input type="tel" placeholder="(555) 123-4567" className="bg-background border-border" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Service Interest
                </label>
                <select className="w-full p-3 border border-border rounded-md bg-background text-foreground">
                  <option>Hair Styling & Cut</option>
                  <option>Spa & Wellness</option>
                  <option>Nail Art & Care</option>
                  <option>Multiple Services</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea 
                  placeholder="Tell us about your beauty goals and preferred appointment times..."
                  rows={4}
                  className="bg-background border-border"
                />
              </div>
              
              <Button variant="luxury" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="p-6 shadow-elegant bg-card border-border">
              <h3 className="text-xl font-bold mb-4 text-foreground">Visit Our Salon</h3>
              <div className="space-y-3 text-muted-foreground">
                <p className="flex items-start">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3 mt-2" />
                  123 Beauty Boulevard<br />
                  Luxury District, LD 12345
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  (555) 123-LUXE (5893)
                </p>
                <p className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3" />
                  hello@luxesalon.com
                </p>
              </div>
            </Card>
            
            <Card className="p-6 shadow-elegant bg-card border-border">
              <h3 className="text-xl font-bold mb-4 text-foreground">Business Hours</h3>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Monday - Tuesday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Wednesday - Friday</span>
                  <span>9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>10:00 AM - 5:00 PM</span>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 shadow-elegant bg-gradient-luxury text-primary-foreground">
              <h3 className="text-xl font-bold mb-4">Ready to Book?</h3>
              <p className="mb-4">
                Call us now for immediate appointment booking or walk-ins welcome based on availability.
              </p>
              <Button variant="elegant" size="lg" className="w-full bg-cream text-warm-brown hover:bg-cream/90">
                Call Now: (555) 123-LUXE
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;