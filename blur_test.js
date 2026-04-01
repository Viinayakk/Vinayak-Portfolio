const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function testBlur() {
  const inputPath = path.join(__dirname, 'public/sequence/frame_000_delay-0.067s.png');
  const outputPath = path.join(__dirname, 'public/test_blur.png');

  try {
    const originalMetadata = await sharp(inputPath).metadata();
    
    // According to browser visual, ezgif watermark is at bottom right, 
    // approx 100-120x20 in size. We use a bounding box of 140x30 to be safe
    // and blur it robustly.
    const blurWidth = 140;
    const blurHeight = 30;
    
    const left = originalMetadata.width - blurWidth;
    const top = originalMetadata.height - blurHeight;

    const original = sharp(inputPath);
    
    // Extract the region to blur
    const blurredRegion = await original.clone()
      .extract({ left, top, width: blurWidth, height: blurHeight })
      .blur(15) // Apply strong blur
      .toBuffer();

    // Composite the blurred region back onto the original
    await original
      .composite([{ input: blurredRegion, top, left }])
      .toFile(outputPath);
      
    console.log(`Successfully created test blur at ${outputPath}`);
  } catch (err) {
    console.error('Error in blur test:', err);
  }
}

testBlur();
