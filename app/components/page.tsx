'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import Checkbox from '@/components/ui/Checkbox';
import Switch from '@/components/ui/Switch';
import Badge from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import Modal from '@/components/ui/Modal';
import Skeleton from '@/components/ui/Skeleton';

const components = [
  { name: 'Button', component: 'Button', description: 'Interactive button with multiple variants' },
  { name: 'Input', component: 'Input', description: 'Text input field with validation' },
  { name: 'Textarea', component: 'Textarea', description: 'Multi-line text input' },
  { name: 'Select', component: 'Select', description: 'Dropdown selection component' },
  { name: 'Checkbox', component: 'Checkbox', description: 'Binary choice input' },
  { name: 'Switch', component: 'Switch', description: 'Toggle switch control' },
  { name: 'Badge', component: 'Badge', description: 'Status or label indicator' },
  { name: 'Card', component: 'Card', description: 'Content container with sections' },
  { name: 'Tabs', component: 'Tabs', description: 'Tabbed content navigation' },
  { name: 'Accordion', component: 'Accordion', description: 'Collapsible content panels' },
  { name: 'Modal', component: 'Modal', description: 'Dialog overlay' },
  { name: 'Skeleton', component: 'Skeleton', description: 'Loading placeholder' },
];

export default function ComponentsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [switchOn, setSwitchOn] = useState(false);
  const [checkboxChecked, setCheckboxChecked] = useState(false);

  return (
    <div className="page">
      <div className="container">
        <header className="page-header">
          <h1>Components</h1>
          <p>Explore our UI component library with live previews</p>
        </header>

        <Tabs defaultValue="button">
          <TabsList>
            {components.map((comp) => (
              <TabsTrigger key={comp.name} value={comp.name.toLowerCase()}>
                {comp.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="button">
            <Card>
              <CardHeader>
                <CardTitle>Button</CardTitle>
                <CardDescription>Interactive button with multiple variants</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <div className="preview-row">
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="outline">Outline</Button>
                  </div>
                  <div className="preview-row">
                    <Button size="sm">Small</Button>
                    <Button size="md">Medium</Button>
                    <Button size="lg">Large</Button>
                  </div>
                  <div className="preview-row">
                    <Button loading>Loading</Button>
                    <Button disabled>Disabled</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="input">
            <Card>
              <CardHeader>
                <CardTitle>Input</CardTitle>
                <CardDescription>Text input field with validation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Input label="Default" placeholder="Enter text..." />
                  <Input label="With Helper" helper="This is helper text" placeholder="Enter text..." />
                  <Input label="With Error" error="This field is required" placeholder="Enter text..." />
                  <Input label="Disabled" disabled placeholder="Disabled input" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="textarea">
            <Card>
              <CardHeader>
                <CardTitle>Textarea</CardTitle>
                <CardDescription>Multi-line text input</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Textarea label="Default" placeholder="Enter description..." />
                  <Textarea label="With Error" error="Description is too short" placeholder="Enter description..." />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="select">
            <Card>
              <CardHeader>
                <CardTitle>Select</CardTitle>
                <CardDescription>Dropdown selection component</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Select
                    label="Choose option"
                    options={[
                      { value: 'option1', label: 'Option 1' },
                      { value: 'option2', label: 'Option 2' },
                      { value: 'option3', label: 'Option 3' },
                    ]}
                  />
                  <Select
                    label="With Error"
                    error="Please select an option"
                    options={[
                      { value: '', label: 'Select...' },
                      { value: 'option1', label: 'Option 1' },
                      { value: 'option2', label: 'Option 2' },
                    ]}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="checkbox">
            <Card>
              <CardHeader>
                <CardTitle>Checkbox</CardTitle>
                <CardDescription>Binary choice input</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Checkbox
                    checked={checkboxChecked}
                    onChange={setCheckboxChecked}
                    label="I agree to the terms"
                  />
                  <Checkbox checked={true} onChange={() => {}} label="Checked option" />
                  <Checkbox checked={false} onChange={() => {}} label="Unchecked option" />
                  <Checkbox disabled checked={false} onChange={() => {}} label="Disabled unchecked" />
                  <Checkbox disabled checked onChange={() => {}} label="Disabled checked" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="switch">
            <Card>
              <CardHeader>
                <CardTitle>Switch</CardTitle>
                <CardDescription>Toggle switch control</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Switch checked={switchOn} onChange={setSwitchOn} label="Enable notifications" />
                  <Switch checked onChange={() => {}} label="Switch is on" />
                  <Switch checked={false} onChange={() => {}} label="Switch is off" />
                  <Switch disabled checked={false} onChange={() => {}} label="Disabled off" />
                  <Switch disabled checked onChange={() => {}} label="Disabled on" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="badge">
            <Card>
              <CardHeader>
                <CardTitle>Badge</CardTitle>
                <CardDescription>Status or label indicator</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <div className="badge-row">
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                    <Badge variant="muted">Muted</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="card">
            <Card>
              <CardHeader>
                <CardTitle>Card</CardTitle>
                <CardDescription>Content container with sections</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Card style={{ maxWidth: '400px' }}>
                    <CardHeader>
                      <CardTitle>Card Title</CardTitle>
                      <CardDescription>This is a card description</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>This is the card content. You can put any content here.</p>
                    </CardContent>
                    <CardFooter>
                      <Button size="sm">Action</Button>
                    </CardFooter>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tabs">
            <Card>
              <CardHeader>
                <CardTitle>Tabs</CardTitle>
                <CardDescription>Tabbed content navigation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Tabs defaultValue="tab1">
                    <TabsList>
                      <TabsTrigger value="tab1">Account</TabsTrigger>
                      <TabsTrigger value="tab2">Password</TabsTrigger>
                      <TabsTrigger value="tab3">Settings</TabsTrigger>
                    </TabsList>
                    <TabsContent value="tab1">Account settings content</TabsContent>
                    <TabsContent value="tab2">Password settings content</TabsContent>
                    <TabsContent value="tab3">General settings content</TabsContent>
                  </Tabs>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="accordion">
            <Card>
              <CardHeader>
                <CardTitle>Accordion</CardTitle>
                <CardDescription>Collapsible content panels</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Accordion>
                    <AccordionItem title="What is BrandKit?">
                      BrandKit is a comprehensive design system that provides tokens, components, and templates for building consistent, scalable UI.
                    </AccordionItem>
                    <AccordionItem title="How do I customize the theme?">
                      Use the Playground page to customize colors, radius, shadows, and density in real-time.
                    </AccordionItem>
                    <AccordionItem title="Can I export the tokens?">
                      Yes! Visit the Export page to copy or download your customized theme tokens.
                    </AccordionItem>
                  </Accordion>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="modal">
            <Card>
              <CardHeader>
                <CardTitle>Modal</CardTitle>
                <CardDescription>Dialog overlay</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                  <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Example Modal"
                    footer={
                      <>
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
                      </>
                    }
                  >
                    <p>This is a modal dialog example. You can put any content here.</p>
                  </Modal>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skeleton">
            <Card>
              <CardHeader>
                <CardTitle>Skeleton</CardTitle>
                <CardDescription>Loading placeholder</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="component-preview">
                  <div className="skeleton-row">
                    <Skeleton variant="circular" />
                    <div style={{ flex: 1 }}>
                      <Skeleton width="60%" />
                      <Skeleton width="80%" />
                    </div>
                  </div>
                  <Skeleton height="100px" variant="rectangular" />
                  <Skeleton width="100%" height="1rem" />
                  <Skeleton width="100%" height="1rem" />
                  <Skeleton width="70%" height="1rem" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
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

        .component-preview {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-6);
        }

        .preview-row {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-3);
          align-items: center;
        }

        .badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-2);
        }

        .skeleton-row {
          display: flex;
          gap: var(--spacing-4);
          align-items: center;
          margin-bottom: var(--spacing-4);
        }
      `}</style>
    </div>
  );
}
