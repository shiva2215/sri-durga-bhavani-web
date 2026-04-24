import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Information */}
          <div>
            <h2 className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3">Visit Our Workshop</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Get in Touch with Our Experts</h3>
            
            <p className="text-slate-600 text-lg mb-12">
              Whether you need a complete engine rebuild or precision machining for a specific component, 
              bring it to our workshop and let our experienced technicians handle it.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mr-6">
                  <MapPin className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Location</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Town Kotha Rd, Jagadamba Junction<br />
                    Visakhapatnam, Andhra Pradesh 530001
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mr-6">
                  <Clock className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Business Hours</h4>
                  <ul className="text-slate-600 space-y-1">
                    <li className="flex justify-between w-48"><span>Mon - Sat:</span> <span className="font-medium text-slate-900">9:00 AM - 7:30 PM</span></li>
                    <li className="flex justify-between w-48"><span>Sunday:</span> <span className="font-medium text-red-500">Closed</span></li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mr-6">
                  <Phone className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-1">Contact</h4>
                  <p className="text-slate-600">
                    <a href="tel:+910000000000" className="hover:text-orange-500 transition-colors duration-200">+91 00000 00000</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map */}
          <div className="h-full min-h-[400px] w-full bg-slate-100 rounded-3xl overflow-hidden shadow-lg border border-slate-200 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15201.272370701811!2d83.2917711!3d17.709028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39431102ba14a1%3A0xc4ea00c9cc3e811c!2sJagadamba%20Junction%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Sri Durga Bhavani engineering works location"
            ></iframe>
          </div>
          
        </div>
      </div>
    </section>
  );
}
