# **App Name**: ChromaBlink

## Core Features:

- Interval Input: Native HTML number input to set the blinking interval in milliseconds, clamped between 50 and 5000, persisting in localStorage.
- Color Picker: Native HTML color input to select the div's fill color, persisting the choice in localStorage.
- Blinking Div: A fully rounded div element that blinks at the set interval, without shadows.
- Toggle Control: Button to pause and resume the blinking animation, preserving the selected interval and color. Persists its paused state in localStorage.
- Persistence Manager: Persist the application settings such as interval, color, and the toggle state by leveraging `localStorage`.

## Style Guidelines:

- Primary color: Deep sky blue (#00BFFF) for a clean and vibrant feel.
- Background color: Light cyan (#E0FFFF), a desaturated version of the primary to avoid clashing. 
- Accent color: Dodger blue (#1E90FF), analogous to the primary but slightly different in brightness and saturation, for the toggle control.
- Font: 'Inter', a grotesque-style sans-serif used for labels, values, and button text.
- The layout should be centered and responsive, styled using Tailwind CSS utility classes to ensure it adapts well to different screen sizes.
- The blinking effect will use smooth, instant toggling to enhance the visual experience.