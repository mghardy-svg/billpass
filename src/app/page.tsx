import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '@/components/ui';
import {
  BarChart3,
  DollarSign,
  Zap,
  ArrowRight,
  ExternalLink,
  TrendingUp,
  Users,
  Map,
} from 'lucide-react';

const features = [
  {
    title: 'Probability Predictions',
    description:
      'Our model analyzes historical data, campaign finances, and demographics to estimate passage probability.',
    icon: BarChart3,
    href: '/predictions',
    iconLabel: '▐▌',
    color: 'bg-[#1a3a6b]',
  },
  {
    title: 'Campaign Finance Analysis',
    description:
      'Track real-time campaign contributions and spending from Cal-Access data.',
    icon: DollarSign,
    href: '/propositions',
    iconLabel: '$',
    color: 'bg-[#B22222]',
  },
  {
    title: 'What-If Scenarios',
    description:
      'Run simulations with different funding levels, turnout rates, or ballot framing.',
    icon: Zap,
    href: '/scenarios',
    iconLabel: '↯',
    color: 'bg-[#1a3a6b]',
  },
];

const dataSources = [
  {
    name: 'Cal-Access',
    description: 'Campaign finance data',
    url: 'https://cal-access.sos.ca.gov/',
  },
  {
    name: 'CA Secretary of State',
    description: 'Official election data',
    url: 'https://www.sos.ca.gov/elections/ballot-measures',
  },
  {
    name: 'Ballotpedia',
    description: 'Historical election results',
    url: 'https://ballotpedia.org/',
  },
];

const stats = [
  { label: 'Data Sources', value: '4', icon: BarChart3 },
  { label: 'Real-Time Finance', value: 'Yes', icon: TrendingUp },
  { label: 'Counties', value: '58', icon: Map },
  { label: 'Years of History', value: '10+', icon: Users },
];

