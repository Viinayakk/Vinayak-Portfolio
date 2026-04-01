const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function processAllFrames() {
  const dirPath = path.join(__dirname, 'public/sequence');
  const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.png'));
  
  // Safe blur region size covering the whole ezgif watermark in corner
  const blurWidth = 140;
  const blurHeight = 35; // slightly larger to be completely secure

  console.log(`Starting blur process for ${files.length} frames...`);

  for (const file of files) {
    const inputPath = path.join(dirPath, file);
    // Overwriting the file directly with a temporary buffer
    try {
      const originalMetadata = await sharp(inputPath).metadata();
      
      const left = originalMetadata.width - blurWidth;
      const top = originalMetadata.height - blurHeight;
      
      // Load the buffer into memory so we can safely overwrite the file
      const originalBuffer = await sharp(inputPath).toBuffer();
      
      const blurredRegion = await sharp(originalBuffer)
        .extract({ left, top, width: blurWidth, height: blurHeight })
        .blur(15) // Apply strong blur
        .toBuffer();

      const finalBuffer = await sharp(originalBuffer)
        .composite([{ input: blurredRegion, top, left }])
        .toBuffer();
        
      // Write back to the same file
      fs.writeFileSync(inputPath, finalBuffer);
      process.stdout.write('.'); // simple progress indicator
    } catch (err) {
      console.error(`\nFailed to process ${file}:`, err);
    }
  }
  
  console.log('\nProcessing complete!');
}

processAllFrames();
