'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

const colorPalettes = {
  primary: {
    name: 'Primary',
    colors: [
      { name: '50', value: '#f0f9ff' },
      { name: '100', value: '#e0f2fe' },
      { name: '200', value: '#bae6fd' },
      { name: '300', value: '#7dd3fc' },
      { name: '400', value: '#38bdf8' },
      { name: '500', value: '#0ea5e9' },
      { name: '600', value: '#0284c7' },
      { name: '700', value: '#0369a1' },
      { name: '800', value: '#075985' },
      { name: '900', value: '#0c4a6e' },
    ],
  },
  muted: {
    name: 'Muted',
    colors: [
      { name: '50', value: '#fafafa' },
      { name: '100', value: '#f4f4f5' },
      { name: '200', value: '#e4e4e7' },
      { name: '300', value: '#d4d4d8' },
      { name: '400', value: '#a1a1aa' },
      { name: '500', value: '#71717a' },
      { name: '600', value: '#52525b' },
      { name: '700', value: '#3f3f46' },
      { name: '800', value: '#27272a' },
      { name: '900', value: '#18181b' },
    ],
  },
  success: {
    name: 'Success',
    colors: [
      { name: '500', value: '#22c55e' },
    ],
  },
  warning: {
    name: 'Warning',
    colors: [
      { name: '500', value: '#f59e0b' },
    ],
  },
  danger: {
    name: 'Danger',
    colors: [
      { name: '500', value: '#ef4444' },
    ],
  },
};

const typography = [
  { name: 'h1', size: '3rem (48px)', weight: '600', lineHeight: '1.25' },
  { name: 'h2', size: '2.25rem (36px)', weight: '600', lineHeight: '1.25' },
  { name: 'h3', size: '1.875rem (30px)', weight: '600', lineHeight: '1.3' },
  { name: 'h4', size: '1.5rem (24px)', weight: '600', lineHeight: '1.35' },
  { name: 'h5', size: '1.25rem (20px)', weight: '600', lineHeight: '1.4' },
  { name: 'h6', size: '1.125rem (18px)', weight: '600', lineHeight: '1.5' },
  { name: 'body', size: '1rem (16px)', weight: '400', lineHeight: '1.5' },
  { name: 'small', size: '0.875rem (14px)', weight: '400', lineHeight: '1.5' },
  { name: 'xs', size: '0.75rem (12px)', weight: '400', lineHeight: '1.5' },
];

const spacing = [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];

const radii = [
  { name: 'none', value: '0' },
  { name: 'sm', value: '4px' },
  { name: 'default', value: '6px' },
  { name: 'md', value: '8px' },
  { name: 'lg', value: '12px' },
  { name: 'xl', value: '16px' },
  { name: '2xl', value: '24px' },
  { name: 'full', value: '9999px' },
];

function copyToClipboard(text: string) {
  navigator.clipboard.writeText(text);
}

