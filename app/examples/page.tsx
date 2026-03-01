'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Checkbox from '@/components/ui/Checkbox';
import Badge from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';

const examples = [
  {
    id: 'pricing',
    title: 'Pricing Page',
    description: 'Subscription pricing tiers with features comparison',
  },
  {
    id: 'dashboard',
    title: 'Admin Dashboard',
    description: 'Simple analytics dashboard with stats and tables',
  },
  {
    id: 'checkout',
    title: 'Checkout Form',
    description: 'Multi-step checkout flow with validation',
  },
];

export default function ExamplesPage() {
  const [activeExample, setActiveExample] = useState('pricing');

  return (
    <div className="page">
      <div className="container">
        <header className="page-header">
          <h1>Examples</h1>
          <p>Real-world pages built with BrandKit components</p>
        </header>

        <div className="examples-nav">
          {examples.map((example) => (
            <button
              key={example.id}
              className={`example-tab ${activeExample === example.id ? 'active' : ''}`}
              onClick={() => setActiveExample(example.id)}
            >
              {example.title}
            </button>
          ))}
        </div>

        {activeExample === 'pricing' && <PricingExample />}
        {activeExample === 'dashboard' && <DashboardExample />}
        {activeExample === 'checkout' && <CheckoutExample />}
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

        .examples-nav {
          display: flex;
          gap: var(--spacing-2);
          margin-bottom: var(--spacing-8);
          border-bottom: 1px solid var(--color-border);
        }

        .example-tab {
          padding: var(--spacing-3) var(--spacing-4);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-muted-foreground);
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .example-tab:hover {
          color: var(--color-foreground);
        }

        .example-tab.active {
          color: var(--color-primary);
          border-bottom-color: var(--color-primary);
        }
      `}</style>
    </div>
  );
}

function PricingExample() {
  return (
    <div className="example">
      <Card>
        <CardContent>
          <div className="pricing-header">
            <h2>Simple, transparent pricing</h2>
            <p>Choose the plan that's right for you</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <Badge variant="muted">Starter</Badge>
              <div className="price">
                <span className="amount">$9</span>
                <span className="period">/month</span>
              </div>
              <p className="price-desc">Perfect for individuals</p>
              <ul className="features">
                <li>✓ 5 projects</li>
                <li>✓ 10GB storage</li>
                <li>✓ Basic support</li>
              </ul>
              <Button style={{ width: '100%' }}>Get Started</Button>
            </div>
            <div className="pricing-card featured">
              <Badge variant="primary">Popular</Badge>
              <div className="price">
                <span className="amount">$29</span>
                <span className="period">/month</span>
              </div>
              <p className="price-desc">Best for small teams</p>
              <ul className="features">
                <li>✓ Unlimited projects</li>
                <li>✓ 100GB storage</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced analytics</li>
              </ul>
              <Button style={{ width: '100%' }}>Get Started</Button>
            </div>
            <div className="pricing-card">
              <Badge variant="muted">Enterprise</Badge>
              <div className="price">
                <span className="amount">$99</span>
                <span className="period">/month</span>
              </div>
              <p className="price-desc">For large organizations</p>
              <ul className="features">
                <li>✓ Everything in Pro</li>
                <li>✓ Unlimited storage</li>
                <li>✓ 24/7 dedicated support</li>
                <li>✓ Custom integrations</li>
              </ul>
              <Button variant="secondary" style={{ width: '100%' }}>Contact Sales</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        .pricing-header {
          text-align: center;
          margin-bottom: var(--spacing-12);
        }

        .pricing-header h2 {
          font-size: var(--font-size-3xl);
          margin-bottom: var(--spacing-2);
        }

        .pricing-header p {
          color: var(--color-muted-foreground);
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-6);
        }

        .pricing-card {
          padding: var(--spacing-6);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-current);
          text-align: center;
        }

        .pricing-card.featured {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-lg);
        }

        .price {
          margin: var(--spacing-4) 0;
        }

        .amount {
          font-size: var(--font-size-4xl);
          font-weight: var(--font-weight-bold);
        }

        .period {
          color: var(--color-muted-foreground);
        }

        .price-desc {
          color: var(--color-muted-foreground);
          margin-bottom: var(--spacing-4);
        }

        .features {
          list-style: none;
          text-align: left;
          margin-bottom: var(--spacing-6);
        }

        .features li {
          padding: var(--spacing-2) 0;
          color: var(--color-muted-foreground);
        }
      `}</style>
    </div>
  );
}

