'use client';

import { useState } from 'react';
import { useTheme } from '@/lib/ThemeProvider';
import Button from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export default function ExportPage() {
  const { theme } = useTheme();
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const rootTokens = `:root {
  /* Accent Color */
  --color-primary: ${theme.accent === 'blue' ? '#0ea5e9' : theme.accent === 'purple' ? '#8b5cf6' : theme.accent === 'green' ? '#22c55e' : theme.accent === 'orange' ? '#f97316' : '#ec4899'};
  --color-primary-hover: ${theme.accent === 'blue' ? '#0284c7' : theme.accent === 'purple' ? '#7c3aed' : theme.accent === 'green' ? '#16a34a' : theme.accent === 'orange' ? '#ea580c' : '#db2777'};
  
  /* Border Radius */
  --radius-current: ${theme.radius}px;
  
  /* Shadow */
  --shadow-current: ${theme.shadow === 0 ? 'none' : theme.shadow === 1 ? '0 1px 2px 0 rgb(0 0 0 / 0.05)' : theme.shadow === 2 ? '0 1px 3px 0 rgb(0 0 0 / 0.1)' : theme.shadow === 3 ? '0 10px 15px -3px rgb(0 0 0 / 0.1)' : '0 20px 25px -5px rgb(0 0 0 / 0.1)'};
  
  /* Density */
  --spacing-3: ${theme.density === 'compact' ? '0.5rem' : '0.75rem'};
  --spacing-4: ${theme.density === 'compact' ? '0.75rem' : '1rem'};
}`;

  const darkTheme = `[data-theme="dark"] {
  --color-muted: var(--color-muted-800);
  --color-muted-foreground: var(--color-muted-200);
  --color-background: var(--color-muted-950);
  --color-foreground: var(--color-muted-50);
  --color-surface: var(--color-muted-900);
  --color-surface-elevated: var(--color-muted-800);
  --color-border: var(--color-muted-700);
  --color-border-strong: var(--color-muted-600);
}`;

  const componentStyles = `/* Button Base */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  font-family: var(--font-sans);
  font-weight: var(--font-weight-medium);
  border: none;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  border-radius: var(--radius-current);
}

/* Input Base */
.input {
  height: 2.5rem;
  padding: 0 var(--spacing-3);
  font-family: var(--font-sans);
  font-size: var(--font-size-base);
  color: var(--color-foreground);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-current);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-100);
}

/* Card Base */
.card {
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-current);
  box-shadow: var(--shadow-current);
}`;

  const downloadJSON = () => {
    const data = {
      theme: theme,
      tokens: {
        color: {
          primary: theme.accent === 'blue' ? '#0ea5e9' : theme.accent === 'purple' ? '#8b5cf6' : theme.accent === 'green' ? '#22c55e' : theme.accent === 'orange' ? '#f97316' : '#ec4899',
        },
        radius: theme.radius,
        shadow: theme.shadow,
        density: theme.density,
      },
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'brandkit-theme.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page">
      <div className="container">
        <header className="page-header">
          <h1>Export</h1>
          <p>Copy or download your customized theme tokens</p>
        </header>

        <div className="export-grid">
          {/* Root Tokens */}
          <Card>
            <CardHeader>
              <CardTitle>Root Tokens</CardTitle>
              <CardDescription>CSS custom properties for your theme</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="code-block">{rootTokens}</pre>
              <Button 
                variant="secondary" 
                onClick={() => copyToClipboard(rootTokens, 'root')}
              >
                {copiedSection === 'root' ? 'Copied!' : 'Copy to Clipboard'}
              </Button>
            </CardContent>
          </Card>

          {/* Dark Theme */}
          <Card>
            <CardHeader>
              <CardTitle>Dark Theme Override</CardTitle>
              <CardDescription>Dark mode CSS custom properties</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="code-block">{darkTheme}</pre>
              <Button 
                variant="secondary" 
                onClick={() => copyToClipboard(darkTheme, 'dark')}
              >
                {copiedSection === 'dark' ? 'Copied!' : 'Copy to Clipboard'}
              </Button>
            </CardContent>
          </Card>

          {/* Component Styles */}
          <Card>
            <CardHeader>
              <CardTitle>Component Base Styles</CardTitle>
              <CardDescription>Base styles for Button, Input, Card</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="code-block">{componentStyles}</pre>
              <Button 
                variant="secondary" 
                onClick={() => copyToClipboard(componentStyles, 'components')}
              >
                {copiedSection === 'components' ? 'Copied!' : 'Copy to Clipboard'}
              </Button>
            </CardContent>
          </Card>

          {/* Download JSON */}
          <Card>
            <CardHeader>
              <CardTitle>Download as JSON</CardTitle>
              <CardDescription>Export your theme configuration</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="download-desc">
                Download your theme settings as a JSON file for use in other projects or to save your configuration.
              </p>
              <Button onClick={downloadJSON}>
                Download JSON
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        .page {
          padding: var(--spacing-8) 0 var(--spacing-24);
        }

        .page-header {
          margin-bottom: var(--spacing-8);
        }

        .page-header h1 {
          font-size: var(--font-size-4xl);
          margin-bottom: var(--spacing-2);
        }

        .page-header p {
          font-size: var(--font-size-lg);
          color: var(--color-muted-foreground);
        }

        .export-grid {
          display: grid;
          gap: var(--spacing-6);
        }

        .code-block {
          background-color: var(--color-muted-900);
          color: var(--color-muted-100);
          padding: var(--spacing-4);
          border-radius: var(--radius-md);
          font-family: var(--font-mono);
          font-size: var(--font-size-sm);
          overflow-x: auto;
          margin-bottom: var(--spacing-4);
          max-height: 300px;
          overflow-y: auto;
        }

        .download-desc {
          color: var(--color-muted-foreground);
          margin-bottom: var(--spacing-4);
        }
      `}</style>
    </div>
  );
}
