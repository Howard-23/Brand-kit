'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const features = [
  {
    title: 'Design Tokens',
    description: 'Explore colors, typography, spacing, and more.',
    href: '/tokens',
    icon: '◆',
  },
  {
    title: 'Components',
    description: 'Browse our UI component library with live previews.',
    href: '/components',
    icon: '◈',
  },
  {
    title: 'Examples',
    description: 'See real-world pages built with BrandKit.',
    href: '/examples',
    icon: '◇',
  },
  {
    title: 'Playground',
    description: 'Customize your theme in real-time.',
    href: '/playground',
    icon: '△',
  },
  {
    title: 'Export',
    description: 'Copy tokens and component styles.',
    href: '/export',
    icon: '▷',
  },
];

export default function Home() {
  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="hero-badge">Design System</span>
            <h1 className="hero-title">
              Build consistent, scalable UI with <span className="gradient-text">BrandKit</span>
            </h1>
            <p className="hero-description">
              A comprehensive design system that provides tokens, components, and templates.
              Customize themes in real-time and export your configuration.
            </p>
            <div className="hero-actions">
              <Link href="/tokens">
                <Button size="lg">Explore Tokens</Button>
              </Link>
              <Link href="/playground">
                <Button variant="outline" size="lg">Try Playground</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Everything you need</h2>
          <p className="section-description">
            BrandKit provides all the building blocks for beautiful, consistent interfaces.
          </p>
          <div className="features-grid">
            {features.map((feature) => (
              <Link key={feature.href} href={feature.href} className="feature-link">
                <Card className="feature-card">
                  <CardHeader>
                    <span className="feature-icon">{feature.icon}</span>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardFooter>
                    <span className="feature-cta">Learn more →</span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <span className="stat-value">25+</span>
              <span className="stat-label">Components</span>
            </div>
            <div className="stat">
              <span className="stat-value">100+</span>
              <span className="stat-label">Design Tokens</span>
            </div>
            <div className="stat">
              <span className="stat-value">5</span>
              <span className="stat-label">Accent Colors</span>
            </div>
            <div className="stat">
              <span className="stat-value">∞</span>
              <span className="stat-label">Possibilities</span>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .page {
          padding-bottom: var(--spacing-24);
        }

        .hero {
          padding: var(--spacing-16) 0;
          text-align: center;
          background: linear-gradient(180deg, var(--color-muted-50) 0%, transparent 100%);
        }

        [data-theme="dark"] .hero {
          background: linear-gradient(180deg, var(--color-muted-900) 0%, transparent 100%);
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-badge {
          display: inline-block;
          padding: var(--spacing-1) var(--spacing-3);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-primary);
          background-color: var(--color-primary-50);
          border-radius: var(--radius-full);
          margin-bottom: var(--spacing-4);
        }

        [data-theme="dark"] .hero-badge {
          background-color: var(--color-primary-900);
          color: var(--color-primary-200);
        }

        .hero-title {
          font-size: var(--font-size-5xl);
          font-weight: var(--font-weight-bold);
          line-height: 1.1;
          margin-bottom: var(--spacing-4);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: var(--font-size-3xl);
          }
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-600) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: var(--font-size-xl);
          color: var(--color-muted-foreground);
          max-width: 600px;
          margin: 0 auto var(--spacing-8);
          line-height: var(--line-height-relaxed);
        }

        .hero-actions {
          display: flex;
          gap: var(--spacing-4);
          justify-content: center;
          flex-wrap: wrap;
        }

        .features {
          padding: var(--spacing-16) 0;
        }

        .section-title {
          font-size: var(--font-size-3xl);
          text-align: center;
          margin-bottom: var(--spacing-2);
        }

        .section-description {
          font-size: var(--font-size-lg);
          color: var(--color-muted-foreground);
          text-align: center;
          max-width: 600px;
          margin: 0 auto var(--spacing-12);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--spacing-6);
        }

        .feature-link {
          text-decoration: none;
        }

        .feature-link:hover {
          text-decoration: none;
        }

        .feature-card {
          height: 100%;
          transition: transform var(--transition), box-shadow var(--transition);
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .feature-icon {
          display: inline-block;
          font-size: var(--font-size-2xl);
          color: var(--color-primary);
          margin-bottom: var(--spacing-2);
        }

        .feature-cta {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-primary);
        }

        .stats {
          padding: var(--spacing-16) 0;
          background-color: var(--color-muted-100);
        }

        [data-theme="dark"] .stats {
          background-color: var(--color-muted-900);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-8);
          text-align: center;
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .stat-value {
          display: block;
          font-size: var(--font-size-4xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-primary);
          margin-bottom: var(--spacing-1);
        }

        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-muted-foreground);
          text-transform: uppercase;
          letter-spacing: var(--letter-spacing-wide);
        }
      `}</style>
    </div>
  );
}
