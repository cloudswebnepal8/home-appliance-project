import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Wrench,
  Refrigerator,
  Snowflake,
  Phone,
  ShieldCheck,
  Star,
  ShoppingCart,
  Menu,
  X,
  Mail,
  CheckCircle,
  MapPin,
  Clock,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";

// CountUp component with Intersection Observer for scroll-triggered animation
const CountUp = ({ end, suffix, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          startCounting();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [end, duration, hasAnimated]);

  const startCounting = () => {
    let startTime = null;
    const startValue = 0;
    const endValue = end;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentCount = Math.floor(progress * (endValue - startValue) + startValue);
      setCount(currentCount);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  };

  const formattedCount = count.toLocaleString();
  return <span ref={elementRef}>{formattedCount}{suffix}</span>;
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const routes = {
    home: "/",
    services: "/#services",
    products: "/#products",
    why: "/#why",
    contact: "/#contact",
    callus: "/#callus",
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      window.history.pushState({}, "", routes[id] || `/#${id}`);
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setMenuOpen(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", e.target, "YOUR_PUBLIC_KEY")
      .then(() => {
        alert("Message Sent Successfully");
      })
      .catch(() => {
        alert("Failed to Send Message");
      });
    e.target.reset();
  };

  if (loading) {
    return (
      <div className="h-screen flex flex-col justify-center items-center bg-white">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-24 h-24 border-4 border-blue-600 border-t-transparent rounded-full"
        />
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mt-6 text-3xl font-bold text-blue-600"
        >
          HomeFix Appliances
        </motion.h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden font-sans scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-lg shadow-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <motion.h1 whileHover={{ scale: 1.05 }} className="text-2xl font-extrabold text-blue-600 cursor-pointer" onClick={() => scrollToSection("home")}>
            HomeFix
          </motion.h1>
          <nav className="hidden md:flex gap-8 text-gray-700 font-medium items-center">
            {["home", "services", "products", "why", "contact", "callus"].map((item, index) => (
              <motion.button
                key={index}
                whileHover={{ y: -2 }}
                onClick={() => scrollToSection(item)}
                className="capitalize relative hover:text-blue-600 transition duration-300 after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
              >
                {item === "callus" ? "Call Us" : item}
              </motion.button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-4">
            <ShoppingCart className="text-blue-600 cursor-pointer hover:scale-110 transition" />
            <button
              onClick={() => scrollToSection("callus")}
              className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Call Us
            </button>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.4 }}
            className="md:hidden fixed top-0 right-0 h-screen w-[80%] bg-white shadow-2xl z-50 p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-2xl font-bold text-blue-600">HomeFix</h2>
              <button onClick={() => setMenuOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-6 text-lg font-semibold">
              {["home", "services", "products", "why", "contact", "callus"].map((item, index) => (
                <motion.button
                  key={index}
                  whileHover={{ x: 10 }}
                  onClick={() => scrollToSection(item)}
                  className="capitalize bg-gray-50 p-4 rounded-2xl text-left hover:bg-blue-600 hover:text-white transition-all duration-300"
                >
                  {item === "callus" ? "Call Us" : item}
                </motion.button>
              ))}
            </div>
            <div className="mt-auto bg-blue-600 text-white p-6 rounded-3xl">
              <h3 className="text-2xl font-bold">Need Quick Repair?</h3>
              <p className="mt-3 text-blue-100 leading-7">Book expert appliance technicians instantly from your mobile.</p>
              <button onClick={() => scrollToSection("contact")} className="mt-5 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold w-full">
                Book Now
              </button>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-8 lg:px-24 pt-32 bg-gradient-to-r from-blue-50 via-white to-blue-100">
        <motion.div initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="max-w-xl">
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">Trusted Home Appliance Service</span>
          <h1 className="text-5xl lg:text-7xl font-extrabold mt-6 leading-tight text-gray-900">
            We Repair.<br />We Maintain.<br /><span className="text-blue-600">You Relax.</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg leading-8">
            Professional repair and maintenance services for refrigerators, washing machines, air conditioners and all major appliances.
          </p>
          <div className="flex gap-5 mt-8 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              className="bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-2xl hover:shadow-blue-300 transition-all duration-500 font-semibold"
            >
              Book Service
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => scrollToSection("services")}
              className="border border-gray-300 bg-white/80 backdrop-blur-lg px-8 py-4 rounded-2xl hover:bg-white shadow-lg transition-all duration-500 font-semibold"
            >
              Our Services
            </motion.button>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="w-12 h-12 rounded-full bg-blue-200 border-2 border-white" />
              ))}
            </div>
            <div><h3 className="font-bold text-xl">10K+</h3><p className="text-gray-500">Happy Customers</p></div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }} className="mt-16 lg:mt-0 relative">
          <div className="w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] rounded-full bg-blue-600 absolute top-0 right-0 opacity-10" />
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop" alt="technician" className="relative rounded-3xl shadow-2xl w-full max-w-lg" />
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 px-8 -mt-20 relative z-10">
        {[
          { title: "Expert Technicians", text: "Certified and experienced professionals" },
          { title: "Quick Response", text: "We reach you within few hours" },
          { title: "Affordable Pricing", text: "Premium quality at best price" },
          { title: "Genuine Parts", text: "Original spare parts guarantee" },
        ].map((item, i) => (
          <motion.div key={i} whileHover={{ y: -10 }} className="bg-white p-6 rounded-2xl shadow-lg">
            <CheckCircle className="text-blue-600" />
            <h3 className="font-bold mt-3">{item.title}</h3>
            <p className="text-gray-500 text-sm mt-2">{item.text}</p>
          </motion.div>
        ))}
      </section>

      {/* Appliance Cards */}
      <section id="products" className="py-24 px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center">Appliance Repair & Maintenance</h2>
        <p className="text-center text-gray-500 mt-3">We repair and maintain all major appliances</p>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 mt-14">
          {[
            { title: "Refrigerator", icon: <Refrigerator size={40} /> },
            { title: "Washing Machine", icon: <Wrench size={40} /> },
            { title: "Air Conditioner", icon: <Snowflake size={40} /> },
            { title: "Microwave", icon: <Star size={40} /> },
            { title: "Water Purifier", icon: <ShieldCheck size={40} /> },
          ].map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} className="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl transition text-center">
              <div className="text-blue-600 flex justify-center">{item.icon}</div>
              <h3 className="mt-5 font-bold text-lg">{item.title}</h3>
              <button onClick={() => scrollToSection("contact")} className="mt-6 text-blue-600 font-semibold hover:underline">Book Now</button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight">We Provide Reliable & Quality Service</h2>
            <div className="space-y-6 mt-10">
              {["Trained & Verified Technicians", "On-Time Service", "Warranty on Service", "Customer Satisfaction"].map((item, i) => (
                <motion.div key={i} whileHover={{ x: 10 }} className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl shadow-sm">
                  <ShieldCheck className="text-blue-600" /><p className="font-medium">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.img whileHover={{ scale: 1.03 }} src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop" alt="repair" className="rounded-3xl shadow-2xl" />
        </div>
      </section>

      {/* Popular Services */}
      <section id="services" className="py-24 bg-gradient-to-b from-white to-blue-50 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <p className="text-blue-600 font-semibold uppercase tracking-widest">Our Premium Services</p>
            <h2 className="text-5xl font-extrabold mt-4">Smart Appliance Solutions</h2>
            <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-8">
              Professional repair and maintenance solutions inspired by modern service platforms like Foodmandu and Daraz with smooth user experience and premium service quality.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {[
              { icon: <Refrigerator size={45} />, title: "Refrigerator Repair", desc: "Cooling issues, gas refill, compressor replacement and maintenance.", price: "Starting Rs. 999" },
              { icon: <Snowflake size={45} />, title: "AC Installation", desc: "AC repair, servicing, cooling optimization and smart cleaning.", price: "Starting Rs. 1499" },
              { icon: <Wrench size={45} />, title: "Washing Machine", desc: "Drum repair, leakage fixing and maintenance support.", price: "Starting Rs. 799" },
              { icon: <ShieldCheck size={45} />, title: "Annual Maintenance", desc: "Priority service plans with discounts and extended warranty.", price: "Premium Plans" },
            ].map((service, index) => (
              <motion.div key={index} whileHover={{ y: -15, scale: 1.03 }} transition={{ duration: 0.4 }} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-500">
                <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">{service.icon}</div>
                <h3 className="text-2xl font-bold mt-6">{service.title}</h3>
                <p className="text-gray-500 mt-4 leading-7">{service.desc}</p>
                <div className="mt-4 inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">{service.price}</div>
                <button onClick={() => scrollToSection("contact")} className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl hover:translate-x-2 hover:bg-blue-700 transition duration-300 shadow-lg">
                  Book Service
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Scroll-Triggered Counting Effect */}
      <section className="py-20 bg-blue-600 text-white px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10 text-center">
          {[
            { value: 10000, label: "Happy Customers", suffix: "+" },
            { value: 500, label: "Expert Technicians", suffix: "+" },
            { value: null, label: "Customer Support", suffix: " 24/7" },
            { value: 15, label: "Years Experience", suffix: "+" },
          ].map((item, i) => (
            <motion.div key={i} whileHover={{ scale: 1.08 }} className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl">
              <h2 className="text-5xl font-extrabold">
                {item.value !== null ? <CountUp end={item.value} suffix={item.suffix} duration={2000} /> : `${item.suffix}`}
              </h2>
              <p className="mt-4 text-lg">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* App Download Style Section */}
      <section className="py-24 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
            <p className="text-blue-600 font-bold uppercase tracking-wider">Smart Experience</p>
            <h2 className="text-5xl font-extrabold mt-5 leading-tight">Book Appliance Service Like Ordering Food Online</h2>
            <p className="text-gray-500 mt-6 leading-8 text-lg">Seamless booking flow inspired by modern Nepali platforms like Foodmandu and Daraz. Fast service booking, live support and smooth user experience.</p>
            <div className="flex gap-5 mt-10 flex-wrap">
              <motion.button whileHover={{ scale: 1.05 }} className="bg-blue-600 text-white px-8 py-4 rounded-2xl shadow-xl">Download App</motion.button>
              <motion.button whileHover={{ scale: 1.05 }} className="bg-white px-8 py-4 rounded-2xl shadow-lg">Learn More</motion.button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="grid grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <motion.div key={item} whileHover={{ y: -10 }} className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold">{item}</div>
                <h3 className="font-bold text-xl mt-5">Fast Booking</h3>
                <p className="text-gray-500 mt-3 leading-7">Easy service request with smooth modern UI interaction.</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call Us Section */}
      <section id="callus" className="py-24 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-blue-600 font-semibold uppercase tracking-wider">Get in Touch</p>
            <h2 className="text-5xl font-extrabold mt-4">We're Here to Help</h2>
            <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-8">Call us or visit our office – our support team is available 24/7 for emergency repairs.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div whileHover={{ y: -5 }} className="bg-blue-50 rounded-3xl p-8 text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6"><Phone className="text-white" size={40} /></div>
              <h3 className="text-2xl font-bold">Call Us Anytime</h3>
              <p className="text-gray-600 mt-3">Toll-Free Number</p>
              <p className="text-3xl font-bold text-blue-600 mt-4">+1 800 123 4567</p>
              <p className="text-gray-500 mt-2">+1 987 654 3210 (Emergency)</p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="bg-blue-50 rounded-3xl p-8 text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6"><Mail className="text-white" size={40} /></div>
              <h3 className="text-2xl font-bold">Email Us</h3>
              <p className="text-gray-600 mt-3">Support & Inquiries</p>
              <p className="text-xl font-semibold text-blue-600 mt-4">support@homefix.com</p>
              <p className="text-gray-500 mt-2">booking@homefix.com</p>
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="bg-blue-50 rounded-3xl p-8 text-center md:col-span-2 lg:col-span-1">
              <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6"><MapPin className="text-white" size={40} /></div>
              <h3 className="text-2xl font-bold">Visit Our Office</h3>
              <p className="text-gray-600 mt-3">123 Service Street, Tech Park</p>
              <p className="font-medium mt-2">New York, NY 10001</p>
              <div className="flex items-center justify-center gap-2 mt-4 text-gray-500"><Clock size={18} /> Mon-Sat: 8AM - 8PM</div>
            </motion.div>
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-500">📞 For immediate assistance, call our hotline – we answer within 30 seconds!</p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-24 px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-10">
          <h2 className="text-4xl font-bold text-center">Contact Us</h2>
          <p className="text-center text-gray-500 mt-3">Send us your appliance issue anytime</p>
          <form onSubmit={sendEmail} className="mt-10 grid gap-6">
            <input type="text" name="name" placeholder="Your Name" required className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-600" />
            <input type="email" name="email" placeholder="Your Email" required className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-600" />
            <textarea rows="5" name="message" placeholder="Describe your issue" required className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-600" />
            <motion.button whileHover={{ scale: 1.03 }} className="bg-blue-600 text-white py-4 rounded-xl font-semibold">
              <span className="flex justify-center items-center gap-2"><Mail size={18} /> Send Message</span>
            </motion.button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-14 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div><h2 className="text-2xl font-bold text-blue-400">HomeFix</h2><p className="text-gray-400 mt-4 leading-7">Trusted partner for appliance repair and maintenance services.</p></div>
          <div><h3 className="font-bold text-lg">Quick Links</h3><ul className="space-y-3 mt-4 text-gray-400"><li>Home</li><li>Services</li><li>About</li><li>Contact</li></ul></div>
          <div><h3 className="font-bold text-lg">Services</h3><ul className="space-y-3 mt-4 text-gray-400"><li>Fridge Repair</li><li>AC Repair</li><li>Microwave Repair</li><li>Washing Machine</li></ul></div>
          <div><h3 className="font-bold text-lg">Newsletter</h3><div className="mt-5 flex overflow-hidden rounded-xl"><input type="email" placeholder="Enter your email" className="w-full p-4 text-black outline-none" /><button className="bg-blue-600 px-5">Send</button></div></div>
        </div>
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">© 2026 HomeFix Appliances. All rights reserved.</div>
      </footer>
    </div>
  );
}