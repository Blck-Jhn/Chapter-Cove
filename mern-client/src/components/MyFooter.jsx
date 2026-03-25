import { Footer } from "flowbite-react";
import { BsDribbble, BsFacebook, BsGithub, BsInstagram, BsTwitter } from "react-icons/bs";

const MyFooter = () => {
  return (
    <Footer className="bg-slate-950 rounded-none border-t border-white/5">
      <div className="w-full px-4 lg:px-24">
        <div className="grid w-full grid-cols-2 gap-10 px-6 py-12 md:grid-cols-4">
          
          {/* Brand Section */}
          <div>
            <Footer.Title title="Chapters Cove" className="text-white font-bold tracking-widest mb-4" />
            <Footer.LinkGroup col className="text-slate-400 gap-2">
              <Footer.Link href="/about" className="hover:text-cyan-400 transition-colors">About</Footer.Link>
              <Footer.Link href="/shop" className="hover:text-cyan-400 transition-colors">Shop</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Sell Your Book</Footer.Link>
              <Footer.Link href="/blog" className="hover:text-cyan-400 transition-colors">Blog</Footer.Link>
            </Footer.LinkGroup>
          </div>

          <div>
            <Footer.Title title="Help Center" className="text-white font-bold tracking-widest mb-4" />
            <Footer.LinkGroup col className="text-slate-400 gap-2">
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Discord Server</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Twitter</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Facebook</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Contact Us</Footer.Link>
            </Footer.LinkGroup>
          </div>

          <div>
            <Footer.Title title="Legal" className="text-white font-bold tracking-widest mb-4" />
            <Footer.LinkGroup col className="text-slate-400 gap-2">
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Licensing</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Terms & Conditions</Footer.Link>
            </Footer.LinkGroup>
          </div>

          <div>
            <Footer.Title title="Download" className="text-white font-bold tracking-widest mb-4" />
            <Footer.LinkGroup col className="text-slate-400 gap-2">
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">iOS</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Android</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">Windows</Footer.Link>
              <Footer.Link href="#" className="hover:text-cyan-400 transition-colors">MacOS</Footer.Link>
            </Footer.LinkGroup>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="w-full border-t border-white/5 px-4 py-8 sm:flex sm:items-center sm:justify-between">
          <Footer.Copyright 
            href="#" 
            by="Chapters Cove™" 
            year={2026} 
            className="text-slate-500 font-medium"
          />
          
          <div className="mt-6 flex space-x-6 sm:mt-0 sm:justify-center">
            <Footer.Icon href="#" icon={BsFacebook} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all" />
            <Footer.Icon href="#" icon={BsInstagram} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all" />
            <Footer.Icon href="#" icon={BsTwitter} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all" />
            <Footer.Icon href="#" icon={BsGithub} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all" />
            <Footer.Icon href="#" icon={BsDribbble} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all" />
          </div>
        </div>
      </div>
    </Footer>
  )
}

export default MyFooter;