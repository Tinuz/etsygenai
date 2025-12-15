# EtsyGen.ai - AI-Powered Etsy Listing Generator

Generate professional Etsy listings with AI-powered text and images.

## 🚀 Features

- **Product Image Upload**: Upload raw product photos
- **Style References**: Add reference images for desired aesthetic
- **AI-Generated Listings**: Automatic title, description, and tags
- **Professional Photos**: AI-generated product photography in various settings
- **SEO Optimized**: Generated tags and descriptions optimized for Etsy search

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Framer Motion, Lucide Icons
- **AI Services**: 
  - OpenRouter (for text generation)
  - Fal.ai (for image generation)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🔑 API Keys

This application requires API keys from:
1. **OpenRouter** - For AI text generation (title, description, tags)
   - Get your key at: https://openrouter.ai/keys
2. **Fal.ai** - For AI image generation
   - Get your key at: https://fal.ai/dashboard

Keys are configured through the Settings modal in the app and stored in browser memory.

## 🌐 Deployment

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy (no environment variables needed - keys are client-side)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/etsygenai)

## 📝 Usage

1. **Upload Product Photo**: Upload a raw photo of your product
2. **Add Reference Images** (Optional): Upload style reference images
3. **Describe Setting**: Describe the desired photo style/background
4. **Generate**: Click to generate your complete Etsy listing
5. **Export**: Copy the generated content to your Etsy shop

## 🏗️ Project Structure

```
/src
  /app
    layout.tsx       # Root layout
    page.tsx         # Home page
  /components        # React components
  /services          # AI service integrations
  /utils             # Helper functions
  /types             # TypeScript types
  index.css          # Global styles
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## ⚠️ Note

This is a demo application. API usage costs will be incurred based on your usage of OpenRouter and Fal.ai services.
