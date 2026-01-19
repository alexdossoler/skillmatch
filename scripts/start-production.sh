#!/bin/bash
# Production startup script for SkillMatch

cd /home/ramon/vm/billiondollarapp

# Ensure prerender-manifest.json exists (Next.js 14 App Router bug workaround)
if [ ! -f .next/prerender-manifest.json ]; then
    echo "Creating prerender-manifest.json..."
    cat > .next/prerender-manifest.json << 'EOF'
{
  "version": 4,
  "routes": {},
  "dynamicRoutes": {},
  "preview": {
    "previewModeId": "dd25fb9ed6a798a9cc45fa4d3ba39377",
    "previewModeSigningKey": "2ccc475758de32d63b0d9ea053f6b9abc00b0d3c1a11ec6a749ee2321a9d304c",
    "previewModeEncryptionKey": "303e639a58fda2767b3622bad654650b8d8e1824ea160ffe4b61bd17c9bdebbf"
  },
  "notFoundRoutes": []
}
EOF
fi

# Start the production server
exec npm start -- -p 3000
