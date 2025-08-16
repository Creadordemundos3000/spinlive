# **App Name**: SpinLive

## Core Features:

- Token Purchase: Allow fans to purchase tokens via Stripe to use for roulette spins.
- Roulette Configuration: Enable models to configure their own roulette with prizes, probabilities, and costs.
- Spin Interface: Provide a roulette interface with a 'Spin' button and token counter.
- Content Delivery: Implement real-time delivery of exclusive content rewards (text, photo, audio, video) upon a winning spin.
- In-App Inbox: Display an in-app inbox for users to view their received rewards.
- Reactive Messaging: Optionally use a Genkit flow as a tool for reactiveMessage(spin) to generate short personalized text (tone 'flirty/affectionate').
- Model Grid: Show a home page displaying a grid of models with avatars, status, and price per spin.

## Style Guidelines:

- Primary color: Vibrant purple (#A050BE) to convey excitement and exclusivity.
- Background color: Dark gray (#222222) for a sleek, modern aesthetic.
- Accent color: Electric blue (#7DF9FF) for highlights and call-to-action buttons.
- Font: 'Space Grotesk' (sans-serif) for both headlines and body text to give the app a contemporary, techy, scientific feel.
- Use clean, minimalist icons to represent different content types (text, photo, audio, video).
- Employ a card-based layout with shadows for content display.
- Implement a smooth roulette wheel animation using requestAnimationFrame for the spin interface.