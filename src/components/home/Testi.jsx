// src/components/TestimonialSection.jsx

import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const testimonials = [
  {
    name: 'Jane Doe',
    company: 'Tech Solutions Inc.',
    review: 'Aravel Solution’s team exceeded our expectations. The website they built is not only stunning but also incredibly fast and easy to manage. Their attention to detail and professional approach were exceptional.',
    image: 'https://placehold.co/100x100/3d5af5/ffffff?text=JD',
  },
  {
    name: 'John Smith',
    company: 'Creative Hub Co.',
    review: 'Their creative team transformed our brand identity. The digital marketing strategies they implemented delivered tangible results, significantly increasing our online visibility and customer engagement.',
    image: 'https://placehold.co/100x100/4e3b7b/ffffff?text=JS',
  },
  {
    name: 'Emily White',
    company: 'Global Logistics',
    review: 'The custom logistics software they developed streamlined our operations and improved our efficiency. Aravel Solution is a true partner in innovation.',
    image: 'https://placehold.co/100x100/6f3b7b/ffffff?text=EW',
  },
  {
    name: 'Mike Johnson',
    company: 'HealthCare Group',
    review: 'We were impressed by their expertise in the healthcare industry. They delivered a secure and user-friendly mobile app that has been invaluable for our patients and staff.',
    image: 'https://placehold.co/100x100/963b7b/ffffff?text=MJ',
  },
  {
    name: 'Sarah Lee',
    company: 'EduForward Academy',
    review: 'The educational platform they designed for us is intuitive and robust. It has greatly enhanced the learning experience for our students. Highly recommended!',
    image: 'https://placehold.co/100x100/5a3b7b/ffffff?text=SL',
  },
];

const TestimonialSection = () => {
  return (
    <section className="relative overflow-hidden bg-gray-950 px-6 py-20 text-white md:px-12 md:py-32">
      {/* Background Gradient matching the theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 to-purple-950/50"></div>
      
      <div className="relative z-10 mx-auto max-w-7xl text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            What Our{' '}
            <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-lg text-gray-300">
            Hear from our satisfied clients about their experience working with us.
          </p>
        </motion.div>

        {/* Swiper Carousel */}
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="mySwiper"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                className="group cursor-pointer rounded-2xl border border-gray-700 bg-gray-900/50 p-8 text-center backdrop-blur-sm transition-transform duration-300 hover:scale-105 hover:border-purple-500"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-20 w-20 rounded-full object-cover border-4 border-purple-500 shadow-lg"
                  />
                </div>
                <p className="italic text-gray-300 mb-4">{`"${testimonial.review}"`}</p>
                <div className="font-semibold text-white">
                  <h4 className="text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.company}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;