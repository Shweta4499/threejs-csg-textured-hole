# 🧱 threejs-csg-textured-hole

A **Three.js + CSG (Constructive Solid Geometry)** demo showing how to:
- Create an extruded rectangular block,
- Combine or subtract circular geometry using `three-csg-ts`,
- Apply **real textures** (`wall.png`) that persist after CSG,
- Add lights, shadows, and camera controls for interactivity.

This example helps understand how **CSG, textures, and geometry** interact in Three.js.

---

## 🖼️ Output Preview

Here’s the rendered output 👇  
*(Image is loaded from the public folder in this project)*  

<p align="center">
  <img src="./public/output/substract.png" alt="CSG textured hole result" width="600"/>
</p>


---

## 🚀 Tech Stack

- **Three.js** — 3D rendering engine  
- **three-csg-ts** — Boolean geometry operations  
- **OrbitControls** — Camera control  
- **Vite + TypeScript** — Fast development setup  

---

## ⚙️ Setup Instructions

Clone and run locally:

```bash
# Clone the repo
git clone https://github.com/<your-username>/threejs-csg-textured-hole.git

# Navigate to project
cd threejs-csg-textured-hole

# Install dependencies
npm install

# Start the dev server
npm run dev
