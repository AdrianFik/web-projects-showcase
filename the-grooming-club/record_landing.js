const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

(async () => {
  console.log('Iniciando grabación interactiva con Playwright...');
  let browser;
  try {
    browser = await chromium.launch({
      headless: true
    });
    
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      recordVideo: {
        dir: path.join(__dirname, 'temp_videos'),
        size: { width: 1920, height: 1080 }
      }
    });

    const page = await context.newPage();
    console.log('Abriendo http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

    // Esperar a que todo cargue
    await delay(3000);

    // ==========================================
    // 1. ABRIR PROCESO DE RESERVA Y PROBAR EL WIZARD
    // ==========================================
    console.log('Haciendo clic en "Reservar Cita" en la cabecera...');
    await page.locator('header button:has-text("Reservar Cita")').first().click({ force: true });
    await delay(1500);

    const modal = page.locator('[class*="modal"]');

    console.log('Paso 1: Seleccionando al barbero "Carlos Valdivieso" en el modal...');
    await modal.locator('text=Carlos').first().click({ force: true });
    await delay(1000);
    console.log('Haciendo clic en "Siguiente"...');
    await modal.locator('button:has-text("Siguiente")').click({ force: true });
    await delay(1500);

    console.log('Paso 2: Seleccionando el servicio "Corte Clásico Premium" en el modal...');
    await modal.locator('text=Corte Clásico Premium').first().click({ force: true });
    await delay(1000);
    console.log('Haciendo clic en "Siguiente"...');
    await modal.locator('button:has-text("Siguiente")').click({ force: true });
    await delay(1500);

    console.log('Paso 3: Seleccionando fecha y hora en el modal...');
    // Hacer clic en el primer día habilitado en el calendario
    const enabledDay = modal.locator('button:not([disabled])').filter({ hasText: /^[0-9]+$/ }).first();
    await enabledDay.click({ force: true });
    await delay(1200);

    // Hacer clic en la primera hora habilitada
    const enabledSlot = modal.locator('button:not([disabled])').filter({ hasText: /^[0-9]{2}:[0-9]{2}$/ }).first();
    await enabledSlot.click({ force: true });
    await delay(1000);
    
    console.log('Haciendo clic en "Siguiente"...');
    await modal.locator('button:has-text("Siguiente")').click({ force: true });
    await delay(1500);

    console.log('Paso 4: Rellenando datos del cliente en el modal...');
    await modal.locator('input[name="name"]').fill('Alejandro Pérez');
    await delay(500);
    await modal.locator('input[name="phone"]').fill('+34 600 123 456');
    await delay(500);
    await modal.locator('input[name="email"]').fill('alejandro.perez@example.com');
    await delay(1000);
    
    console.log('Confirmando la cita...');
    await modal.locator('button:has-text("Confirmar Cita")').click({ force: true });
    
    // Esperar al spinner y el ticket de éxito
    console.log('Esperando confirmación del servidor (simulación)...');
    await delay(3500);

    console.log('Paso 5: Visualizando el ticket digital generado...');
    await delay(2500);

    console.log('Cerrando la ventana modal de éxito...');
    await modal.locator('button:has-text("Cerrar Ventana")').click({ force: true });
    await delay(1500);

    // ==========================================
    // 2. INTERACTUAR CON LA LANDING PAGE
    // ==========================================
    console.log('Haciendo clic en "Explorar Servicios" para scroll a servicios...');
    await page.locator('a:has-text("Explorar Servicios")').click({ force: true });
    await delay(2000);

    console.log('Cambiando a la pestaña "Afeitado & Barba"...');
    await page.locator('button:has-text("Afeitado")').click({ force: true });
    await delay(1500);

    console.log('Cambiando a la pestaña "Combos VIP"...');
    await page.locator('button:has-text("Combos")').click({ force: true });
    await delay(1500);

    console.log('Volviendo a la pestaña "Cortes"...');
    await page.locator('button:has-text("Cortes")').click({ force: true });
    await delay(1500);

    // ==========================================
    // 3. RECORRIDO DEL RESTO DE LA LANDING
    // ==========================================
    // Función de scroll suave
    const smoothScrollTo = async (targetY, durationMs) => {
      await page.evaluate(async ({ targetY, durationMs }) => {
        return new Promise((resolve) => {
          const startY = window.scrollY;
          const difference = targetY - startY;
          const startTime = performance.now();

          function step() {
            const now = performance.now();
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            
            // Easing (easeInOutCubic)
            const ease = progress < 0.5 
              ? 4 * progress * progress * progress 
              : 1 - Math.pow(-2 * progress + 2, 3) / 2;
              
            window.scrollTo(0, startY + difference * ease);

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              window.scrollTo(0, targetY);
              resolve();
            }
          }
          window.requestAnimationFrame(step);
        });
      }, { targetY, durationMs });
    };

    // Obtener los offsets de las secciones restantes
    const sectionIds = ['#team', '#gallery', '#testimonials', '#info', 'footer'];
    const offsets = await page.evaluate((ids) => {
      const list = [];
      ids.forEach(id => {
        const el = document.querySelector(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          list.push({ id, top: Math.round(rect.top + window.scrollY) });
        }
      });
      return list;
    }, sectionIds);

    for (const sec of offsets) {
      console.log(`Desplazando a la sección ${sec.id} (Y: ${sec.top})...`);
      await smoothScrollTo(sec.top, 2500);
      await delay(1500);

      // Si es la sección de galería, hacer hover en los elementos
      if (sec.id === '#gallery') {
        console.log('Haciendo hover en los elementos de la galería...');
        const galleryItems = page.locator('[class*="galleryItem"]');
        const count = await galleryItems.count();
        for (let idx = 0; idx < Math.min(count, 3); idx++) {
          console.log(`Hover en galería item ${idx + 1}...`);
          await galleryItems.nth(idx).hover();
          await delay(1200);
        }
      }
    }

    // Volver arriba suavemente
    console.log('Volviendo arriba suavemente...');
    await smoothScrollTo(0, 4000);
    await delay(1500);

    // Obtener la ruta del vídeo antes de cerrar el contexto
    const video = page.video();
    const videoPath = await video.path();
    console.log('Video grabado temporalmente en:', videoPath);

    await context.close();
    await browser.close();

    // Renombrar/mover el archivo de vídeo al directorio de trabajo actual
    const destPath = path.join(__dirname, 'walkthrough_landing.webm');
    
    await delay(2000);
    
    if (fs.existsSync(videoPath)) {
      if (fs.existsSync(destPath)) {
        fs.unlinkSync(destPath);
      }
      fs.renameSync(videoPath, destPath);
      console.log(`Vídeo guardado con éxito en: ${destPath}`);
      
      // Limpiar directorio temporal
      const tempDir = path.join(__dirname, 'temp_videos');
      if (fs.existsSync(tempDir)) {
        try {
          fs.rmSync(tempDir, { recursive: true, force: true });
        } catch (err) {
          console.warn('No se pudo borrar el directorio temporal:', err.message);
        }
      }
    } else {
      console.error('Error: No se encontró el archivo de vídeo grabado por Playwright.');
    }

  } catch (error) {
    console.error('Ocurrió un error durante la grabación interactiva:', error);
    if (browser) {
      await browser.close();
    }
    process.exit(1);
  }
})();
