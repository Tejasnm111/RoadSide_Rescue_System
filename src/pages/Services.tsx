import React from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  Battery, 
  Fuel, 
  Truck, 
  Key, 
  ShieldCheck, 
  Clock, 
  MapPin,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    icon: Wrench,
    title: "On-Spot Repairs",
    description: "Minor mechanical issues fixed right where you are. Our mobile mechanics carry essential tools for quick fixes.",
    price: "Starts at $49"
  },
  {
    icon: Battery,
    title: "Battery Jumpstart",
    description: "Dead battery? We'll get your engine roaring again in minutes with our professional jumpstart equipment.",
    price: "Starts at $35"
  },
  {
    icon: Fuel,
    title: "Fuel Delivery",
    description: "Ran out of gas? We'll deliver enough fuel to get you to the nearest station, whether it's petrol or diesel.",
    price: "Starts at $25 + Fuel Cost"
  },
  {
    icon: Truck,
    title: "Professional Towing",
    description: "When on-site repair isn't possible, we provide safe and secure towing to your preferred service center.",
    price: "Starts at $75"
  },
  {
    icon: Key,
    title: "Lockout Service",
    description: "Locked your keys inside? Our specialists use non-destructive methods to get you back in your vehicle.",
    price: "Starts at $45"
  },
  {
    icon: ShieldCheck,
    title: "Tire Change",
    description: "Flat tire? We'll swap it with your spare or provide a temporary replacement to keep you moving.",
    price: "Starts at $40"
  }
];

const Services = () => {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-brand-green font-mono text-sm tracking-[0.3em] uppercase mb-4">Our Expertise</h2>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-6">
            COMPREHENSIVE <br />
            <span className="text-brand-green">RESCUE SOLUTIONS</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            From minor glitches to major breakdowns, our network of certified specialists is equipped to handle any roadside emergency 24/7.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl hover:border-brand-green transition-all hover:shadow-2xl hover:shadow-brand-green/10"
            >
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-brand-green" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-white/5">
                <span className="font-mono text-sm font-bold text-brand-green">{service.price}</span>
                <button className="flex items-center gap-2 text-sm font-bold group/btn">
                  Book Now <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black tracking-tighter mb-8">WHY CHOOSE <br /> VEHICLES HUB?</h2>
            <div className="space-y-6">
              {[
                { icon: Clock, title: "15-Min Response Time", desc: "Our average response time in urban areas is less than 15 minutes." },
                { icon: MapPin, title: "Nationwide Coverage", desc: "Access help anywhere, anytime with our vast network of service providers." },
                { icon: ShieldCheck, title: "Certified Specialists", desc: "Every mechanic is background-checked and professionally certified." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center text-white">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80&w=1200" 
                alt="Service" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-brand-green p-8 rounded-3xl text-white shadow-xl hidden md:block">
              <p className="text-4xl font-black">24/7</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-80">Availability</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Services;