export default function TokensPage() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleCopy = (token: string, name: string) => {
    copyToClipboard(token);
    setCopiedToken(name);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <div className="page">
      <div className="container">
        <header className="page-header">
          <h1>Design Tokens</h1>
          <p>Single source of truth for all design decisions</p>
        </header>

        {/* Colors */}
        <section className="token-section">
          <h2>Colors</h2>
          <div className="color-palettes">
            {Object.entries(colorPalettes).map(([key, palette]) => (
              <Card key={key}>
                <CardHeader>
                  <CardTitle>{palette.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="color-grid">
                    {palette.colors.map((color) => (
                      <button
                        key={color.name}
                        className="color-swatch"
                        onClick={() => handleCopy(color.value, `${key}-${color.name}`)}
                        title="Click to copy"
                      >
                        <div
                          className="color-preview"
                          style={{ backgroundColor: color.value }}
                        />
                        <div className="color-info">
                          <span className="color-name">{color.name}</span>
                          <span className="color-value">{color.value}</span>
                          {copiedToken === `${key}-${color.name}` && (
                            <span className="copied-badge">Copied!</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="token-section">
          <h2>Typography</h2>
          <Card>
            <CardContent>
              <div className="typography-table">
                {typography.map((item) => (
                  <div key={item.name} className="typography-row">
                    <span className="type-name">{item.name}</span>
                    <span className="type-size">{item.size}</span>
                    <span className="type-weight">Weight: {item.weight}</span>
                    <span className="type-line">Line: {item.lineHeight}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopy(`--font-size-${item.name}`, item.name)}
                    >
                      {copiedToken === item.name ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Spacing */}
        <section className="token-section">
          <h2>Spacing</h2>
          <Card>
            <CardContent>
              <div className="spacing-grid">
                {spacing.map((value) => (
                  <div key={value} className="spacing-item">
                    <div
                      className="spacing-preview"
                      style={{ width: `${value}px`, height: '32px' }}
                    />
                    <span className="spacing-value">{value}px</span>
                    <span className="spacing-token">var(--spacing-{value / 4})</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopy(`var(--spacing-${value / 4})`, `spacing-${value}`)}
                    >
                      {copiedToken === `spacing-${value}` ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Radii */}
        <section className="token-section">
          <h2>Border Radius</h2>
          <Card>
            <CardContent>
              <div className="radii-grid">
                {radii.map((radius) => (
                  <div key={radius.name} className="radius-item">
                    <div
                      className="radius-preview"
                      style={{ borderRadius: radius.value }}
                    />
                    <span className="radius-name">{radius.name}</span>
                    <span className="radius-value">{radius.value}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopy(`var(--radius-${radius.name})`, `radius-${radius.name}`)}
                    >
                      {copiedToken === `radius-${radius.name}` ? 'Copied!' : 'Copy'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      <style jsx>{`
        .page {
          padding: var(--spacing-8) 0 var(--spacing-24);
        }

        .page-header {
          margin-bottom: var(--spacing-12);
        }

        .page-header h1 {
          font-size: var(--font-size-4xl);
          margin-bottom: var(--spacing-2);
        }

        .page-header p {
          font-size: var(--font-size-lg);
          color: var(--color-muted-foreground);
        }

        .token-section {
          margin-bottom: var(--spacing-12);
        }

        .token-section h2 {
          font-size: var(--font-size-2xl);
          margin-bottom: var(--spacing-4);
        }

        .color-palettes {
          display: grid;
          gap: var(--spacing-6);
        }

        .color-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: var(--spacing-2);
        }

        .color-swatch {
          background: none;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: var(--spacing-2);
          cursor: pointer;
          transition: transform var(--transition-fast);
        }

        .color-swatch:hover {
          transform: scale(1.02);
        }

        .color-preview {
          height: 48px;
          border-radius: var(--radius-sm);
          margin-bottom: var(--spacing-2);
        }

        .color-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .color-name {
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
        }

        .color-value {
          font-size: var(--font-size-xs);
          color: var(--color-muted-foreground);
          font-family: var(--font-mono);
        }

        .copied-badge {
          font-size: var(--font-size-xs);
          color: var(--color-success);
          font-weight: var(--font-weight-medium);
        }

        .typography-table {
          display: flex;
          flex-direction: column;
        }

        .typography-row {
          display: grid;
          grid-template-columns: 80px 150px 100px 80px 1fr;
          gap: var(--spacing-4);
          align-items: center;
          padding: var(--spacing-3) 0;
          border-bottom: 1px solid var(--color-border);
        }

        .typography-row:last-child {
          border-bottom: none;
        }

        .type-name {
          font-weight: var(--font-weight-semibold);
        }

        .type-size, .type-weight, .type-line {
          font-size: var(--font-size-sm);
          color: var(--color-muted-foreground);
          font-family: var(--font-mono);
        }

        .spacing-grid {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-4);
        }

        .spacing-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-2);
        }

        .spacing-preview {
          background-color: var(--color-primary);
          border-radius: var(--radius-sm);
          min-width: 4px;
        }

        .spacing-value {
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
        }

        .spacing-token {
          font-size: var(--font-size-xs);
          color: var(--color-muted-foreground);
          font-family: var(--font-mono);
        }

        .radii-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: var(--spacing-4);
        }

        .radius-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-2);
        }

        .radius-preview {
          width: 64px;
          height: 64px;
          background-color: var(--color-primary);
        }

        .radius-name {
          font-weight: var(--font-weight-medium);
          font-size: var(--font-size-sm);
        }

        .radius-value {
          font-size: var(--font-size-xs);
          color: var(--color-muted-foreground);
          font-family: var(--font-mono);
        }
      `}</style>
    </div>
  );
}
