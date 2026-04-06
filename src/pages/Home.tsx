import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sprout, TrendingUp, Users, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: <Sprout className="w-6 h-6 text-earth-500" />,
      title: t('home.benefits.b1Title'),
      description: t('home.benefits.b1Desc')
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-earth-500" />,
      title: t('home.benefits.b2Title'),
      description: t('home.benefits.b2Desc')
    },
    {
      icon: <Users className="w-6 h-6 text-earth-500" />,
      title: t('home.benefits.b3Title'),
      description: t('home.benefits.b3Desc')
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-earth-500" />,
      title: t('home.benefits.b4Title'),
      description: t('home.benefits.b4Desc')
    }
  ];

  const testimonials = [
    {
      name: "Ramesh Kumar",
      role: "Farmer, Maharashtra",
      content: "B PATIL AGRICONNECT helped me find buyers directly. My profits have increased by 30% since I started using the platform.",
      rating: 5
    },
    {
      name: "Priya Sharma",
      role: "Wholesale Buyer",
      content: "The quality of produce and the ease of communication with farmers makes this my go-to platform for sourcing.",
      rating: 5
    },
    {
      name: "Amit Patel",
      role: "Equipment Supplier",
      content: "Listing my rental equipment here has doubled my monthly bookings. The interface is incredibly easy to use.",
      rating: 4
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-b from-earth-100/50 to-transparent -z-10" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-earth-200/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-earth-950 tracking-tight mb-6 leading-tight">
              {t('home.heroTitle1')} <span className="text-earth-500">{t('home.heroTitle2')}</span>
            </h1>
            <p className="text-lg md:text-xl text-earth-700 mb-10 leading-relaxed">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto px-8 py-4 bg-earth-500 hover:bg-earth-600 text-white rounded-full font-medium text-lg transition-all shadow-lg shadow-earth-500/25 flex items-center justify-center gap-2"
              >
                {t('nav.getStarted')} <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/marketplace"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-earth-50 text-earth-800 border border-earth-200 rounded-full font-medium text-lg transition-all flex items-center justify-center"
              >
                {t('home.exploreMarketplace')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Introduction / Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-earth-100">
            <div className="p-6">
              <div className="text-4xl font-heading font-bold text-earth-600 mb-2">10k+</div>
              <div className="text-earth-600 font-medium">{t('home.stats.farmers')}</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-heading font-bold text-earth-600 mb-2">5k+</div>
              <div className="text-earth-600 font-medium">{t('home.stats.buyers')}</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-heading font-bold text-earth-600 mb-2">₹50Cr+</div>
              <div className="text-earth-600 font-medium">{t('home.stats.volume')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-earth-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-earth-900 mb-4">{t('home.whyChooseUs')}</h2>
            <p className="text-earth-600 text-lg">{t('home.whyChooseUsSub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-earth-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-earth-50 rounded-xl flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-heading font-semibold text-earth-900 mb-3">{benefit.title}</h3>
                <p className="text-earth-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-earth-900 mb-4">{t('home.successStories')}</h2>
            <p className="text-earth-600 text-lg">{t('home.successStoriesSub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-earth-50 p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-500 text-accent-500" />
                  ))}
                </div>
                <p className="text-earth-800 text-lg mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-heading font-semibold text-earth-900">{testimonial.name}</div>
                  <div className="text-earth-500 text-sm">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-earth-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/farm/1920/1080?blur=4')] opacity-10 bg-cover bg-center" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">{t('home.ctaTitle')}</h2>
          <p className="text-earth-200 text-lg md:text-xl mb-10">{t('home.ctaSub')}</p>
          <Link
            to="/register"
            className="inline-flex px-8 py-4 bg-white hover:bg-earth-50 text-earth-900 rounded-full font-medium text-lg transition-colors"
          >
            {t('home.createAccount')}
          </Link>
        </div>
      </section>
    </div>
  );
}
