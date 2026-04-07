import { Droplets, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Droplets className="h-6 w-6 text-teal-400" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-400">AquaGrid AI</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Next-generation water resource management platform powered by artificial intelligence.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-gray-200">Product</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">API</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-gray-200">Company</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#" className="hover:text-teal-400 transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-teal-400 transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4 text-gray-200">Connect</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    © {new Date().getFullYear()} AquaGrid AI. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
