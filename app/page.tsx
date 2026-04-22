"use client";

import Image from "next/image";
import { siteContent } from "@/lib/siteContent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { MapPin, Clock, Mail, Phone, Facebook, Instagram, MessageCircle } from "lucide-react";
import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ['latin'] });

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={siteContent.hero.backgroundImage}
            alt="Nana Coffee"
            fill
            className="object-cover brightness-75"
            priority
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className={`${playfair.className} text-5xl md:text-7xl lg:text-8xl font-bold mb-6 drop-shadow-lg`}>
            {siteContent.hero.title}
          </h1>
          <p className={`${playfair.className} text-2xl md:text-4xl mb-4 drop-shadow-md italic`}>
            {siteContent.hero.subtitle}
          </p>
          <p className="text-lg md:text-xl mb-8 drop-shadow-md max-w-2xl mx-auto">
            {siteContent.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white text-lg px-8 py-6">
              {siteContent.hero.cta}
            </Button>
            <Button size="lg" variant="outline" className="bg-white/90 hover:bg-white text-amber-900 text-lg px-8 py-6 border-2">
              {siteContent.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>

      {/* Menu Highlights Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`${playfair.className} text-4xl md:text-5xl font-bold text-amber-900 mb-4`}>
              {siteContent.menu.title}
            </h2>
            <p className="text-xl text-amber-700">
              {siteContent.menu.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.menu.items.map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-amber-200">
                <div className="relative h-64 w-full">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className={`${playfair.className} text-2xl text-amber-900`}>
                      {item.name}
                    </CardTitle>
                    <span className="text-xl font-bold text-amber-600">{item.price}</span>
                  </div>
                  <CardDescription className="text-base text-gray-700 mt-2">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                {item.allergens.length > 0 && (
                  <CardFooter>
                    <div className="flex gap-2 flex-wrap">
                      {item.allergens.map((allergen, i) => (
                        <Badge key={i} variant="secondary" className="bg-amber-100 text-amber-800">
                          Contains {allergen}
                        </Badge>
                      ))}
                    </div>
                  </CardFooter>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`${playfair.className} text-4xl md:text-5xl font-bold text-amber-900 mb-4`}>
              {siteContent.about.title}
            </h2>
            <p className="text-xl text-amber-700">
              {siteContent.about.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src={siteContent.about.image}
                alt="About Nana Coffee"
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                {siteContent.about.story}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {siteContent.about.philosophy}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {siteContent.about.atmosphere}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`${playfair.className} text-4xl md:text-5xl font-bold text-amber-900 mb-4`}>
              {siteContent.gallery.title}
            </h2>
            <p className="text-xl text-amber-700">
              {siteContent.gallery.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {siteContent.gallery.images.map((image, index) => (
              <div
                key={index}
                className={`relative overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 ${
                  index === 0 || index === 5 ? 'md:row-span-2 h-[400px]' : 'h-[250px]'
                }`}
              >
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section className="py-20 px-4 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`${playfair.className} text-4xl md:text-5xl font-bold text-amber-900 mb-4`}>
              {siteContent.location.title}
            </h2>
            <p className="text-xl text-amber-700">
              {siteContent.location.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-amber-600 mt-1" />
                  <div>
                    <h3 className="font-bold text-xl text-amber-900 mb-2">Address</h3>
                    <p className="text-gray-700">{siteContent.location.address}</p>
                    <p className="text-gray-600 mt-2">{siteContent.location.description}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-8">
                <div className="flex items-start gap-3 mb-6">
                  <Clock className="w-6 h-6 text-amber-600 mt-1" />
                  <h3 className="font-bold text-xl text-amber-900">Opening Hours</h3>
                </div>
                <Table>
                  <TableBody>
                    {siteContent.location.hours.map((hour, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium text-amber-900">{hour.day}</TableCell>
                        <TableCell className="text-right text-gray-700">{hour.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            <div className="relative h-[600px] rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={siteContent.location.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nana Coffee Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Reservation CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`${playfair.className} text-4xl md:text-5xl font-bold mb-6`}>
            {siteContent.reservation.title}
          </h2>
          <p className="text-xl md:text-2xl mb-4 opacity-95">
            {siteContent.reservation.subtitle}
          </p>
          <p className="text-lg mb-10 opacity-90 max-w-2xl mx-auto">
            {siteContent.reservation.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-amber-900 hover:bg-amber-50 text-lg px-8 py-6">
              {siteContent.reservation.ctaPrimary}
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6">
              {siteContent.reservation.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`${playfair.className} text-4xl md:text-5xl font-bold text-amber-900 mb-4`}>
              {siteContent.contact.title}
            </h2>
            <p className="text-xl text-amber-700 mb-2">
              {siteContent.contact.subtitle}
            </p>
            <p className="text-gray-600">
              {siteContent.contact.description}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <a href={`mailto:${siteContent.contact.email}`} className="text-lg font-medium text-amber-900 hover:text-amber-700">
                    {siteContent.contact.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Phone</p>
                  <a href={`tel:${siteContent.contact.phone}`} className="text-lg font-medium text-amber-900 hover:text-amber-700">
                    {siteContent.contact.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="text-lg font-medium text-amber-900">
                    {siteContent.location.address}
                  </p>
                </div>
              </div>
            </div>
            <form 
              action={`mailto:${siteContent.contact.email}`}
              method="POST"
              encType="text/plain"
              className="space-y-4"
            >
              <div>
                <Label htmlFor="name" className="text-amber-900">Name</Label>
                <Input 
                  id="name" 
                  name="name" 
                  placeholder="Your name" 
                  required 
                  className="mt-1 border-amber-200 focus:border-amber-400"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-amber-900">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  placeholder="your@email.com" 
                  required 
                  className="mt-1 border-amber-200 focus:border-amber-400"
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-amber-900">Message</Label>
                <Textarea 
                  id="message" 
                  name="message" 
                  placeholder="Tell us what's on your mind..." 
                  rows={5} 
                  required 
                  className="mt-1 border-amber-200 focus:border-amber-400"
                />
              </div>
              <Button type="submit" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className={`${playfair.className} text-3xl font-bold mb-4`}>
                {siteContent.businessName}
              </h3>
              <p className="text-amber-200">
                {siteContent.footer.tagline}
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-amber-200">
                <li><a href="#menu" className="hover:text-white transition-colors">Menu</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#location" className="hover:text-white transition-colors">Location</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Connect With Us</h4>
              <div className="flex gap-4">
                <a 
                  href={siteContent.footer.social.facebook} 
                  className="bg-amber-800 p-3 rounded-full hover:bg-amber-700 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href={siteContent.footer.social.instagram} 
                  className="bg-amber-800 p-3 rounded-full hover:bg-amber-700 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href={siteContent.footer.social.line} 
                  className="bg-amber-800 p-3 rounded-full hover:bg-amber-700 transition-colors"
                  aria-label="Line"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-amber-800 pt-8 text-center text-amber-200">
            <p>{siteContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
