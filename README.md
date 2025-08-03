# My Stagehand App – Image Stretch Test

This project is a **sample testing application** built with [Stagehand](https://browserbase.io/) and [Jest](https://jestjs.io/). It uses the `image-stretch-detector` package to automatically check if images on a website look stretched ( in other words visually distorted).

It is meant to **demonstrate how to use the core package** inside a real testing setup.

## What It Does

- Opens a website (like [renty.ae](https://renty.ae)) in a browser
- Selects specific images using CSS selectors (which are selected by user)
- Uses `image-stretch-detector` package to compare:
  - **Displayed aspect ratio** vs **Natural aspect ratio**
- Logs results to the console
- Returns a boolean on whether the images are stretched or not

---

## Setup Instructions

### 1. Clone the Repository

```
git clone https://github.com/Waleed-Murad-03/my-stagehand-app.git
cd my-stagehand-app
```

### 2. Install Dependencies

```
npm install
```

### 3. Link the core package

```
cd path/to/image-stretch-detector
npm link

cd path/to/my-stagehand-app
npm link image-stretch-detector
```

## Run The Test

```
npm run test
```

This will:

- Launch the browser using Stagehand
- Go to https://renty.ae
- Check the selected images
- Show stretch results in the terminal
