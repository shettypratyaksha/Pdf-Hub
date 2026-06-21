# Merge PDF Implementation Guide

## Component Architecture

### Page Flow

```
App.tsx
├── Route: /merge-pdf
│   └── Mergepdf.tsx (Main Controller)
│       ├── State Management (files, isLoading, showProgress)
│       ├── Handlers (addFiles, removeFile, dragEnd, merge)
│       └── Conditional Rendering
│           ├── UploadZone (if no files)
│           └── File Workspace (if files selected)
│               ├── UploadZone (add more files)
│               ├── DndContext (drag-and-drop)
│               │   └── SortablePDFCard x N
│               │       └── PDFCard
│               │           ├── usePdfPreview
│               │           └── getFileInfo
│               ├── MergeSidebar (desktop)
│               ├── MergeSidebar (mobile)
│               └── ProgressModal
│
└── Route: /merge-success
    └── MergeSuccess.tsx
        ├── Auto-download effect
        ├── SuccessStats
        └── ContinueTools
            └── Tool navigation
```

---

## State Management Pattern

### Main Page State
```typescript
const [files, setFiles] = useState<File[]>([]);
const [isLoading, setIsLoading] = useState(false);
const [showProgress, setShowProgress] = useState(false);

// Computed state
const stats = useMemo(() => ({
  fileCount: files.length,
  totalPages: calculatePages(files),
  totalSizeBytes: files.reduce((sum, f) => sum + f.size, 0)
}), [files]);
```

### localStorage Data
```typescript
// Merge result
localStorage.setItem("mergedPdf", JSON.stringify(pdfBytes))

// Merge statistics
localStorage.setItem("mergeStats", JSON.stringify({
  fileCount: number,
  totalPages: number,
  outputSize: string
}))
```

---

## Component Communication

### Props Flow (Top-down)

```
Mergepdf.tsx
├─ files[] ──────────────────→ [Used in multiple children]
├─ isLoading ────────────────→ UploadZone, MergeSidebar, ProgressModal
├─ showProgress ─────────────→ ProgressModal
├─ stats ────────────────────→ MergeSidebar (both versions)
└─ handlers
    ├─ onFilesAdded ─────────→ UploadZone
    ├─ onRemove ─────────────→ PDFCard
    ├─ onMerge ──────────────→ MergeSidebar
    └─ onDragEnd ────────────→ DndContext
```

### Event Flow (Bottom-up)

```
User Action
├─ Click file input ─────→ onChange ─→ handleAddFiles ─→ setFiles
├─ Drag files ───────────→ onDrop ──→ handleAddFiles ─→ setFiles
├─ Click remove button ──→ onClick ─→ handleRemoveFile ─→ setFiles
├─ Reorder files ────────→ onDragEnd ─→ arrayMove ─→ setFiles
└─ Click merge button ───→ onClick ─→ handleMerge
                             ├─ Validate (2+ files)
                             ├─ Show progress modal
                             ├─ Call mergePDFs()
                             ├─ Calculate stats
                             ├─ Store in localStorage
                             └─ Navigate to success page
```

---

## Adding New PDF Tools

### Step 1: Create Tool Component

```typescript
// src/pages/CompressPDF.tsx
export default function CompressPDF() {
  return <div>Compress Tool</div>
}
```

### Step 2: Add Route

```typescript
// src/App.tsx
import CompressPDF from "./pages/CompressPDF";

<Route path="/compress-pdf" element={<CompressPDF />} />
```

### Step 3: Update ContinueTools

```typescript
// src/components/ContinueTools.tsx
const tools: Tool[] = [
  {
    id: "compress",
    name: "Compress PDF",
    description: "...",
    icon: Zap,
    route: "/compress-pdf",
    comingSoon: false  // ← Set to false when ready
  },
  // ... other tools
]
```

---

## Extending PDF Functionality

### Adding Page Count to Thumbnails

Current implementation uses regex estimate. For precise count:

```typescript
// src/hooks/usePdfPreview.ts (enhancement)

// Currently: regex-based estimate
const pageCount = (text.match(/\/Type\s*\/Page[^s]/g) || []).length;

// Better: Use pdfjs page count
const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
const pageCount = pdf.numPages; // ← More accurate
```

### Adding File Upload Progress

```typescript
// Track upload progress for large files
const handleAddFiles = (newFiles: File[]) => {
  newFiles.forEach(file => {
    const reader = new FileReader();
    reader.onprogress = (e) => {
      const progress = (e.loaded / e.total) * 100;
      console.log(`Uploading: ${progress}%`);
    };
    reader.readAsArrayBuffer(file);
  });
};
```

### Adding Merge Error Recovery

