// ExportUtils.ts - Helper functions to export assets
export const exportLogoAssets = () => {
  // Generate different sizes for mobile
  const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

  sizes.forEach(size => {
    // In production, you'd use a library like html-to-image or canvas
    console.log(`Exporting logo at ${size}x${size}px`);
  });
};

// For React Native/Expo, use this configuration
export const appConfig = {
  name: "CalcMaster",
  version: "1.0.0",
  icon: {
    android: {
      mdpi: "./assets/icons/icon-48x48.png",
      hdpi: "./assets/icons/icon-72x72.png",
      xhdpi: "./assets/icons/icon-96x96.png",
      xxhdpi: "./assets/icons/icon-144x144.png",
      xxxhdpi: "./assets/icons/icon-192x192.png"
    },
    ios: {
      small: "./assets/icons/icon-60x60.png",
      medium: "./assets/icons/icon-76x76.png",
      large: "./assets/icons/icon-120x120.png",
      xlarge: "./assets/icons/icon-152x152.png"
    }
  },
  splash: {
    backgroundColor: "#1f1f1f",
    image: "./assets/splash/splash.png",
    resizeMode: "contain"
  }
};
