# SELIM UI

**A modern, reusable React component library built with React and TypeScript.**

SELIM UI is a lightweight component library designed to help developers build clean, consistent, and modern user interfaces with reusable components.

[![npm version](https://img.shields.io/npm/v/@seliimstone/ui.svg)](https://www.npmjs.com/package/@seliimstone/ui)
[![npm downloads](https://img.shields.io/npm/dm/@seliimstone/ui.svg)](https://www.npmjs.com/package/@seliimstone/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)

## Features

- Reusable React components
- Built with TypeScript
- Customizable variants and sizes
- Lightweight CSS styling
- React 18 and React 19 support
- Simple and consistent API

## Installation

Install SELIM UI using npm:

```bash
npm install @seliimstone/ui
```

## Quick Start

Import the components and stylesheet into your React application:

```tsx
import { Button, Badge, Card } from "@seliimstone/ui";
import "@seliimstone/ui/style.css";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <Card padding="lg" bordered hoverable>
        <h2>Welcome to SELIM UI</h2>

        <Badge variant="success" dot>
          Active
        </Badge>

        <p>Build better interfaces with reusable components.</p>

        <Button variant="primary" size="md">
          Get Started
        </Button>
      </Card>
    </div>
  );
}

export default App;
```

## Components

| Component | Description |
|---|---|
| Button | Customizable buttons with multiple variants and sizes |
| Badge | Small status and label indicators |
| Card | Flexible content containers |
| Input | Form input with labels, hints and error states |
| Modal | Customizable dialog windows |
| Switch | Toggle control for boolean settings |

**Release note:** Button, Badge and Card are available in the published `0.1.0` release. Input, Modal and Switch are included in the repository's `0.1.1` development release and will be available through npm after that version completes validation.

## Component Examples

### Button

```tsx
<Button variant="primary" size="lg">
  Primary Button
</Button>

<Button variant="outline">
  Outline Button
</Button>

<Button variant="danger">
  Delete
</Button>
```

Available variants: `primary`, `secondary`, `outline`, `ghost`, `danger`

Available sizes: `sm`, `md`, `lg`

### Badge

```tsx
<Badge variant="success" dot>
  Active
</Badge>

<Badge variant="warning">
  Pending
</Badge>

<Badge variant="danger">
  Error
</Badge>
```

Available variants: `default`, `primary`, `success`, `warning`, `danger`, `info`

### Card

```tsx
<Card padding="lg" bordered hoverable>
  <h3>Card Title</h3>
  <p>Your content goes here.</p>
</Card>
```

Available padding: `none`, `sm`, `md`, `lg`

### Input

```tsx
<Input
  label="Email"
  placeholder="Enter your email"
  hint="We will never share your email."
  fullWidth
/>
```

### Modal

```tsx
import { useState } from "react";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Welcome"
        description="This is a SELIM UI modal."
      >
        <p>Your modal content goes here.</p>
      </Modal>
    </>
  );
}
```

### Switch

```tsx
<Switch
  label="Enable notifications"
  description="Receive updates and announcements."
/>
```

## Development

Clone the repository:

```bash
git clone https://github.com/selimstone/selim-ui.git
cd selim-ui
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the library:

```bash
npm run build
```

## Tech Stack

- React
- TypeScript
- Vite
- CSS

## Contributing

Contributions, suggestions and bug reports are welcome.

Feel free to open an issue or submit a pull request.

## License

SELIM UI is licensed under the [MIT License](LICENSE).

---

**Created and maintained by [selimstone](https://github.com/selimstone).**

- GitHub: https://github.com/selimstone/selim-ui
- npm: https://www.npmjs.com/package/@seliimstone/ui