# Crossy Road (Three.js / React Three Fiber)

## Setup Notes (Windows / PowerShell)

When using **PowerShell** on Windows, you may need to temporarily bypass the execution policy to allow some tools to run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

This change is **temporary** and only applies to the current PowerShell session.

---

## Project Setup

This project uses **React Three Fiber** (Three.js with React).

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Visual Effects

Some meshes use **emissive materials** to create a glowing effect. The glow intensity can be adjusted using the `emissiveIntensity` property on the material.

---

## Truck Component (`Truck.tsx`)

### Overview

The `Truck` component represents a moving vehicle in the game. It is built using **Three.js primitives** and animated with custom React hooks.

The truck is composed of:

* A **black solid body** (main body + cabin)
* A **neon outline** rendered using edges
* Rotating **wheels**

---

### How It Works

#### 1. Movement & Animation

```ts
useVehicleAnimation(truck, direction, speed);
```

* Moves the truck horizontally across the scene
* Uses `direction` to determine forward/backward motion
* Speed is controlled by the `speed` prop

#### 2. Collision Detection

```ts
useHitDetection(truck, rowIndex);
```

* Detects collisions between the truck and the player
* Uses the `rowIndex` to determine the correct lane

---

### Truck Structure

#### Body

* Built using `BoxGeometry`
* Uses a **black `MeshStandardMaterial`**
* Receives and casts shadows

#### Neon Border

* Implemented using `EdgesGeometry` + `LineSegments`
* Uses a constant `NEON_COLOR`
* Multiple scaled edge layers are stacked to create a **thicker neon outline**
* This approach works reliably across all browsers (unlike `linewidth`)

#### Wheels

* Rendered using a reusable `Wheel` component
* Positioned relative to the truck body

---

### Why This Approach

* `EdgesGeometry` creates a clean, consistent outline
* Stacking scaled outlines allows control over border thickness
* Keeps the interior fully black while highlighting the silhouette
* Avoids z-fighting and unsupported WebGL features

---

### Customization

You can easily adjust:

* **Neon color** via the `NEON_COLOR` constant
* **Border thickness** by adding or removing outline layers
* **Speed and direction** using props

This makes the `Truck` component flexible and reusable for different lanes or difficulty levels.
