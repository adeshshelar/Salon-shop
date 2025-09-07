import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-luxury bg-clip-text text-transparent">
                About Luxe Salon
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                For over 15 years, Luxe Salon has been the premier destination for luxury beauty services. 
                Our team of experienced professionals is dedicated to providing personalized treatments 
                that enhance your natural beauty and boost your confidence.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We believe beauty is an art form, and every client deserves to feel like a masterpiece. 
                Using only the finest products and latest techniques, we create transformative experiences 
                that go beyond just looking good – we help you feel incredible.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <Card className="p-6 text-center bg-card border-border shadow-elegant">
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-muted-foreground">Years Experience</div>
                </Card>
                <Card className="p-6 text-center bg-card border-border shadow-elegant">
                  <div className="text-3xl font-bold text-primary mb-2">5000+</div>
                  <div className="text-muted-foreground">Happy Clients</div>
                </Card>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-luxury p-8 rounded-3xl shadow-luxury">
                <h3 className="text-2xl font-bold text-primary-foreground mb-6">
                  Why Choose Luxe Salon?
                </h3>
                <ul className="space-y-4 text-primary-foreground">
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-cream rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <div>
                      <strong>Expert Stylists:</strong> Our certified professionals stay updated with the latest trends and techniques.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-cream rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <div>
                      <strong>Premium Products:</strong> We use only high-quality, professional-grade products for best results.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-cream rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <div>
                      <strong>Personalized Service:</strong> Every treatment is customized to your unique needs and preferences.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-cream rounded-full flex items-center justify-center mr-3 mt-0.5">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                    <div>
                      <strong>Relaxing Atmosphere:</strong> Enjoy a peaceful, luxurious environment designed for your comfort.
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;