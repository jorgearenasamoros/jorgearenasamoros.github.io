// Dibuja en la página del CV las hojas del PDF que esté subido (assets/CV_Jorge.pdf) con pdf.js,
// la librería del visor de Firefox. Si algo falla, queda el botón de descarga.
const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/";

const pdfjs = await import(PDFJS + "pdf.min.mjs");
pdfjs.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.mjs";

const box = document.querySelector(".cv-pages");
const pdf = await pdfjs.getDocument(box.href).promise;

for (let n = 1; n <= pdf.numPages; n++) {
  const page = await pdf.getPage(n);
  const pageWidth = page.getViewport({ scale: 1 }).width;
  const scale = (box.clientWidth * Math.max(2, devicePixelRatio)) / pageWidth;
  const viewport = page.getViewport({ scale });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  box.append(canvas);
  await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
}
