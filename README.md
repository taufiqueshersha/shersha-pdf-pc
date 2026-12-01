# Shersha PDF Studio — PC Desktop App (Sejda-Style 36 PDF Tools)

## Features Included (36 Tools)
- **Merge & Split**: Merge PDF, Alternate & Mix, Organize Pages, Extract Pages, Split by Pages, Split by Bookmarks, Split in Half (A3 -> 2x A4), Split by Size, Split by Text
- **Edit & Sign**: PDF Editor (Text, Draw, Whiteout, Highlight), Fill & Sign, Create Forms, Delete Pages, Remove Annotations
- **Compress & Scans**: Compress PDF (Quality / Target KB), Deskew Scans, OCR (Scan to Text via Tesseract)
- **Security**: Protect / Stamp Lock, Unlock PDF, Watermark PDF, Flatten PDF
- **Convert from PDF**: PDF to JPG/PNG, PDF to Word (.doc), PDF to Excel (.xlsx), PDF to PowerPoint (images), PDF to Text (.txt)
- **Convert to PDF**: JPG/PNG to PDF, Word (.docx) to PDF, HTML to PDF
- **Page Tools & Automate**: Rotate, Flip, Crop & Resize (A4/A3/A5/Letter), N-up (2-up/4-up), Page Numbers, Header & Footer, Bates Numbering, Grayscale, Edit Metadata, Extract Images, Create Bookmarks, Repair PDF, Rename by Content, Workflows

## Option 1: Windows PC par Direct Run Karein
1. Node.js install karein (https://nodejs.org/)
2. Is folder me CMD / PowerShell open karein:
   ```cmd
   npm install
   npm start
   ```
3. Windows `.exe` Installer banane ke liye:
   ```cmd
   npm run build-win
   ```
   Output `dist/` folder me `.exe` file ban jayegi.

## Option 2: GitHub Actions se Cloud me `.exe` Banayein (Bina Heavy Setup ke)
1. Is folder ko apne GitHub repo (`taufiqueshersha/shersha-pdf-pc`) me push karein.
2. GitHub par **Actions** tab me jayein -> **Build Shersha PDF Studio Windows PC App** run karein.
3. Build complete hone par `Shersha-PDF-Studio-Windows-EXE` download karein.
