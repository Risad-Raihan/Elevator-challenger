import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Building2, Wrench, Zap, Shield, Users, Award, Phone, Mail, MapPin } from "lucide-react"
import Reveal from "@/components/Reveal"
import Counter from "@/components/Counter"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg fixed w-full top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/new_logo.jpeg" alt="Challenger Elevator logo" className="h-8 w-8 rounded" />
              <span className="text-2xl font-bold font-[family-name:var(--font-playfair)]">Challenger Elevator</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="nav-link-underline">
                Home
              </a>
              <a href="#about" className="nav-link-underline">
                About
              </a>
              <a href="#products" className="nav-link-underline">
                Products
              </a>
              <a href="#services" className="nav-link-underline">
                Services
              </a>
              <a href="#designer" className="nav-link-underline">
                Lift Designer
              </a>
              <a href="#contact" className="nav-link-underline">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="/company-video.mp4" type="video/mp4" />
            {/* Fallback for browsers that don't support video */}
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: "url('/modern-corporate-elevator.png')",
              }}
            ></div>
          </video>
        </div>

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Centered content */}
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <Reveal>
            <h1 className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-playfair)] mb-6 leading-tight">
              Elevating Excellence in Vertical Transportation
            </h1>
          </Reveal>
          <Reveal delayMs={120}>
            <p className="text-xl md:text-2xl mb-8 font-[family-name:var(--font-source-sans)] leading-relaxed">
              Trusted by Fortune 500 companies worldwide for premium elevator solutions, maintenance, and modernization
              services.
            </p>
          </Reveal>
          <Reveal delayMs={240}>
            <Button size="lg" className="bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90 text-white text-lg px-8 py-4 shadow-lg shadow-primary/20">
              Get Your Quote Today
            </Button>
          </Reveal>
        </div>
      </section>


      {/* Trusted by Leaders Section */}
      <section className="py-16 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-foreground mb-4">
              Trusted by Leaders
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
            <p className="text-xl text-muted-foreground">Industry leaders who trust our elevator solutions</p>
          </div>

          {/* Animated logo carousel */}
          <div className="relative group">
            <div className="flex animate-scroll group-hover:[animation-play-state:paused] space-x-16 items-center">
              {/* Logos */}
              <div className="flex space-x-16 items-center min-w-max">
                <img src="/brac.png" alt="BRAC Logo" className="h-16 object-contain" />
                <img src="/army.png" alt="Bangladesh Army Logo" className="h-16 object-contain" />
                <img src="/hatil.png" alt="Hatil Logo" className="h-16 object-contain" />
                <img src="/railway.png" alt="Bangladesh Railway Logo" className="h-16 object-contain" />
                <img src="/DU.png" alt="Dhaka University Logo" className="h-16 object-contain" />
                <img src="/niloy.png" alt="Niloy Motors Logo" className="h-16 object-contain" />
              </div>
              {/* Duplicate for seamless loop */}
              <div className="flex space-x-16 items-center min-w-max">
                <img src="/brac.png" alt="BRAC Logo" className="h-16 object-contain" />
                <img src="/army.png" alt="Bangladesh Army Logo" className="h-16 object-contain" />
                <img src="/hatil.png" alt="Hatil Logo" className="h-16 object-contain" />
                <img src="/railway.png" alt="Bangladesh Railway Logo" className="h-16 object-contain" />
                <img src="/DU.png" alt="Dhaka University Logo" className="h-16 object-contain" />
                <img src="/niloy.png" alt="Niloy Motors Logo" className="h-16 object-contain" />
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* About Us Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-primary/15 via-accent/10 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden shadow-xl ring-1 ring-border">
                <img
                  src="/lift2.jpg"
                  alt="Challenger Elevator office and installations"
                  className="h-full w-full object-cover"
                />
                
              </div>
            </div>
            <div className="lg:col-span-7">
              <Card className="border border-border/60 shadow-sm neon-glow">
                <CardHeader>
                  <CardTitle className="text-4xl font-[family-name:var(--font-playfair)]">About Challenger Elevator</CardTitle>
                  <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full mt-2"></div>
                </CardHeader>
                <CardContent className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    <strong>Challenger Elevator and Escalator Limited</strong> is one of the largest and one of the oldest
                    elevator companies in Bangladesh. We are the sole agent of IGV elevators from Italy, having served as
                    their exclusive representative in Bangladesh for more than 30 years, establishing ourselves as pioneers
                    and veterans of this industry.
                  </p>
                  <p>
                    Being in this industry for over three decades has allowed us to build a notable portfolio of diversified
                    buyers with huge demand for a variety of lifts and escalators. Our extensive experience spans across all
                    sectors of the market.
                  </p>
                  <p>
                    We have sold a significant number of elevators throughout Bangladesh, and these lifts are maintained by
                    our sound and qualified technical team. Every prominent project in Bangladesh - whether in the
                    government, semi-government, or private sector - consists of a significant number of lifts from our
                    company.
                  </p>
                  <div className="pt-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <Card className="border border-border/60 bg-gradient-to-br from-primary/5 to-accent/5">
                        <CardContent className="py-6 text-center">
                          <Counter to={30} suffix="+" className="text-3xl font-bold font-[family-name:var(--font-playfair)]" />
                          <div className="text-xs sm:text-sm text-muted-foreground">Years of Excellence</div>
                        </CardContent>
                      </Card>
                      <Card className="border border-border/60 bg-gradient-to-br from-primary/5 to-accent/5">
                        <CardContent className="py-6 text-center">
                          <Counter to={1000} suffix="+" className="text-3xl font-bold font-[family-name:var(--font-playfair)]" />
                          <div className="text-xs sm:text-sm text-muted-foreground">Elevators Installed</div>
                        </CardContent>
                      </Card>
                      <Card className="border border-border/60 bg-gradient-to-br from-primary/5 to-accent/5">
                        <CardContent className="py-6 text-center">
                          <Counter to={3} className="text-3xl font-bold font-[family-name:var(--font-playfair)]" />
                          <div className="text-xs sm:text-sm text-muted-foreground">Regional Offices</div>
                        </CardContent>
                      </Card>
                      <Card className="border border-border/60 bg-gradient-to-br from-primary/5 to-accent/5">
                        <CardContent className="py-6 text-center">
                          <Counter to={99.9} decimals={1} suffix="%" className="text-3xl font-bold font-[family-name:var(--font-playfair)]" />
                          <div className="text-xs sm:text-sm text-muted-foreground">Uptime Guarantee</div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Services Overview */}
      <section id="services" className="py-20 relative" style={{backgroundImage: "url('/new_bg.jpg')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
              Comprehensive Elevator Solutions
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              From installation to modernization, we provide end-to-end elevator services that meet the highest industry
              standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Reveal>
              <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all neon-glow bg-white/10 border-white/20 text-white">>
                <CardHeader>
                  <Building2 className="h-12 w-12 text-white mb-4" />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">New Installation</CardTitle>
                  <CardDescription className="text-white/80">
                    State-of-the-art elevator systems designed for modern commercial buildings
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={80}>
              <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all neon-glow bg-white/10 border-white/20 text-white">>
                <CardHeader>
                  <Wrench className="h-12 w-12 text-white mb-4" />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Maintenance & Repair</CardTitle>
                  <CardDescription className="text-white/80">24/7 maintenance services ensuring optimal performance and safety</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={160}>
              <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all neon-glow bg-white/10 border-white/20 text-white">>
                <CardHeader>
                  <Zap className="h-12 w-12 text-white mb-4" />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Modernization</CardTitle>
                  <CardDescription className="text-white/80">
                    Upgrade existing elevators with cutting-edge technology and efficiency
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={240}>
              <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all neon-glow bg-white/10 border-white/20 text-white">>
                <CardHeader>
                  <Shield className="h-12 w-12 text-white mb-4" />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Safety Inspections</CardTitle>
                  <CardDescription className="text-white/80">Comprehensive safety audits and compliance certifications</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={320}>
              <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all neon-glow bg-white/10 border-white/20 text-white">>
                <CardHeader>
                  <Users className="h-12 w-12 text-white mb-4" />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Consulting Services</CardTitle>
                  <CardDescription className="text-white/80">Expert guidance on elevator planning and building integration</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={400}>
              <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all neon-glow bg-white/10 border-white/20 text-white">>
                <CardHeader>
                  <Award className="h-12 w-12 text-white mb-4" />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Emergency Response</CardTitle>
                  <CardDescription className="text-white/80">Rapid response team available 24/7 for emergency situations</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>





      {/* Regional Offices Section */}
      <section className="py-20 bg-gradient-to-br from-accent/10 via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-foreground mb-4">
              Our Regional Presence
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Serving Bangladesh with our main office in Dhaka and regional offices in key cities
            </p>
          </div>

          <Tabs defaultValue="dhaka" className="max-w-5xl mx-auto">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="dhaka">Dhaka</TabsTrigger>
              <TabsTrigger value="chattogram">Chattogram</TabsTrigger>
              <TabsTrigger value="sylhet">Sylhet</TabsTrigger>
            </TabsList>

            <TabsContent value="dhaka" className="mt-8 opacity-0 data-[state=active]:opacity-100 transition-opacity duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="h-full neon-glow">
                  <CardHeader>
                    <CardTitle className="font-[family-name:var(--font-playfair)]">Dhaka - Head Office</CardTitle>
                    <CardDescription>Main operations center with full service capabilities</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div className="text-muted-foreground">
                      <p>
                        As our head office, Dhaka coordinates nationwide operations, customer service, and technical
                        support.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div>Bashati Aristocrats (2nd Floor)</div>
                          <div>Plot: 06, Block: SW(H), Gulshan Avenue</div>
                          <div>Gulshan-1, Dhaka-1212, Bangladesh</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div>+880 1766-110639</div>
                          <div>+880 1766-110644</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <a href="mailto:ceel@bol-online.com" className="hover:underline">ceel@bol-online.com</a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-2">
                    <iframe
                      title="Dhaka Head Office Map"
                      src={`https://www.google.com/maps?q=${encodeURIComponent("Bashati Aristocrats, Gulshan Avenue, Dhaka 1212")}&output=embed`}
                      className="w-full h-[320px] rounded-md"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="chattogram" className="mt-8 opacity-0 data-[state=active]:opacity-100 transition-opacity duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="h-full neon-glow">
                  <CardHeader>
                    <CardTitle className="font-[family-name:var(--font-playfair)]">Our Chattogram Office</CardTitle>
                    <CardDescription>Serving the port city and surrounding areas since 2003</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div className="text-muted-foreground">
                      <p>
                        We have launched our branch office at Chittagong having location at our own office space at AR Tower
                        (1st Floor), Agrabad Access Road, Chittagong in 2003 & have been providing full fledged service from
                        our Chittagong office having complete and highly experienced team of technical staffs. We have sold
                        more than 100 lifts in Chittagong & Cox’sbazar & most of them are being maintained by us.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div>A.R Tower (1st floor)</div>
                          <div>Agrabad Access Road, Chattogram</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div>+880 1329-693757</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-primary mt-0.5" />
                        <div className="space-y-1">
                          <a href="mailto:ceelctg@gmail.com" className="block hover:underline">ceelctg@gmail.com</a>
                          <a href="mailto:ctg@challengerelevator.com.bd" className="block hover:underline">ctg@challengerelevator.com.bd</a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-2">
                    <iframe
                      title="Chattogram Office Map"
                      src={`https://www.google.com/maps?q=${encodeURIComponent("A.R Tower, Agrabad Access Road, Chattogram")}&output=embed`}
                      className="w-full h-[320px] rounded-md"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="sylhet" className="mt-8 opacity-0 data-[state=active]:opacity-100 transition-opacity duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="h-full neon-glow">
                  <CardHeader>
                    <CardTitle className="font-[family-name:var(--font-playfair)]">Our Sylhet Office</CardTitle>
                    <CardDescription>Serving Sylhet since 2002 with a dedicated technical team</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div className="text-muted-foreground">
                      <p>
                        We have launched our branch office at Sylhet having location at office space Garden Tower # 3 (1st
                        Floor), Shahjalal Bridge Link Road Uposhor, Sylhet-3100 in 2002 & have been providing full fledged
                        service from our Sylhet office having complete and highly experienced team of technical staffs. We
                        have sold more than 100 lifts in Sylhet & most of them are high rise building & are being maintained
                        by us.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div>Garden Tower, Tower no # 03 (1st floor)</div>
                          <div>Shahjalal Bridge, Link Road (North) UpoShahar, Sylhet</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <div>+80 1329-693754</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-primary mt-0.5" />
                        <div className="space-y-1">
                          <a href="mailto:ceelsylhet@gmail.com" className="block hover:underline">ceelsylhet@gmail.com</a>
                          <a href="mailto:syl@challengerelevator.com.bd" className="block hover:underline">syl@challengerelevator.com.bd</a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-2">
                    <iframe
                      title="Sylhet Office Map"
                      src={`https://www.google.com/maps?q=${encodeURIComponent("Garden Tower, Uposhor, Sylhet 3100")}&output=embed`}
                      className="w-full h-[320px] rounded-md"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      

      {/* Client Portfolio */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-foreground mb-4">
              Trusted by Industry Leaders
            </h2>
            <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We've successfully completed projects for some of the world's most prestigious companies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Reveal>
              <Card>
                <CardHeader>
                  <img
                    src="/modern-glass-office.png"
                    alt="Corporate Tower Project"
                    className="w-full h-48 object-cover rounded-t-lg transition-transform duration-500 will-change-transform hover:scale-105"
                  />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Global Financial Tower</CardTitle>
                  <CardDescription>
                    48-floor installation with high-speed elevators for a Fortune 100 financial institution
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={120}>
              <Card>
                <CardHeader>
                  <img
                    src="/luxury-hotel-lobby-elevators.png"
                    alt="Luxury Hotel Project"
                    className="w-full h-48 object-cover rounded-t-lg transition-transform duration-500 will-change-transform hover:scale-105"
                  />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Premium Hotel Chain</CardTitle>
                  <CardDescription>Modernization of 12 elevators across multiple luxury hotel properties</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>

            <Reveal delayMs={240}>
              <Card>
                <CardHeader>
                  <img
                    src="/modern-hospital.png"
                    alt="Medical Center Project"
                    className="w-full h-48 object-cover rounded-t-lg transition-transform duration-500 will-change-transform hover:scale-105"
                  />
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Medical Center Complex</CardTitle>
                  <CardDescription>
                    Specialized medical elevators with advanced safety features for patient transport
                  </CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 bg-gradient-to-b from-primary/5 via-background to-accent/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold font-[family-name:var(--font-playfair)] text-foreground mb-4">
                Ready to Elevate Your Building?
              </h2>
              <div className="h-1.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
              <p className="text-xl text-muted-foreground">
                Contact our experts today for a consultation and custom quote
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-playfair)] mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <div>+880 1766-110639</div>
                      <div>+880 1766-110644</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span>ceel@bol-online.com</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <span>
                      Bashati Aristocrats (2nd Floor), Plot: 06, Block: SW(H), Gulshan Avenue, Gulshan-1, Dhaka-1212
                      Bangladesh
                    </span>
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="font-[family-name:var(--font-playfair)]">Request a Quote</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" placeholder="Your name" />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="your@email.com" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" placeholder="(555) 123-4567" />
                  </div>
                  <div>
                    <Label htmlFor="project-type">Project Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="installation">New Installation</SelectItem>
                        <SelectItem value="maintenance">Maintenance Contract</SelectItem>
                        <SelectItem value="modernization">Modernization</SelectItem>
                        <SelectItem value="consultation">Consultation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="message">Project Details</Label>
                    <Textarea id="message" placeholder="Tell us about your project..." rows={4} />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white shadow-md shadow-primary/20">Send Request</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/new_logo.jpeg" alt="Challenger Elevator logo" className="h-6 w-6 rounded" />
                <span className="text-xl font-bold font-[family-name:var(--font-playfair)]">Challenger Elevator</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Leading the industry in vertical transportation solutions for over 25 years.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 font-[family-name:var(--font-playfair)]">Services</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Installation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Maintenance
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Modernization
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Safety Inspections
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 font-[family-name:var(--font-playfair)]">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    News
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 font-[family-name:var(--font-playfair)]">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-muted mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Challenger Elevator. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
