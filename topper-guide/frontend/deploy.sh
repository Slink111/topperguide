#!/bin/bash

# This script deploys the Topper Guide frontend to Netlify or Vercel

# Install dependencies
echo "Installing dependencies..."
npm install

# Build the project
echo "Building the project..."
npm run build

# Deploy to Netlify (requires Netlify CLI)
if command -v netlify &> /dev/null
then
  echo "Deploying to Netlify..."
  netlify deploy --prod
else
  echo "Netlify CLI not found. Skipping Netlify deployment."
fi

# Deploy to Vercel (requires Vercel CLI)
if command -v vercel &> /dev/null
then
  echo "Deploying to Vercel..."
  vercel deploy --prod
else
  echo "Vercel CLI not found. Skipping Vercel deployment."
fi

echo "Deployment complete!"