export default function HomePage() {
  return (
    <div className="animate-fade-in bg-white font-['Barlow',sans-serif]">

      {/* ── Hero ── */}
      <section className="py-20 border-b-4 border-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">

            {/* Flag stripe */}
            <div className="flex h-2 mb-8">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex-1" style={{ background: i % 2 === 0 ? '#B22222' : '#1a3a6b' }} />
              ))}
            </div>

            {/* Badge */}
            <span
              className="inline-block text-white text-xs font-bold tracking-widest uppercase px-3 py-1 mb-6"
              style={{ background: '#B22222', fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Beta Release — 2026 Election Cycle
            </span>

            {/* Headline */}
            <h1
              className="text-7xl font-black uppercase leading-none tracking-tight mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              California
              <span className="block" style={{ color: '#1a3a6b' }}>Proposition</span>
              <span className="block" style={{ color: '#B22222' }}>Predictor</span>
            </h1>

            <hr className="border-t-2 border-gray-900 my-4" />

            <p className="text-base italic text-gray-600 mb-6 max-w-2xl leading-relaxed">
              Data-driven intelligence for statewide ballot measures — powered by Cal-Access
              campaign finance records, Ballotpedia history, and the CA Secretary of State.
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-4 border-2 border-gray-900 mb-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`py-4 px-3 text-center ${i < stats.length - 1 ? 'border-r-2 border-gray-900' : ''}`}
                >
                  <span
                    className="block text-4xl font-black leading-none"
                    style={{ color: '#B22222', fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {stat.value}
                  </span>
                  <span className="block text-xs font-semibold tracking-widest uppercase text-gray-500 mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 flex-wrap">
              <Link href="/propositions">
                <button
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase text-white transition-all hover:-translate-x-0.5 hover:-translate-y-0.5"
                  style={{
                    background: '#1a3a6b',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    boxShadow: 'none',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '4px 4px 0 #B22222')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  View All Propositions <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/scenarios">
                <button
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase text-white transition-all hover:-translate-x-0.5 hover:-translate-y-0.5"
                  style={{
                    background: '#B22222',
                    fontFamily: "'Barlow Condensed', sans-serif",
                    boxShadow: 'none',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.boxShadow = '4px 4px 0 #1a3a6b')}
                  onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                >
                  Run What-If Analysis <Zap className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">

          <div className="flex items-center gap-4 mb-4">
            <span
              className="text-xs font-bold tracking-widest uppercase border-2 border-gray-900 px-3 py-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Platform Features
            </span>
            <div className="flex-1 h-0.5 bg-gray-900" />
          </div>

          <h2
            className="text-4xl font-black uppercase tracking-wide mb-2"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Comprehensive Analysis Tools
          </h2>
          <p className="text-sm text-gray-500 mb-8 max-w-xl leading-relaxed">
            Our platform combines multiple authoritative data sources to deliver accurate
            predictions and deep insight into California ballot propositions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 border-2 border-gray-900">
            {features.map((feature, i) => (
              <Link key={feature.title} href={feature.href}>
                <div
                  className={`p-6 h-full cursor-pointer transition-colors hover:bg-white ${
                    i < features.length - 1 ? 'border-b-2 md:border-b-0 md:border-r-2 border-gray-900' : ''
                  }`}
                >
                  <div
                    className={`w-9 h-9 flex items-center justify-center text-white font-black text-base mb-4 ${feature.color}`}
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {feature.iconLabel}
                  </div>
                  <h3
                    className="text-base font-bold uppercase tracking-wide mb-2"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live Tracking ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">

          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: '#B22222' }} />
            <span
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: '#B22222', fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Live Tracking — 2026 Ballot Measures
            </span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-0.5 bg-gray-900" />
            <span
              className="text-xs font-bold tracking-widest uppercase border-2 border-gray-900 px-3 py-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              2026 Measures
            </span>
            <div className="flex-1 h-0.5 bg-gray-900" />
          </div>

          <h2
            className="text-4xl font-black uppercase tracking-wide mb-2"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            2026 Ballot Measures
          </h2>
          <p className="text-sm text-gray-500 mb-8 max-w-xl leading-relaxed">
            Predictions for upcoming California propositions based on real campaign finance
            data from Cal-Access and historical election results from Ballotpedia.
          </p>

          <div className="flex gap-3 flex-wrap">
            <Link href="/predictions">
              <button
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase text-white"
                style={{ background: '#1a3a6b', fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                View Predictions Dashboard <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/propositions">
              <button
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase border-2 border-gray-900"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Browse All Propositions <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Data Sources ── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">

          <div className="flex items-center gap-4 mb-4">
            <span
              className="text-xs font-bold tracking-widest uppercase border-2 border-gray-900 px-3 py-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Data Sources
            </span>
            <div className="flex-1 h-0.5 bg-gray-900" />
          </div>

          <h2
            className="text-4xl font-black uppercase tracking-wide mb-2"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Powered by Official Government Data
          </h2>
          <p className="text-sm text-gray-500 mb-8 max-w-xl leading-relaxed">
            Predictions built on publicly available, authoritative sources from California
            state agencies and federal databases.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {dataSources.map((source) => (
              <a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 border-2 border-gray-900 text-center transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#111]"
              >
                <div
                  className="w-9 h-9 flex items-center justify-center mx-auto mb-3"
                  style={{ background: '#1a3a6b' }}
                >
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
                <span
                  className="block text-sm font-bold uppercase tracking-wide mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {source.name}
                </span>
                <span className="block text-xs text-gray-500">{source.description}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-20 border-t-4"
        style={{ background: '#1a3a6b', borderColor: '#B22222' }}
      >
        <div className="container mx-auto px-4">
          <h2
            className="text-5xl font-black uppercase leading-none text-white mb-3"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Ready to explore<br />proposition predictions?
          </h2>
          <p className="text-sm text-blue-200 mb-8 max-w-xl leading-relaxed">
            Dive into detailed analysis, run what-if scenarios, and understand how ballot
            measures shape California's legislative landscape.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link href="/propositions">
              <button
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase transition-all"
                style={{
                  background: '#fff',
                  color: '#1a3a6b',
                  fontFamily: "'Barlow Condensed', sans-serif",
                }}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link href="/about">
              <button
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold tracking-wider uppercase border-2 border-white text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Our Methodology
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
