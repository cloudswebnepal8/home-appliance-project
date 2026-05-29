import { useEffect, useState } from "react";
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
} from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        e.target,
        "YOUR_PUBLIC_KEY"
      )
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
          <motion.h1
            whileHover={{ scale: 1.05 }}
            className="text-2xl font-extrabold text-blue-600"
          >
            HomeFix
          </motion.h1>

          <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
            <a href="#services" className="hover:text-blue-600 transition">
              Services
            </a>
            <a href="#products" className="hover:text-blue-600 transition">
              Appliances
            </a>
            <a href="#why" className="hover:text-blue-600 transition">
              Why Us
            </a>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <ShoppingCart className="text-blue-600 cursor-pointer hover:scale-110 transition" />

            <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
              Call Us
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white p-5 flex flex-col gap-4"
          >
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#why">Why Us</a>
            <a href="#contact">Contact</a>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col lg:flex-row items-center justify-between px-8 lg:px-24 pt-32 bg-gradient-to-r from-blue-50 via-white to-blue-100"
      >
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-xl"
        >
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Trusted Home Appliance Service
          </span>

          <h1 className="text-5xl lg:text-7xl font-extrabold mt-6 leading-tight text-gray-900">
            We Repair.
            <br />
            We Maintain.
            <br />
            <span className="text-blue-600">You Relax.</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            Professional repair and maintenance services for refrigerators,
            washing machines, air conditioners and all major appliances.
          </p>

          <div className="flex gap-5 mt-8 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl shadow-lg"
            >
              Book Service
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-white"
            >
              Our Services
            </motion.button>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="w-12 h-12 rounded-full bg-blue-200 border-2 border-white"
                />
              ))}
            </div>

            <div>
              <h3 className="font-bold text-xl">10K+</h3>
              <p className="text-gray-500">Happy Customers</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="mt-16 lg:mt-0 relative"
        >
          <div className="w-[350px] h-[350px] lg:w-[500px] lg:h-[500px] rounded-full bg-blue-600 absolute top-0 right-0 opacity-10" />

          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"
            alt="technician"
            className="relative rounded-3xl shadow-2xl w-full max-w-lg"
          />
        </motion.div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto grid md:grid-cols-4 gap-6 px-8 -mt-20 relative z-10">
        {[
          {
            title: "Expert Technicians",
            text: "Certified and experienced professionals",
          },
          {
            title: "Quick Response",
            text: "We reach you within few hours",
          },
          {
            title: "Affordable Pricing",
            text: "Premium quality at best price",
          },
          {
            title: "Genuine Parts",
            text: "Original spare parts guarantee",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >
            <CheckCircle className="text-blue-600" />
            <h3 className="font-bold mt-3">{item.title}</h3>
            <p className="text-gray-500 text-sm mt-2">{item.text}</p>
          </motion.div>
        ))}
      </section>

      {/* Appliance Cards */}
      <section id="products" className="py-24 px-8 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center">
          Appliance Repair & Maintenance
        </h2>

        <p className="text-center text-gray-500 mt-3">
          We repair and maintain all major appliances
        </p>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 mt-14">
          {[
            {
              title: "Refrigerator",
              icon: <Refrigerator size={40} />,
            },
            {
              title: "Washing Machine",
              icon: <Wrench size={40} />,
            },
            {
              title: "Air Conditioner",
              icon: <Snowflake size={40} />,
            },
            {
              title: "Microwave",
              icon: <Star size={40} />,
            },
            {
              title: "Water Purifier",
              icon: <ShieldCheck size={40} />,
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl transition text-center"
            >
              <div className="text-blue-600 flex justify-center">
                {item.icon}
              </div>

              <h3 className="mt-5 font-bold text-lg">{item.title}</h3>

              <button className="mt-6 text-blue-600 font-semibold hover:underline">
                Book Now
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="bg-white py-24 px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-5xl font-bold leading-tight">
              We Provide Reliable & Quality Service
            </h2>

            <div className="space-y-6 mt-10">
              {[
                "Trained & Verified Technicians",
                "On-Time Service",
                "Warranty on Service",
                "Customer Satisfaction",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 bg-gray-50 p-5 rounded-2xl shadow-sm"
                >
                  <ShieldCheck className="text-blue-600" />
                  <p className="font-medium">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.img
            whileHover={{ scale: 1.03 }}
            src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop"
            alt="repair"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 px-8 bg-blue-50">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-10">
          <h2 className="text-4xl font-bold text-center">Contact Us</h2>

          <p className="text-center text-gray-500 mt-3">
            Send us your appliance issue anytime
          </p>

          <form onSubmit={sendEmail} className="mt-10 grid gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-600"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-600"
            />

            <textarea
              rows="5"
              name="message"
              placeholder="Describe your issue"
              required
              className="border p-4 rounded-xl outline-none focus:ring-2 focus:ring-blue-600"
            />

            <motion.button
              whileHover={{ scale: 1.03 }}
              className="bg-blue-600 text-white py-4 rounded-xl font-semibold"
            >
              <span className="flex justify-center items-center gap-2">
                <Mail size={18} /> Send Message
              </span>
            </motion.button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-14 px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-blue-400">HomeFix</h2>
            <p className="text-gray-400 mt-4 leading-7">
              Trusted partner for appliance repair and maintenance services.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg">Quick Links</h3>
            <ul className="space-y-3 mt-4 text-gray-400">
              <li>Home</li>
              <li>Services</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg">Services</h3>
            <ul className="space-y-3 mt-4 text-gray-400">
              <li>Fridge Repair</li>
              <li>AC Repair</li>
              <li>Microwave Repair</li>
              <li>Washing Machine</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg">Newsletter</h3>

            <div className="mt-5 flex overflow-hidden rounded-xl">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-4 text-black outline-none"
              />

              <button className="bg-blue-600 px-5">Send</button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
          © 2026 HomeFix Appliances. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
