'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import PageContainer from '@/components/PageContainer';
import FaqAccordion from '@/components/FaqAccordion';
import MiniHero from '@/components/MiniHero';

const faqs = [
  {
    question: 'Do you start with a Systems Review?',
    answer: 'Many engagements start with a Professional Business Website or a Systems & Operations Assessment. The assessment is a strategy-first review that helps us understand how your business operates today, identify gaps, and define the right order of improvements before we build anything.'
  },
  {
    question: 'Do I need to know exactly what I want before starting?',
    answer: 'Not at all. That’s what the initial review is for. We help you figure out what makes sense for your business before anything gets built.'
  },
  {
    question: 'What affects pricing the most?',
    answer: 'Scope and complexity. The biggest drivers are how many systems need to connect (forms, CRMs, scheduling, automation), the amount of custom workflow logic required, and how much existing structure we are working with. You will get a clear scope before any project begins.'
  },
  {
    question: 'Do you offer ongoing support?',
    answer: 'Yes. Ongoing Technical & Systems Support is available for businesses that want stability and improvements over time without internal overhead. Support typically includes maintenance, troubleshooting, incremental enhancements, and periodic check-ins.'
  },
  {
    question: 'How long does a typical project take?',
    answer: 'It depends on scope and complexity. The Systems & Operations Assessment is typically the fastest way to get clarity, and implementation timelines are set after that review. Most builds fall in the 6-12 week range once scope is confirmed.'
  },
  {
    question: 'Do you work with existing tools (CRM/scheduling/etc.)?',
    answer: 'Yes. We often integrate with the tools you already use (or help you select better-fit ones). During the Systems & Operations Assessment, we review your current stack and identify what to keep, what to adjust, and what to replace.'
  },
  {
    question: 'What if I already have a website?',
    answer: 'We can work with what you have. Whether it’s a redesign, a rebuild, or targeted improvements — we’ll recommend the best path based on your current setup.'
  },
  {
    question: 'How much does it cost?',
    answer: 'Professional websites start at $2,500, and advanced websites with integrations start at $3,500. Website care plans start at $175/month. Custom backend systems start at $3,000, with assessments and ongoing support quoted individually. Final pricing is based on your specific needs.'
  },
  {
    question: 'Do you only build websites?',
    answer: 'No. Websites are often part of the work, but our focus is dependable systems that support day-to-day operations. That can include backend workflows, integrations, automations, and maintaining the systems that keep your business running.'
  },
  {
    question: 'Will I be locked into a retainer?',
    answer: 'No. Ongoing Technical & Systems Support is optional. Some clients prefer a structured monthly plan; others only engage for the Systems & Operations Assessment and an implementation project.'
  },
  {
    question: 'What makes Syntra Digital Solutions different from other agencies?',
    answer: 'We combine real IT and operations experience with web development. We focus on practical results — not flashy presentations. And we only build what your business actually needs.'
  }
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

export default function FAQClient() {
  return (
    <PageContainer>
      <main className="overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {/* Hero Section */}
        <MiniHero
          variant="network"
          title="Frequently Asked Questions"
          titleAccent="— Everything You Need to Know"
          subtitle="Find answers to common questions about our process, pricing ranges, and what it looks like to build and maintain dependable systems."
          position="center 58%"
        />

        {/* FAQ Section */}
        <section className="section-alt relative py-14 md:py-20 overflow-hidden section-line">
          <div className="container">
            <motion.div
              className="max-w-4xl mx-auto"
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
            >
              <h2 className="sr-only">Frequently asked questions</h2>
              <FaqAccordion items={faqs} />
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section relative overflow-hidden bg-gradient-to-b from-slate-950 to-slate-900 section-line">
          <div className="container">
            <motion.div
              className="text-center max-w-3xl mx-auto"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2
                variants={fadeInUp}
                className="text-2xl sm:text-3xl font-semibold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100/90 mb-6"
              >
                Still Have Questions?
              </motion.h2>

              <motion.p
                variants={fadeInUp}
                className="text-base md:text-[1.0625rem] text-slate-400 mb-8"
              >
                We're here to help. Get in touch and we'll be happy to answer any questions about your project.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
                variants={fadeInUp}
              >
                <a
                  href="/contact/"
                  className="btn-primary"
                >
                  Request a Consultation
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>

                <a
                  href="/pricing/"
                  className="inline-flex items-center justify-center rounded-full font-semibold text-sm px-8 py-4 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
                >
                  View Pricing
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </PageContainer>
  );
}
