import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Droplets, ShieldCheck, BarChart3, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FeatureCard from '../components/FeatureCard';

const Landing = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white overflow-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
                <div className="absolute top-0 left-0 -ml-20 -mt-20 w-[600px] h-[600px] bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6"
                        >
                            Predict. Optimize. <br />
                            <span className="text-gradient">Conserve.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-xl text-gray-600 mb-10 leading-relaxed"
                        >
                            The intelligent water management platform that uses AI to predict demand,
                            detect anomalies, and optimize resource allocation for smart cities.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            <Link to="/features" className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
                                Get Started <ArrowRight size={20} />
                            </Link>
                            <Link to="/demo" className="px-8 py-4 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:border-blue-500 hover:text-blue-600 transition-all bg-white shadow-sm">
                                View Demo
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 w-full leading-none z-0">
                    <svg className="block w-full h-[100px] md:h-[150px]" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <path fill="#f8fafc" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,208C1248,224,1344,192,1392,176L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    </svg>
                </div>
            </section>

            {/* Features section has been moved to a dedicated tab */}

            {/* Stats Section */}
            <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">2.5M+</div>
                            <div className="text-gray-400">Liters Saved</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-blue-400 mb-2">50+</div>
                            <div className="text-gray-400">Zones Monitored</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-red-400 mb-2">120</div>
                            <div className="text-gray-400">Leaks Prevented</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">15%</div>
                            <div className="text-gray-400">Efficiency Boost</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Ready to revolutionize your water management?
                    </h2>
                    <p className="text-xl text-gray-600 mb-10">
                        Join forward-thinking smart cities using AquaGrid AI to build sustainable infrastructure.
                    </p>
                    <Link to="/register" className="btn-primary text-lg px-10 py-4 shadow-xl shadow-blue-200">
                        Start Free Trial
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Landing;
