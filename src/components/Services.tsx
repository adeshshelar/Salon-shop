import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import hairService from "@/assets/service-hair.jpg";
import spaService from "@/assets/service-spa.jpg";
import nailService from "@/assets/service-nails.jpg";

const services = [
  {
    title: "Hair Styling & Cut",
    description: "Expert hair cutting, styling, and coloring services with the latest trends and techniques.",
    image: hairService,
    price: "From $80",
    features: ["Consultation", "Wash & Cut", "Styling", "Hair Treatment"]
  },
  {
    title: "Spa & Wellness",
    description: "Rejuvenating facial treatments and relaxing spa services for complete wellness.",
    image: spaService,
    price: "From $120",
    features: ["Deep Cleansing", "Anti-Aging", "Relaxation", "Skin Analysis"]
  },
  {
    title: "Nail Art & Care",
    description: "Professional manicure, pedicure, and stunning nail art designed just for you.",
    image: nailService,
    price: "From $50",
    features: ["Manicure", "Pedicure", "Nail Art", "Gel Polish"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-luxury bg-clip-text text-transparent">
            Our Premium Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Indulge in our comprehensive range of beauty and wellness services, 
            crafted to enhance your natural beauty and provide ultimate relaxation.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden shadow-elegant hover:shadow-luxury transition-all duration-300 hover:-translate-y-2 bg-card border-border">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {service.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button variant="elegant" className="w-full">
                  Book This Service
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;