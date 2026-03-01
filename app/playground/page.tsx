'use client';

import { useTheme } from '@/lib/ThemeProvider';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Checkbox from '@/components/ui/Checkbox';
import Badge from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { useThemeInit } from '@/lib/ThemeProvider';

const accentOptions = [
  { value: 'blue', label: 'Blue' },
  { value: 'purple', label: 'Purple' },
  { value: 'green', label: 'Green' },
  { value: 'orange', label: 'Orange' },
  { value: 'pink', label: 'Pink' },
];

const radiusOptions = [
  { value: '0', label: 'None (0px)' },
  { value: '4', label: 'Small (4px)' },
  { value: '8', label: 'Medium (8px)' },
  { value: '12', label: 'Large (12px)' },
  { value: '16', label: 'Extra Large (16px)' },
];

const shadowOptions = [
  { value: '0', label: 'None' },
  { value: '1', label: 'Small' },
  { value: '2', label: 'Medium' },
  { value: '3', label: 'Large' },
  { value: '4', label: 'Extra Large' },
];

export default function PlaygroundPage() {
  const { theme, setTheme, resetTheme } = useTheme();
  const { accentColors } = useThemeInit();

  return (
    <div className="page">
      <div className="container">
        <header className="page-header">
          <h1>Playground</h1>
          <p>Customize your theme in real-time</p>
        </header>

        <div className="playground-layout">
          {/* Controls Panel */}
          <aside className="controls-panel">
            <Card>
              <CardHeader>
                <CardTitle>Theme Controls</CardTitle>
                <CardDescription>Adjust your theme settings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="controls">
                  {/* Mode Toggle */}
                  <div className="control-group">
                    <label className="control-label">Mode</label>
                    <div className="mode-toggle">
                      <button
                        className={`mode-btn ${theme.mode === 'light' ? 'active' : ''}`}
                        onClick={() => setTheme({ mode: 'light' })}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2"/>
                          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        Light
                      </button>
                      <button
                        className={`mode-btn ${theme.mode === 'dark' ? 'active' : ''}`}
                        onClick={() => setTheme({ mode: 'dark' })}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Dark
                      </button>
                    </div>
                  </div>

                  {/* Accent Color */}
                  <div className="control-group">
                    <label className="control-label">Accent Color</label>
                    <div className="accent-colors">
                      {Object.entries(accentColors).map(([name, color]) => (
                        <button
                          key={name}
                          className={`accent-btn ${theme.accent === name ? 'active' : ''}`}
                          style={{ backgroundColor: color }}
                          onClick={() => setTheme({ accent: name as any })}
                          title={name}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Radius */}
                  <div className="control-group">
                    <label className="control-label">Border Radius</label>
                    <Select
                      options={radiusOptions}
                      value={String(theme.radius)}
                      onChange={(e) => setTheme({ radius: Number(e.target.value) })}
                    />
                  </div>

                  {/* Shadow */}
                  <div className="control-group">
                    <label className="control-label">Shadow</label>
                    <Select
                      options={shadowOptions}
                      value={String(theme.shadow)}
                      onChange={(e) => setTheme({ shadow: Number(e.target.value) })}
                    />
                  </div>

                  {/* Density */}
                  <div className="control-group">
                    <label className="control-label">Density</label>
                    <div className="density-toggle">
                      <button
                        className={`density-btn ${theme.density === 'compact' ? 'active' : ''}`}
                        onClick={() => setTheme({ density: 'compact' })}
                      >
                        Compact
                      </button>
                      <button
                        className={`density-btn ${theme.density === 'comfortable' ? 'active' : ''}`}
                        onClick={() => setTheme({ density: 'comfortable' })}
                      >
                        Comfortable
                      </button>
                    </div>
                  </div>

                  <Button variant="secondary" onClick={resetTheme} style={{ width: '100%' }}>
                    Reset to Default
                  </Button>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Preview Panel */}
          <div className="preview-panel">
            <Card>
              <CardHeader>
                <CardTitle>Live Preview</CardTitle>
                <CardDescription>See your changes in real-time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="preview-content">
                  {/* Form Elements */}
                  <div className="preview-section">
                    <h4>Form Elements</h4>
                    <div className="preview-grid">
                      <Input label="Email" placeholder="Enter your email" />
                      <Input label="Password" type="password" placeholder="Enter password" />
                      <Select
                        label="Country"
                        options={[
                          { value: 'us', label: 'United States' },
                          { value: 'uk', label: 'United Kingdom' },
                          { value: 'ca', label: 'Canada' },
                        ]}
                      />
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="preview-section">
                    <h4>Buttons</h4>
                    <div className="preview-row">
                      <Button>Primary</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="danger">Danger</Button>
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="preview-section">
                    <h4>Badges</h4>
                    <div className="preview-row">
                      <Badge variant="primary">Primary</Badge>
                      <Badge variant="success">Success</Badge>
                      <Badge variant="warning">Warning</Badge>
                      <Badge variant="danger">Danger</Badge>
                      <Badge variant="muted">Muted</Badge>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="preview-section">
                    <h4>Card</h4>
                    <Card style={{ maxWidth: '400px' }}>
                      <CardHeader>
                        <CardTitle>Sample Card</CardTitle>
                        <CardDescription>This card adapts to your theme</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p>The border radius, shadows, and colors all update based on your theme settings.</p>
                      </CardContent>
                      <CardFooter>
                        <Button size="sm">Action</Button>
                      </CardFooter>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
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

        .playground-layout {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: var(--spacing-6);
        }

        @media (max-width: 1024px) {
          .playground-layout {
            grid-template-columns: 1fr;
          }
        }

        .controls {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-6);
        }

        .control-group {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-2);
        }

        .control-label {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-foreground);
        }

        .mode-toggle, .density-toggle {
          display: flex;
          gap: var(--spacing-2);
        }

        .mode-btn, .density-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--spacing-2);
          padding: var(--spacing-2) var(--spacing-3);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          background: var(--color-muted-100);
          border: 1px solid var(--color-border);
          border-radius: var(--radius);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .mode-btn:hover, .density-btn:hover {
          background: var(--color-muted-200);
        }

        .mode-btn.active, .density-btn.active {
          background: var(--color-primary);
          color: white;
          border-color: var(--color-primary);
        }

        [data-theme="dark"] .mode-btn, [data-theme="dark"] .density-btn {
          background: var(--color-muted-800);
        }

        [data-theme="dark"] .mode-btn:hover, [data-theme="dark"] .density-btn:hover {
          background: var(--color-muted-700);
        }

        .accent-colors {
          display: flex;
          gap: var(--spacing-2);
        }

        .accent-btn {
          width: 2.5rem;
          height: 2.5rem;
          border: 2px solid transparent;
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: transform var(--transition-fast);
        }

        .accent-btn:hover {
          transform: scale(1.1);
        }

        .accent-btn.active {
          border-color: var(--color-foreground);
          box-shadow: 0 0 0 2px var(--color-surface);
        }

        .preview-content {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-8);
        }

        .preview-section h4 {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-muted-foreground);
          text-transform: uppercase;
          letter-spacing: var(--letter-spacing-wide);
          margin-bottom: var(--spacing-3);
        }

        .preview-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-4);
        }

        .preview-row {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-3);
          align-items: center;
        }
      `}</style>
    </div>
  );
}