```typescript
// src/services/pdfService.ts (enhancement)

export async function mergePDFsWithRecovery(files: File[]) {
  try {
    return await mergePDFs(files);
  } catch (error) {
    // Retry with reduced file set
    if (error.message.includes("memory")) {
      return await mergePDFsChunked(files, 3); // 3 at a time
    }
    throw error;
  }
}

async function mergePDFsChunked(files: File[], chunkSize: number) {
  const results = [];
  for (let i = 0; i < files.length; i += chunkSize) {
    const chunk = files.slice(i, i + chunkSize);
    const mergedChunk = await mergePDFs(chunk);
    results.push(mergedChunk);
  }
  return results;
}
```

---

## Styling Customization

### Color Scheme
```typescript
// Primary Red (CTAs)
bg-red-500 hover:bg-red-600

// Backgrounds
bg-white dark:bg-gray-800
bg-gray-50 dark:bg-gray-900

// Text
text-gray-900 dark:text-white
text-gray-600 dark:text-gray-300
```

### Spacing
```typescript
// Use Tailwind's spacing scale
p-4 md:p-6 lg:p-8
gap-4 md:gap-6 lg:gap-8
py-8 md:py-12
```

### Animations
```typescript
// Framer Motion patterns
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.5, delay: 0.2 }}

whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

---

## Performance Optimization

### Code Splitting
```typescript
// Lazy load tool pages
const CompressPDF = lazy(() => import("./pages/CompressPDF"));
const SplitPDF = lazy(() => import("./pages/SplitPDF"));

<Suspense fallback={<div>Loading...</div>}>
  <CompressPDF />
</Suspense>
```

### Image Optimization
```typescript
// PDFs as thumbnails are already optimized with:
// - JPEG format (0.8 quality)
// - Limited size (1.5 scale viewport)
// - Canvas rendering (native optimization)
```

### Bundle Analysis
```bash
npm install --save-dev rollup-plugin-visualizer
# Add to vite.config.ts and analyze bundle
```

---

## Testing Strategy

### Unit Tests (Component Level)
```typescript
// Test PDFCard with mock file
test("PDFCard displays file info", () => {
  const mockFile = new File(["pdf"], "test.pdf");
  render(<PDFCard file={mockFile} index={0} onRemove={() => {}} />);
  expect(screen.getByText("test.pdf")).toBeInTheDocument();
});
```

### Integration Tests (Page Level)
```typescript
// Test full merge workflow
test("Merge PDF workflow", async () => {
  // Upload files
  // Verify cards appear
  // Drag to reorder
  // Click merge
  // Verify success page
});
```

### E2E Tests (User Flow)
```typescript
// Cypress/Playwright
cy.visit("/merge-pdf");
cy.get("input[type=file]").selectFile("sample1.pdf");
cy.get("input[type=file]").selectFile("sample2.pdf");
cy.contains("Merge PDF").click();
cy.url().should("include", "/merge-success");
```

---

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Full Support |
| Firefox | 88+ | ✅ Full Support |
| Safari | 14+ | ✅ Full Support |
| Edge | 90+ | ✅ Full Support |
| Mobile Safari | 14+ | ✅ Full Support |
| Chrome Mobile | 90+ | ✅ Full Support |

---

## Accessibility Checklist

- [x] Semantic HTML (`<button>`, `<label>`, etc.)
- [x] Color contrast (WCAG AA)
- [x] Keyboard navigation (Tab, Enter, Arrow keys)
- [x] ARIA labels on icons
- [x] Focus indicators
- [x] Screen reader support
- [x] Mobile touch targets (48px minimum)

```typescript
// Example: Accessible button
<motion.button
  aria-label="Merge selected PDF files"
  aria-disabled={isDisabled}
  disabled={isDisabled}
  onClick={handleMerge}
>
  <Zap className="w-5 h-5" aria-hidden="true" />
  <span>Merge PDF</span>
</motion.button>
```

---

## Common Issues & Solutions

### Issue: Thumbnails not loading
**Solution**: Check CORS policies and pdfjs worker URL
```typescript
pdfjsLib.GlobalWorkerOptions.workerSrc = 
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
```

### Issue: Drag-and-drop not working on mobile
**Solution**: Ensure PointerSensor is configured correctly
```typescript
useSensor(PointerSensor, {
  activationConstraint: {
    distance: 8,
  },
})
```

### Issue: Memory leak on large PDFs
**Solution**: Implement cleanup in useEffect
```typescript
useEffect(() => {
  return () => {
    URL.revokeObjectURL(url);
    canvas = null;
  };
}, []);
```

---

## Deployment Checklist

- [ ] Build locally and test (`npm run build`)
- [ ] Run linting (`npm run lint`)
- [ ] Check bundle size (< 1.5 MB gzipped)
- [ ] Test on mobile devices
- [ ] Test on multiple browsers
- [ ] Verify dark mode works
- [ ] Check localStorage quota
- [ ] Test with various PDF sizes
- [ ] Verify download functionality
- [ ] Test on slow network (throttle in DevTools)

---

**Version**: 1.0  
**Last Updated**: May 31, 2026
