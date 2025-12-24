import {FaLinkedin} from "react-icons/fa";
import {FaTwitter} from "react-icons/fa";
import {FaInstagram} from "react-icons/fa";
import {FaFacebook} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Platform: ['About Us', 'How It Works', 'Features', 'Pricing'],
    Resources: ['Blog', 'Career Guide', 'Resume Tips', 'Interview Prep'],
    Support: ['Help Center', 'Contact Us', 'FAQ', 'Privacy Policy'],
    Company: ['Careers', 'Partners', 'Press Kit', 'Terms of Service']
  };

  const socialLinks = [
    { name: 'LinkedIn', icon:<FaLinkedin className="text-indigo-400" size={18} />, url: '#' },
    { name: 'Twitter', icon: <FaTwitter className="text-indigo-400" size={18} />, url: '#' },
    { name: 'Instagram', icon: <FaInstagram className="text-indigo-400" size={18}  />, url: '#' },
    { name: 'Facebook', icon: <FaFacebook className="text-indigo-400" size={18}  />, url: '#' }
  ];

  return (
    <footer id="contact" className="bg-dark-900 text-white border-t border-dark-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <a href="#home" className="text-2xl font-bold text-white inline-block mb-4">
              <span className="text-purple-500">Career</span>Launch
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering students and early-career professionals to discover verified internships and launch successful careers.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-dark-700 hover:bg-purple-600 rounded-lg flex items-center justify-center transition-all border border-purple-500/20 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/30"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-purple-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} CareerLaunch. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
