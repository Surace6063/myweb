import { FaFacebookF, FaInstagram, FaPinterestP, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import MaxWidthContainer from "./MaxWidthContainer";


export default function Footer() {
  return (
    <footer className="bg-[#0A1E3F] text-gray-300 py-12">
      <MaxWidthContainer className="grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Programs */}
        <div>
          <h4 className="text-white font-semibold mb-4">Programs</h4>
          <ul className="space-y-2">
            <li>Elementary School Classes</li>
            <li>Middle School Classes</li>
            <li>High School Classes</li>
            <li>Python Language Track</li>
            <li>AP CS Prep Program</li>
            <li>Summer Camps</li>
            <li>Pricing</li>
          </ul>
        </div>

        {/* Community Engagement */}
        <div>
          <h4 className="text-white font-semibold mb-4">Community Engagement</h4>
          <ul className="space-y-2">
            <li>Homeschool Families</li>
            <li>Military Families</li>
            <li>Scholarships</li>
            <li>Online Charter Schools</li>
            <li>PTA Partnerships</li>
            <li>Affiliate Program</li>
            <li>Community Education</li>
          </ul>
        </div>

        {/* Why CodeWizardsHQ */}
        <div>
          <h4 className="text-white font-semibold mb-4">Why Young Scientist</h4>
          <ul className="space-y-2">
            <li>Our Instructors</li>
            <li>Our Curriculum</li>
            <li>Our Platform</li>
            <li>Our Support</li>
            <li>Our Internship Program</li>
            <li>Parent Reviews</li>
            <li>FAQs</li>
          </ul>
        </div>

        {/* About CodeWizardsHQ */}
        <div>
          <h4 className="text-white font-semibold mb-4">About Young Scientist</h4>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Our Story</li>
            <li>Blog</li>
            <li>Newsletter Subscribe</li>
            <li>Referral Program</li>
            <li>Jobs</li>
            <li>Calendar</li>
            <li>Enroll</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Logo & Contact */}
        <div className="flex flex-col items-start">
          <div className="mb-4">
            <img src="/logo/logo.png" alt="CodeWizardsHQ" className="h-12 w-auto mb-2 bg-slate-50 p-2 rounded-md shadow" />
            
          </div>
          <div className="space-y-1 text-sm">
            <p><span className="font-semibold text-white">Mailing Address:</span></p>
            <p>Kantipath,Jamal ,Kathmandu</p>
            <p>+977-015358003</p>
            <p>Sunday - Friday</p>
            <p>7.00 AM to 6.00 PM</p>
          </div>
          <div className="flex gap-3 mt-4 text-gray-400">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaPinterestP className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaLinkedinIn className="hover:text-white cursor-pointer" />
            <FaYoutube className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </MaxWidthContainer>

      <div className="mt-8 text-center text-gray-500 text-sm border-t border-gray-700 pt-4">
        <span>Privacy Policy</span> | <span>Billing Policy</span> | <span>Terms of Service</span> | © Copyright {new Date().getFullYear()} Young Scientist
      </div>
    </footer>
  );
}