function DashboardExample() {
  const stats = [
    { label: 'Total Users', value: '12,345', change: '+12%' },
    { label: 'Revenue', value: '$45,678', change: '+8%' },
    { label: 'Active Sessions', value: '1,234', change: '+23%' },
    { label: 'Conversion Rate', value: '3.45%', change: '-2%' },
  ];

  return (
    <div className="example">
      <Card>
        <CardHeader>
          <CardTitle>Dashboard Overview</CardTitle>
          <CardDescription>Welcome back! Here's what's happening today.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="stats-grid">
            {stats.map((stat, i) => (
              <div key={i} className="stat-card">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
                <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                  {stat.change}
                </span>
              </div>
            ))}
          </div>

          <div className="table-section">
            <h3>Recent Activity</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Action</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>John Doe</td>
                  <td>Created project</td>
                  <td>2 hours ago</td>
                  <td><Badge variant="success">Success</Badge></td>
                </tr>
                <tr>
                  <td>Jane Smith</td>
                  <td>Updated settings</td>
                  <td>5 hours ago</td>
                  <td><Badge variant="success">Success</Badge></td>
                </tr>
                <tr>
                  <td>Bob Wilson</td>
                  <td>Failed login</td>
                  <td>1 day ago</td>
                  <td><Badge variant="danger">Failed</Badge></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-4);
          margin-bottom: var(--spacing-8);
        }

        .stat-card {
          padding: var(--spacing-4);
          background: var(--color-muted-50);
          border-radius: var(--radius-md);
        }

        [data-theme="dark"] .stat-card {
          background: var(--color-muted-800);
        }

        .stat-label {
          display: block;
          font-size: var(--font-size-sm);
          color: var(--color-muted-foreground);
          margin-bottom: var(--spacing-1);
        }

        .stat-value {
          display: block;
          font-size: var(--font-size-2xl);
          font-weight: var(--font-weight-bold);
        }

        .stat-change {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
        }

        .stat-change.positive {
          color: var(--color-success);
        }

        .stat-change.negative {
          color: var(--color-danger);
        }

        .table-section h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-4);
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table th,
        .data-table td {
          padding: var(--spacing-3);
          text-align: left;
          border-bottom: 1px solid var(--color-border);
        }

        .data-table th {
          font-weight: var(--font-weight-semibold);
          color: var(--color-muted-foreground);
        }
      `}</style>
    </div>
  );
}

function CheckoutExample() {
  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    remember: false,
  });

  return (
    <div className="example">
      <Card>
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
          <CardDescription>Complete your purchase</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="checkout-grid">
            <div className="form-section">
              <h3>Payment Details</h3>
              <div className="form-grid">
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e: any) => setFormData({ ...formData, email: e.target.value })}
                />
                <Input
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  value={formData.cardNumber}
                  onChange={(e: any) => setFormData({ ...formData, cardNumber: e.target.value })}
                />
                <div className="form-row">
                  <Input
                    label="Expiry"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={(e: any) => setFormData({ ...formData, expiry: e.target.value })}
                  />
                  <Input
                    label="CVC"
                    placeholder="123"
                    value={formData.cvc}
                    onChange={(e: any) => setFormData({ ...formData, cvc: e.target.value })}
                  />
                </div>
                <Checkbox
                  checked={formData.remember}
                  onChange={(checked: boolean) => setFormData({ ...formData, remember: checked })}
                  label="Save card for future purchases"
                />
              </div>
            </div>
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-item">
                <span>Pro Plan (Monthly)</span>
                <span>$29.00</span>
              </div>
              <div className="summary-item">
                <span>Tax</span>
                <span>$2.61</span>
              </div>
              <div className="summary-divider" />
              <div className="summary-item total">
                <span>Total</span>
                <span>$31.61</span>
              </div>
              <Button style={{ width: '100%', marginTop: 'var(--spacing-4)' }}>
                Pay $31.61
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: var(--spacing-8);
        }

        @media (max-width: 768px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }
        }

        .form-section h3,
        .order-summary h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--spacing-4);
        }

        .form-grid {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-4);
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-4);
        }

        .order-summary {
          padding: var(--spacing-4);
          background: var(--color-muted-50);
          border-radius: var(--radius-md);
          height: fit-content;
        }

        [data-theme="dark"] .order-summary {
          background: var(--color-muted-800);
        }

        .summary-item {
          display: flex;
          justify-content: space-between;
          padding: var(--spacing-2) 0;
        }

        .summary-item.total {
          font-weight: var(--font-weight-bold);
          font-size: var(--font-size-lg);
        }

        .summary-divider {
          height: 1px;
          background: var(--color-border);
          margin: var(--spacing-2) 0;
        }
      `}</style>
    </div>
  );
}
