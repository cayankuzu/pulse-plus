/**
 * PULSE+ — Full-Viewport Wheel-Driven 3D WebGL "How to Build" Experience (TR / EN)
 *
 * Docked Split-Workbench Architecture (Zero Panel Overlap):
 * - Left / Center Column: Dedicated unobstructed 3D WebGL Stage (Three.js PBR models with
 *   printed PCB/plate/DAC silkscreens, properly oriented 4x TPA3116D2 amps, zero-clipping
 *   perimeter cable routing for all 16 piezo leads + 16 amp BTL speaker wires + 1-to-4 DC
 *   power splitter + 4 color-coded 3.5mm TRS AUX cables + USB cable, animated signal pulses,
 *   giant isolated 3D piezo soldering cutaway with twisted-pair leads & soldering iron,
 *   animated 3D epoxy syringe, eye-level 20mm air-gap cross-section, 12,000 3D sand grains).
 * - Right Column: Docked 10-Step Master Engineering Dossier with custom step-specific SVG
 *   engineering schematics (millimeter ruler, piezo +/- & strain relief, epoxy layer stack,
 *   eye-level correct vs wrong, 100Ω 2W series resistor + direct BTL return, TPA3116D2 BTL
 *   pinout & 24V center-positive jack, 3.5mm TRS Tip/Ring/Sleeve & 7.1 jack color mapping,
 *   multimeter pre-power check & troubleshooting) + Warning Callouts.
 * - Full-Screen Overlays: Zero-Link Parts & Alternatives Inventory (P-01..P-07) AND Complete
 *   End-to-End CH1–CH8 Master Wiring & Pinout Matrix.
 */

import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(1e-6, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Step-Specific Technical SVG Schematics (10 High-Contrast Engineering Diagrams)
// ---------------------------------------------------------------------------
function getStepBlueprintSVG(stepIdx, lang = 'tr') {
  const tr = lang !== 'en';
  switch (stepIdx) {
    case 0: // Step 1: Full System Signal Flow & Power Block Diagram
      return `
        <svg viewBox="0 0 420 124" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="122" rx="10" fill="#090b10" stroke="rgba(232,196,118,0.28)"/>
          <text x="12" y="17" fill="#e8c476" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'SİNYAL & GÜÇ AKIŞ ŞEMASI (PC → 8 BAĞIMSIZ BTL KANAL → PLAKA)' : 'SIGNAL & POWER ARCHITECTURE (PC → 8 INDEPENDENT BTL CHANNELS → PLATE)'}
          </text>
          <rect x="10" y="27" width="66" height="54" rx="6" fill="#131722" stroke="#38bdf8" stroke-width="1.2"/>
          <text x="43" y="45" text-anchor="middle" fill="#f4f4f5" font-size="8.5" font-family="Inter, sans-serif" font-weight="700">PC / Laptop</text>
          <text x="43" y="58" text-anchor="middle" fill="#38bdf8" font-size="7.5" font-family="JetBrains Mono, monospace">PULSE+ Web</text>
          <text x="43" y="70" text-anchor="middle" fill="#9ca3af" font-size="7" font-family="JetBrains Mono, monospace">8× Faz/Hz</text>

          <line x1="76" y1="54" x2="94" y2="54" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="85" y="43" text-anchor="middle" fill="#38bdf8" font-size="6.3" font-family="JetBrains Mono, monospace">USB</text>

          <rect x="94" y="27" width="74" height="54" rx="6" fill="#131722" stroke="#e8c476" stroke-width="1.2"/>
          <text x="131" y="44" text-anchor="middle" fill="#f4f4f5" font-size="8.2" font-family="Inter, sans-serif" font-weight="700">${tr ? '7.1 USB DAC' : '7.1 USB Card'}</text>
          <text x="131" y="57" text-anchor="middle" fill="#e8c476" font-size="7.2" font-family="JetBrains Mono, monospace">4× TRS 3.5mm</text>
          <text x="131" y="69" text-anchor="middle" fill="#34d399" font-size="7.2" font-family="JetBrains Mono, monospace">48kHz Senkron</text>

          <line x1="168" y1="54" x2="194" y2="54" stroke="#e8c476" stroke-width="1.8"/>
          <text x="181" y="43" text-anchor="middle" fill="#e8c476" font-size="6.3" font-family="JetBrains Mono, monospace">4×TRS</text>

          <rect x="194" y="27" width="76" height="54" rx="6" fill="#131722" stroke="#34d399" stroke-width="1.2"/>
          <text x="232" y="44" text-anchor="middle" fill="#f4f4f5" font-size="8.1" font-family="Inter, sans-serif" font-weight="700">4× TPA3116D2</text>
          <text x="232" y="57" text-anchor="middle" fill="#34d399" font-size="7.2" font-family="JetBrains Mono, monospace">8× BTL Çıkış</text>
          <text x="232" y="69" text-anchor="middle" fill="#f59e0b" font-size="7" font-family="JetBrains Mono, monospace">24V 5A (1→4)</text>

          <line x1="270" y1="54" x2="298" y2="54" stroke="#ef4444" stroke-width="1.8"/>
          <text x="284" y="43" text-anchor="middle" fill="#f59e0b" font-size="6.2" font-family="JetBrains Mono, monospace">8×100Ω</text>

          <rect x="298" y="27" width="112" height="54" rx="6" fill="#131722" stroke="#e8c476" stroke-width="1.4"/>
          <text x="354" y="44" text-anchor="middle" fill="#e8c476" font-size="8.1" font-family="Inter, sans-serif" font-weight="700">${tr ? '8× Piezo + Plaka' : '8× Piezo + Plate'}</text>
          <text x="354" y="57" text-anchor="middle" fill="#f4f4f5" font-size="7.1" font-family="JetBrains Mono, monospace">250×250×1.0mm Al</text>
          <text x="354" y="69" text-anchor="middle" fill="#34d399" font-size="7.1" font-family="JetBrains Mono, monospace">${tr ? 'Alttan Paralel (±z)' : 'Underside Parallel'}</text>

          <text x="210" y="99" text-anchor="middle" fill="#d4d4d8" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? 'Toplam Kablo: 1×USB + 4×TRS AUX + 1×(1→4 DC) + 8×Burgu Çift (16 Tel)' : 'Total Cables: 1×USB + 4×TRS AUX + 1×(1→4 DC) + 8×Twisted Pairs (16 Wires)'}
          </text>
          <text x="210" y="113" text-anchor="middle" fill="#34d399" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? '✓ Arduino/Kod Yok   ✓ Plakada Delik/Oluk Yok   ✓ Her Kanal Bağımsız BTL' : '✓ No Arduino/Code   ✓ No Plate Grooves/Holes   ✓ Independent BTL Channels'}
          </text>
        </svg>`;

    case 1: // Step 2: Exact Millimeter Coordinates on the 250x250mm Plate
      return `
        <svg viewBox="0 0 420 136" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="134" rx="10" fill="#090b10" stroke="rgba(232,196,118,0.28)"/>
          <text x="12" y="17" fill="#e8c476" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'PLAKA ALT YÜZÜ MİLİMETRİK İŞARETLEME CETVELİ (250 × 250 mm)' : 'PLATE UNDERSIDE MILLIMETER MARKING BLUEPRINT (250 × 250 mm)'}
          </text>
          <rect x="26" y="26" width="98" height="98" fill="#181c26" stroke="#94a3b8" stroke-width="1.5"/>
          <rect x="36" y="36" width="12" height="12" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="1.2"/>
          <rect x="102" y="36" width="12" height="12" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="1.2"/>
          <rect x="36" y="102" width="12" height="12" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="1.2"/>
          <rect x="102" y="102" width="12" height="12" fill="rgba(52,211,153,0.25)" stroke="#34d399" stroke-width="1.2"/>
          <!-- P1..P8 -->
          <circle cx="59" cy="34" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="59" y="36.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P1</text>
          <circle cx="91" cy="34" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="91" y="36.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P2</text>
          <circle cx="116" cy="59" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="116" y="61.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P3</text>
          <circle cx="116" cy="91" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="116" y="93.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P4</text>
          <circle cx="91" cy="116" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="91" y="118.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P5</text>
          <circle cx="59" cy="116" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="59" y="118.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P6</text>
          <circle cx="34" cy="91" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="34" y="93.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P7</text>
          <circle cx="34" cy="59" r="6" fill="rgba(232,196,118,0.25)" stroke="#e8c476" stroke-width="1.2"/>
          <text x="34" y="61.5" text-anchor="middle" fill="#e8c476" font-size="5.8" font-family="JetBrains Mono, monospace" font-weight="700">P8</text>

          <text x="138" y="40" fill="#e8c476" font-size="8.8" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '● 8× Piezo Merkezi (Saat Yönünde P1..P8):' : '● 8× Piezo Centers (Clockwise P1..P8):'}
          </text>
          <text x="138" y="54" fill="#d4d4d8" font-size="8" font-family="JetBrains Mono, monospace">
            ${tr ? '• Kenar boyunca: Köşeden 85 mm ve 165 mm' : '• Along each 250mm edge: 85 mm & 165 mm'}
          </text>
          <text x="138" y="68" fill="#d4d4d8" font-size="8" font-family="JetBrains Mono, monospace">
            ${tr ? '• Kenardan içeri: 18 mm (Ø35mm disk tam oturur)' : '• Inset from edge: 18 mm (Ø35mm disc sits flush)'}
          </text>
          <text x="138" y="88" fill="#34d399" font-size="8.8" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '■ 4× Sünger Takoz Merkezi (T1..T4):' : '■ 4× Foam Pad Centers (T1..T4):'}
          </text>
          <text x="138" y="102" fill="#d4d4d8" font-size="8" font-family="JetBrains Mono, monospace">
            ${tr ? '• 4 köşeden X = 35 mm, Y = 35 mm içeride' : '• Inset X = 35 mm, Y = 35 mm from corners'}
          </text>
          <text x="138" y="120" fill="#38bdf8" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? '★ P1..P8 numaralarını asetat kalemiyle kenara yaz!' : '★ Label P1..P8 with marker next to each circle!'}
          </text>
        </svg>`;

    case 2: // Step 3: 4x 25mm Isolation Pads Placement
      return `
        <svg viewBox="0 0 420 118" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="116" rx="10" fill="#090b10" stroke="rgba(52,211,153,0.32)"/>
          <text x="12" y="17" fill="#34d399" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '4× YUMUŞAK İZOLASYON TAKOZU (30×30 mm TABAN · 25 mm YÜKSEKLİK)' : '4× SOFT ISOLATION PADS (30×30 mm BASE · 25 mm HEIGHT)'}
          </text>
          <line x1="20" y1="94" x2="210" y2="94" stroke="#64748b" stroke-width="2"/>
          <rect x="42" y="54" width="28" height="40" rx="3" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/>
          <rect x="160" y="54" width="28" height="40" rx="3" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/>
          <rect x="26" y="48" width="178" height="6" rx="2" fill="#cbd5e1"/>
          <line x1="115" y1="54" x2="115" y2="94" stroke="#e8c476" stroke-width="1.3" stroke-dasharray="3 2"/>
          <text x="115" y="77" text-anchor="middle" fill="#e8c476" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">25 mm (2.5 cm)</text>
          <text x="225" y="42" fill="#f4f4f5" font-size="8.6" font-family="Inter, sans-serif" font-weight="700">
            ${tr ? 'Neden Tam 2.5 cm Yükseklik?' : 'Why Exactly 2.5 cm Height?'}
          </text>
          <text x="225" y="58" fill="#d4d4d8" font-size="8" font-family="JetBrains Mono, monospace">
            ${tr ? '1) Alttaki piezo & kablolara 20mm boşluk.' : '1) 20mm clearance for piezos & leads.'}
          </text>
          <text x="225" y="73" fill="#d4d4d8" font-size="8" font-family="JetBrains Mono, monospace">
            ${tr ? '2) Titreşimi masadan yalıtır (Serbest kenar).' : '2) Decouples plate from desk vibration.'}
          </text>
          <text x="225" y="88" fill="#f87171" font-size="8" font-family="JetBrains Mono, monospace">
            ${tr ? '✗ Ortadan vida/cıvata ASLA takılmaz!' : '✗ NEVER bolt the center of the plate!'}
          </text>
        </svg>`;

    case 3: // Step 4: Piezo Disc Polarity (+ White Ceramic vs - Brass Ring) & Strain Relief
      return `
        <svg viewBox="0 0 420 138" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="136" rx="10" fill="#090b10" stroke="rgba(232,196,118,0.35)"/>
          <text x="12" y="17" fill="#e8c476" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '35 mm PİEZO LEHİM DETAYI: (+/−) KUTUPLAR + 22 AWG BURGU ÇİFT' : '35 mm PIEZO SOLDERING DETAIL: (+/−) POLARITY + 22 AWG TWISTED PAIR'}
          </text>
          <circle cx="68" cy="76" r="42" fill="#d4a13e" stroke="#f5d996" stroke-width="1.5"/>
          <circle cx="68" cy="76" r="27" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
          <!-- Positive pad near edge of white ceramic -->
          <circle cx="85" cy="68" r="4.5" fill="#ef4444" stroke="#ffffff" stroke-width="1"/>
          <!-- Negative pad on outer brass ring -->
          <circle cx="101" cy="86" r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.3"/>
          <!-- Twisted pair cables exiting right -->
          <path d="M89 68 C108 68, 114 54, 128 54 C138 54, 142 64, 152 64" stroke="#ef4444" stroke-width="2.3" fill="none"/>
          <path d="M105 86 C115 86, 119 64, 128 64 C138 64, 142 54, 152 54" stroke="#38bdf8" stroke-width="2.3" fill="none"/>
          <text x="132" y="101" text-anchor="middle" fill="#a1a1aa" font-size="6.6" font-family="JetBrains Mono, monospace">${tr ? '40cm Burgu' : '40cm Twist'}</text>

          <text x="160" y="40" fill="#f87171" font-size="8.1" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'KIRMIZI (+ SİNYAL · 22 AWG Çok Telli)' : 'RED (+ SIGNAL · 22 AWG Stranded)'}
          </text>
          <text x="160" y="53" fill="#d4d4d8" font-size="7.3" font-family="JetBrains Mono, monospace">
            ${tr ? '→ Beyaz seramik KENARINA (320°C, <2 sn)' : '→ Near WHITE CERAMIC rim (320°C, <2s)'}
          </text>
          <text x="160" y="75" fill="#38bdf8" font-size="8.1" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'SİYAH (− BTL · 3B’de Mavi Gösterim)' : 'BLACK (− BTL · Shown Cyan in 3D)'}
          </text>
          <text x="160" y="88" fill="#d4d4d8" font-size="7.3" font-family="JetBrains Mono, monospace">
            ${tr ? '→ Dış sarı pirinci hafifçe kazı & lehimle' : '→ Lightly scrape outer BRASS rim & solder'}
          </text>
          <text x="160" y="108" fill="#34d399" font-size="7.2" font-family="JetBrains Mono, monospace">
            ${tr ? '★ 8 piezoda AYNI yön · Uçlara P1..P8 yaz' : '★ Match all 8 · Tape P1..P8 on wire ends'}
          </text>
          <text x="160" y="123" fill="#f59e0b" font-size="7.1" font-family="JetBrains Mono, monospace">
            ${tr ? '⚠ Tek damar sert kablo kullanma (kopar!)' : '⚠ No solid-core wire (snaps under vibes!)'}
          </text>
        </svg>`;

    case 4: // Step 5: Flipping Plate & Parallel Epoxy Bonding on Underside
      return `
        <svg viewBox="0 0 420 128" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="126" rx="10" fill="#090b10" stroke="rgba(56,189,248,0.35)"/>
          <text x="12" y="17" fill="#38bdf8" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'EPOKSİ KATMAN KESİTİ: HANGİ YÜZ PLAKAYA YAPIŞIR?' : 'EPOXY BONDING CROSS-SECTION: WHICH FACE TOUCHES THE PLATE?'}
          </text>
          <rect x="20" y="32" width="172" height="14" rx="2" fill="#cbd5e1"/>
          <text x="106" y="42" text-anchor="middle" fill="#090b10" font-size="8" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'ALÜMİNYUM PLAKA (ALT YÜZÜ)' : 'ALUMINUM PLATE (UNDERSIDE)'}
          </text>
          <rect x="40" y="46" width="132" height="9" rx="2" fill="#38bdf8"/>
          <text x="106" y="53" text-anchor="middle" fill="#090b10" font-size="7.2" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '0.2 mm SERT EPOKSİ (A+B)' : '0.2 mm RIGID EPOXY (A+B)'}
          </text>
          <rect x="34" y="55" width="144" height="11" rx="2" fill="#d4a13e"/>
          <text x="106" y="63" text-anchor="middle" fill="#090b10" font-size="7.3" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'PİEZO DÜZ PİRİNÇ YÜZÜ (YAPIŞAN)' : 'FLAT BRASS BACKING (BONDS FLUSH)'}
          </text>
          <rect x="48" y="66" width="116" height="10" rx="2" fill="#f8fafc"/>
          <text x="106" y="73.5" text-anchor="middle" fill="#090b10" font-size="7" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'BEYAZ SERAMİK + LEHİM (AŞAĞI)' : 'WHITE CERAMIC + SOLDER (DOWN)'}
          </text>
          <circle cx="72" cy="79" r="3.5" fill="#ef4444"/>
          <circle cx="150" cy="71" r="3.5" fill="#38bdf8"/>
          <path d="M72 82 C72 95, 165 95, 195 95" stroke="#ef4444" stroke-width="1.8" fill="none"/>
          <path d="M150 74 C150 90, 175 90, 195 90" stroke="#38bdf8" stroke-width="1.8" fill="none"/>
          <text x="106" y="114" text-anchor="middle" fill="#34d399" font-size="7.6" font-family="JetBrains Mono, monospace">
            ${tr ? 'Kablolar en yakın dış kenara doğru yönlendirilir' : 'Route twisted leads straight toward nearest outer edge'}
          </text>

          <text x="206" y="42" fill="#e8c476" font-size="8.6" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'Yapıştırma Kuralları:' : 'Bonding Rules:'}
          </text>
          <text x="206" y="57" fill="#d4d4d8" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? '✓ 5 dk çift bileşenli (A+B) sert epoksi' : '✓ 5-min 2-part (A+B) rigid epoxy'}
          </text>
          <text x="206" y="71" fill="#d4d4d8" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? '✓ 60 sn bastır — sıfır hava kabarcığı' : '✓ Press 60s — zero trapped air bubbles'}
          </text>
          <text x="206" y="85" fill="#d4d4d8" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? '✓ Tam kürleşme için 20 dk kıpırdatma' : '✓ Cure untouched for 20 minutes'}
          </text>
          <text x="206" y="100" fill="#f87171" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? '✗ Silikon / sıcak silikon / köpük bant YASAK' : '✗ NO silicone, hot-glue or foam tape'}
          </text>
        </svg>`;

    case 5: // Step 6: Eye-Level Cross-Section (Correct vs Wrong Mounting)
      return `
        <svg viewBox="0 0 420 128" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="126" rx="10" fill="#090b10" stroke="rgba(52,211,153,0.35)"/>
          <text x="12" y="17" fill="#34d399" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'GÖZ HİZASI YAN KESİT: DOĞRU vs YANLIŞ MONTAJ & KABLO ÇIKIŞI' : 'EYE-LEVEL SIDE CROSS-SECTION: CORRECT vs WRONG & LEAD ROUTING'}
          </text>
          <rect x="12" y="25" width="236" height="94" rx="7" fill="rgba(52,211,153,0.06)" stroke="#34d399" stroke-width="1.2"/>
          <text x="20" y="39" fill="#34d399" font-size="8.4" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '✓ DOĞRU: ALTTA PARALEL & HAVADA ASILI' : '✓ CORRECT: UNDERSIDE PARALLEL & SUSPENDED'}
          </text>
          <line x1="22" y1="102" x2="236" y2="102" stroke="#64748b" stroke-width="1.5"/>
          <rect x="30" y="64" width="22" height="38" rx="2" fill="rgba(52,211,153,0.28)" stroke="#34d399"/>
          <rect x="206" y="64" width="22" height="38" rx="2" fill="rgba(52,211,153,0.28)" stroke="#34d399"/>
          <rect x="22" y="59" width="214" height="5" fill="#e2e8f0"/>
          <rect x="68" y="64" width="34" height="5" fill="#e8c476"/>
          <rect x="156" y="64" width="34" height="5" fill="#e8c476"/>
          <!-- Gentle slack cables dropping smoothly to desk -->
          <path d="M85 69 C85 92, 62 96, 18 98" stroke="#ef4444" stroke-width="1.3" fill="none" stroke-dasharray="2 1"/>
          <path d="M173 69 C173 92, 196 96, 242 98" stroke="#ef4444" stroke-width="1.3" fill="none" stroke-dasharray="2 1"/>
          <text x="129" y="87" text-anchor="middle" fill="#38bdf8" font-size="8" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '20 mm HAVA BOŞLUĞU' : '20 mm AIR GAP'}
          </text>
          <text x="129" y="52" text-anchor="middle" fill="#e8c476" font-size="7.8" font-family="JetBrains Mono, monospace">
            ${tr ? 'Kum Üstte · Dalga ↕ (±z)' : 'Sand on Top · Bending ↕ (±z)'}
          </text>

          <rect x="256" y="25" width="152" height="94" rx="7" fill="rgba(239,68,68,0.07)" stroke="#ef4444" stroke-width="1.2"/>
          <text x="264" y="39" fill="#f87171" font-size="8.4" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '✗ YANLIŞ MONTAJLAR' : '✗ WRONG MOUNTINGS'}
          </text>
          <text x="264" y="56" fill="#fca5a5" font-size="7.6" font-family="JetBrains Mono, monospace">
            ${tr ? '1) Piezoların üstüne basmak' : '1) Resting plate on piezos'}
          </text>
          <text x="264" y="69" fill="#9ca3af" font-size="7.3" font-family="JetBrains Mono, monospace">
            ${tr ? '   (Titreşimi masaya kilitler)' : '   (Clamps vibration to desk)'}
          </text>
          <text x="264" y="86" fill="#fca5a5" font-size="7.6" font-family="JetBrains Mono, monospace">
            ${tr ? '2) Gergin/kısa kablo çekmek' : '2) Tight/pulled piezo wires'}
          </text>
          <text x="264" y="99" fill="#9ca3af" font-size="7.3" font-family="JetBrains Mono, monospace">
            ${tr ? '   (Plakayı yan yatırır/kopar)' : '   (Tilts plate & snaps solder)'}
          </text>
        </svg>`;

    case 6: // Step 7: 8x 100 Ohm 2W Series Protection Resistors Wiring + BTL Independent Return
      return `
        <svg viewBox="0 0 420 134" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="132" rx="10" fill="#090b10" stroke="rgba(245,158,11,0.35)"/>
          <text x="12" y="17" fill="#f59e0b" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'HER KANAL İÇİN 100 Ω 2W SERİ DİRENÇ & BAĞIMSIZ (−) DÖNÜŞ HATTI (×8)' : '100 Ω 2W SERIES RESISTOR & INDEPENDENT (−) RETURN PER CHANNEL (×8)'}
          </text>
          <!-- Amp Terminal -->
          <rect x="14" y="30" width="84" height="64" rx="6" fill="#132a1c" stroke="#34d399" stroke-width="1.3"/>
          <text x="56" y="46" text-anchor="middle" fill="#34d399" font-size="8.2" font-family="JetBrains Mono, monospace" font-weight="700">TPA3116D2</text>
          <text x="56" y="61" text-anchor="middle" fill="#f87171" font-size="8.2" font-family="JetBrains Mono, monospace">L+ / R+ (+)</text>
          <text x="56" y="83" text-anchor="middle" fill="#38bdf8" font-size="8.2" font-family="JetBrains Mono, monospace">L− / R− (−)</text>

          <!-- Positive wire through 100 Ohm resistor -->
          <line x1="98" y1="58" x2="142" y2="58" stroke="#ef4444" stroke-width="2.5"/>
          <rect x="142" y="48" width="90" height="20" rx="5" fill="#3b82f6" stroke="#93c5fd" stroke-width="1.3"/>
          <rect x="154" y="48" width="6" height="20" fill="#78350f"/>
          <rect x="168" y="48" width="6" height="20" fill="#09090b"/>
          <rect x="182" y="48" width="6" height="20" fill="#78350f"/>
          <rect x="210" y="48" width="5" height="20" fill="#eab308"/>
          <text x="187" y="42" text-anchor="middle" fill="#e8c476" font-size="8.5" font-family="JetBrains Mono, monospace" font-weight="700">100 Ω · 2W (Yönsüz)</text>
          <line x1="232" y1="58" x2="300" y2="58" stroke="#ef4444" stroke-width="2.5"/>
          <text x="266" y="51" text-anchor="middle" fill="#fca5a5" font-size="7" font-family="JetBrains Mono, monospace">${tr ? 'Makaronlu' : 'Heat-shrink'}</text>

          <!-- Negative wire direct pass-through (NO common ground!) -->
          <line x1="98" y1="80" x2="300" y2="80" stroke="#38bdf8" stroke-width="2.5"/>
          <text x="198" y="92" text-anchor="middle" fill="#38bdf8" font-size="7.4" font-family="JetBrains Mono, monospace">
            ${tr ? 'Direnç YOK — Doğrudan Kendi Klemensine (BTL Bağımsız Dönüş)' : 'NO Resistor — Direct to Own Terminal (Independent BTL Return)'}
          </text>

          <!-- Piezo Disc on Right -->
          <circle cx="344" cy="69" r="28" fill="#d4a13e" stroke="#f5d996" stroke-width="1.4"/>
          <circle cx="344" cy="69" r="17" fill="#f8fafc"/>
          <circle cx="344" cy="61" r="3.5" fill="#ef4444"/>
          <circle cx="326" cy="80" r="3.5" fill="#38bdf8"/>
          <line x1="300" y1="58" x2="344" y2="61" stroke="#ef4444" stroke-width="2.2"/>
          <line x1="300" y1="80" x2="326" y2="80" stroke="#38bdf8" stroke-width="2.2"/>

          <text x="210" y="110" text-anchor="middle" fill="#f87171" font-size="7.9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '⚠ ASLA 8 piezonun siyah (−) kablolarını birleştirme! BTL amfiler kısa devre yapar!' : '⚠ NEVER tie the 8 black (−) wires together! BTL amps will short-circuit!'}
          </text>
          <text x="210" y="123" text-anchor="middle" fill="#a1a1aa" font-size="7.5" font-family="JetBrains Mono, monospace">
            ${tr ? 'Renk Kodu: Kahve(1) – Siyah(0) – Kahve(×10) = 100 Ω · En az 2W (0.25W yanar!)' : 'Bands: Brown(1) – Black(0) – Brown(×10) = 100 Ω · Min 2W (1/4W burns!)'}
          </text>
        </svg>`;

    case 7: // Step 8: 4x TPA3116D2 Amplifiers, Screw Terminals & 24V Center-Positive DC Polarity
      return `
        <svg viewBox="0 0 420 148" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="146" rx="10" fill="#090b10" stroke="rgba(52,211,153,0.35)"/>
          <text x="12" y="16" fill="#34d399" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '4× TPA3116D2 KLEMENS HARİTASI & 24V DC GÜÇ KUTUP ŞEMASI' : '4× TPA3116D2 SCREW TERMINAL MAP & 24V DC POWER POLARITY'}
          </text>
          <g font-family="JetBrains Mono, monospace" font-size="7.7">
            <rect x="12" y="24" width="192" height="40" rx="6" fill="#111d18" stroke="#34d399"/>
            <text x="19" y="37" fill="#34d399" font-weight="700">${tr ? 'AMFİ-1 (KUZEY · Yeşil Jak)' : 'AMP-1 (NORTH · Green Jack)'}</text>
            <text x="19" y="49" fill="#e2e8f0">L+/L− → <tspan fill="#e8c476">P1 (Kuzey-Sol, 85mm)</tspan></text>
            <text x="19" y="59" fill="#e2e8f0">R+/R− → <tspan fill="#e8c476">P2 (Kuzey-Sağ, 165mm)</tspan></text>

            <rect x="216" y="24" width="192" height="40" rx="6" fill="#111d18" stroke="#34d399"/>
            <text x="223" y="37" fill="#34d399" font-weight="700">${tr ? 'AMFİ-2 (DOĞU · Siyah Jak)' : 'AMP-2 (EAST · Black Jack)'}</text>
            <text x="223" y="49" fill="#e2e8f0">L+/L− → <tspan fill="#e8c476">P3 (Doğu-Üst, 85mm)</tspan></text>
            <text x="223" y="59" fill="#e2e8f0">R+/R− → <tspan fill="#e8c476">P4 (Doğu-Alt, 165mm)</tspan></text>

            <rect x="12" y="70" width="192" height="40" rx="6" fill="#111d18" stroke="#34d399"/>
            <text x="19" y="83" fill="#34d399" font-weight="700">${tr ? 'AMFİ-3 (GÜNEY · Turuncu Jak)' : 'AMP-3 (SOUTH · Orange Jack)'}</text>
            <text x="19" y="95" fill="#e2e8f0">L+/L− → <tspan fill="#e8c476">P5 (Güney-Sağ, 165mm)</tspan></text>
            <text x="19" y="105" fill="#e2e8f0">R+/R− → <tspan fill="#e8c476">P6 (Güney-Sol, 85mm)</tspan></text>

            <rect x="216" y="70" width="192" height="40" rx="6" fill="#111d18" stroke="#34d399"/>
            <text x="223" y="83" fill="#34d399" font-weight="700">${tr ? 'AMFİ-4 (BATI · Gri Jak)' : 'AMP-4 (WEST · Grey Jack)'}</text>
            <text x="223" y="95" fill="#e2e8f0">L+/L− → <tspan fill="#e8c476">P7 (Batı-Alt, 165mm)</tspan></text>
            <text x="223" y="105" fill="#e8c476"><tspan fill="#e2e8f0">R+/R− → </tspan>P8 (Batı-Üst, 85mm)</text>
          </g>
          <!-- 24V DC Barrel Center-Positive Polarity Box -->
          <rect x="12" y="116" width="396" height="24" rx="5" fill="rgba(245,158,11,0.09)" stroke="rgba(245,158,11,0.4)"/>
          <circle cx="28" cy="128" r="6" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
          <circle cx="28" cy="128" r="2.3" fill="#ef4444"/>
          <text x="41" y="131" fill="#f59e0b" font-size="7.1" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '24V 5A DC (5.5×2.5): İÇ PİM = +24V · DIŞ = GND (−) → 1→4 Dağıtıcı' : '24V 5A DC (5.5×2.5): CENTER = +24V · SLEEVE = GND → 1→4 Splitter'}
          </text>
        </svg>`;

    case 8: // Step 9: 7.1 USB Sound Card Color-Coded Jacks + 3.5mm TRS Tip/Ring/Sleeve Pinout
      return `
        <svg viewBox="0 0 420 148" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="146" rx="10" fill="#090b10" stroke="rgba(56,189,248,0.35)"/>
          <text x="12" y="16" fill="#38bdf8" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '7.1 USB SES KARTI JAK HARİTASI & 3.5 mm TRS STEREO FİŞ PİNLERİ' : '7.1 USB DAC JACK MAP & 3.5 mm TRS STEREO PLUG PINOUT'}
          </text>
          <!-- Left: 4 Jacks -->
          <g font-family="JetBrains Mono, monospace" font-size="7.8">
            <circle cx="20" cy="34" r="5.5" fill="#22c55e"/>
            <text x="31" y="37" fill="#f4f4f5"><tspan fill="#22c55e" font-weight="700">1. YEŞİL (Front L/R)</tspan> → Amfi-1 (P1/P2)</text>

            <circle cx="20" cy="52" r="5.5" fill="#64748b" stroke="#e2e8f0"/>
            <text x="31" y="55" fill="#f4f4f5"><tspan fill="#cbd5e1" font-weight="700">2. SİYAH (Rear L/R) </tspan> → Amfi-2 (P3/P4)</text>

            <circle cx="20" cy="70" r="5.5" fill="#f59e0b"/>
            <text x="31" y="73" fill="#f4f4f5"><tspan fill="#f59e0b" font-weight="700">3. TURUNCU (Cen/Sub)</tspan> → Amfi-3 (P5/P6)</text>

            <circle cx="20" cy="88" r="5.5" fill="#38bdf8"/>
            <text x="31" y="91" fill="#f4f4f5"><tspan fill="#38bdf8" font-weight="700">4. GRİ (Side L/R)   </tspan> → Amfi-4 (P7/P8)</text>
          </g>
          <!-- Right: 3.5mm TRS Jack Anatomy -->
          <rect x="256" y="24" width="152" height="72" rx="6" fill="#111622" stroke="rgba(232,196,118,0.3)"/>
          <text x="332" y="36" text-anchor="middle" fill="#e8c476" font-size="7.6" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '3.5 mm TRS (2 Siyah Halkalı)' : '3.5 mm TRS (2 Black Rings)'}
          </text>
          <!-- Plug drawing -->
          <rect x="266" y="45" width="24" height="12" rx="2" fill="#334155"/>
          <rect x="290" y="47" width="32" height="8" fill="#cbd5e1"/>
          <rect x="322" y="47" width="3" height="8" fill="#09090b"/>
          <rect x="325" y="47" width="24" height="8" fill="#cbd5e1"/>
          <rect x="349" y="47" width="3" height="8" fill="#09090b"/>
          <polygon points="352,47 368,47 374,51 368,55 352,55" fill="#e8c476"/>
          <text x="306" y="69" text-anchor="middle" fill="#94a3b8" font-size="6.8" font-family="JetBrains Mono, monospace">GND</text>
          <text x="337" y="69" text-anchor="middle" fill="#f87171" font-size="6.8" font-family="JetBrains Mono, monospace">R (Sağ)</text>
          <text x="368" y="69" text-anchor="middle" fill="#34d399" font-size="6.8" font-family="JetBrains Mono, monospace">L (Sol)</text>
          <text x="332" y="86" text-anchor="middle" fill="#d4d4d8" font-size="6.8" font-family="JetBrains Mono, monospace">
            ${tr ? 'RCA ise: Beyaz=Sol · Kırmızı=Sağ' : 'If RCA: White=Left · Red=Right'}
          </text>

          <rect x="12" y="103" width="396" height="35" rx="6" fill="rgba(232,196,118,0.08)" stroke="rgba(232,196,118,0.3)"/>
          <text x="210" y="117" text-anchor="middle" fill="#e8c476" font-size="7.8" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? '★ WINDOWS / macOS SES AYARI (YAPILMAZSA P6 GÜNEY ÇALIŞMAZ!):' : '★ OS AUDIO CONFIG (REQUIRED OR SOUTH P6 WILL BE SILENT!):'}
          </text>
          <text x="210" y="130" text-anchor="middle" fill="#f4f4f5" font-size="7.5" font-family="JetBrains Mono, monospace">
            ${tr ? '7.1 Surround → Tüm Hoparlörler Tam Aralık (Full-Range) → Bass Yönetimi/Subwoofer KAPALI → 48kHz' : '7.1 Surround → All Full-Range → Bass Management / Subwoofer Crossover OFF → 48kHz 16-bit'}
          </text>
        </svg>`;

    default: // Step 10: Calibration, Multimeter Check & Live Sand Synthesis
      return `
        <svg viewBox="0 0 420 132" class="b3d-blueprint-svg" xmlns="http://www.w3.org/2000/svg">
          <rect x="1" y="1" width="418" height="130" rx="10" fill="#090b10" stroke="rgba(232,196,118,0.4)"/>
          <text x="12" y="17" fill="#e8c476" font-size="9" font-family="JetBrains Mono, monospace" font-weight="700">
            ${tr ? 'GÜÇ ÖNCESİ MULTİMETRE TESTİ & SORUN GİDERME KILAVUZU' : 'PRE-POWER MULTIMETER CHECK & TROUBLESHOOTING GUIDE'}
          </text>
          <g font-family="JetBrains Mono, monospace" font-size="7.9">
            <text x="14" y="36" fill="#34d399" font-weight="700">
              ${tr ? '1) Multimetre (Ω):' : '1) Multimeter (Ω):'}
              <tspan fill="#d4d4d8" font-weight="400">${tr ? 'L+/L− ve R+/R− arasında OL (sonsuz) gör; 0 Ω ise kısa devre var!' : 'Expect OL (open) across L+/L− & R+/R−; 0 Ω means short!'}</tspan>
            </text>
            <text x="14" y="54" fill="#34d399" font-weight="700">
              ${tr ? '2) Kum Miktarı:' : '2) Sand Amount:'}
              <tspan fill="#d4d4d8" font-weight="400">${tr ? '0.1–0.3 mm kuru beyaz silis kumu, sadece 1 tatlı kaşığı (~4 g).' : '0.1–0.3 mm dry white silica sand, 1 level teaspoon (~4 g).'}</tspan>
            </text>
            <text x="14" y="72" fill="#e8c476" font-weight="700">
              ${tr ? '3) Kum Zıplamıyorsa:' : '3) No Sand Bounce:'}
              <tspan fill="#d4d4d8" font-weight="400">${tr ? '4 amfi ses düğmesini %25 → %50 aç, epoksi sert mi bak.' : 'Raise all 4 amp knobs 25% → 50%, check epoxy cure.'}</tspan>
            </text>
            <text x="14" y="90" fill="#e8c476" font-weight="700">
              ${tr ? '4) Rakam Bulanık İse:' : '4) Blurry Digit:'}
              <tspan fill="#d4d4d8" font-weight="400">${tr ? '1 piezoda (+)/(−) ters lehimli veya 1 kanal kablosu çıkık.' : 'One piezo has reversed (+)/(−) leads or loose terminal.'}</tspan>
            </text>
            <text x="14" y="108" fill="#38bdf8" font-weight="700">
              ${tr ? '5) Güney Zayıf İse:' : '5) Weak South Edge:'}
              <tspan fill="#d4d4d8" font-weight="400">${tr ? 'Windows 7.1 ayarında Subwoofer/Bass filtresini KAPAT.' : 'Turn OFF Subwoofer/Bass Crossover in OS 7.1 settings.'}</tspan>
            </text>
          </g>
        </svg>`;
  }
}

// ---------------------------------------------------------------------------
// 10-Stage Bilingual Master Assembly Curriculum (Zero Question Marks)
// ---------------------------------------------------------------------------
export const BUILD_STAGES = {
  tr: [
    {
      num: '01 / 10',
      shortTitle: 'Tam Sistem & Sinyal Akışı',
      tag: 'MİMARİ GENEL BAKIŞ',
      title: 'PULSE+ Gerçek Hayat Donanım Mimarisi: Bilgisayardan Kuma Tüm Kablo Akışı',
      subtitle: 'Hiçbir Arduino veya özel CNC kesim olmadan, 7 standart parça ve 4 kademeli kablolamayla kurulan 8 kanallı akustik sentez tezgâhı.',
      what: 'Sol taraftaki 3B tezgâhta bitmiş sistemin gerçek yerleşimini görüyorsun: Ortada 4 adet yeşil sünger takoz üzerinde duran 250×250×1.0 mm düz alüminyum plaka, plakanın ALT YÜZÜNE paralel yapıştırılmış 8 adet 35 mm piezo disk, çevresinde 8 adet 100 Ω 2W koruma direnci, sağda ve solda simetrik 4 adet TPA3116D2 stereo amfi, önde 7.1 USB ses kartı ve arkada 24V güç adaptörü ile bilgisayar.',
      how: '1) DİJİTAL KAT (Mavi USB Kablo): Bilgisayardaki PULSE+ yazılımı 8 frekansı ve her kanalın fazını hesaplayıp tek bir USB kablosuyla öndeki 7.1 USB Ses Kartına yollar.\n2) ANALOG SİNYAL KATI (4× Renkli 3.5 mm TRS AUX Kablo): 7.1 Ses Kartının Yeşil, Siyah, Turuncu ve Gri jaklarından çıkan 4 stereo kablo, 4 adet TPA3116D2 amfinin girişine (AUX IN) takılır.\n3) GÜÇ KATI (Turuncu 24V DC Ahtapot Kablo): Arkadaki 24V 5A adaptör, 1→4 DC dağıtıcıyla 4 amfinin tamamını besler.\n4) ÇIKIŞ & PİEZO KATI (8× Kırmızı/Siyah Burgu Çift + 8× 100 Ω Direnç): Her amfinin L ve R çıkışlarından çıkan 8 bağımsız hat, 100 Ω dirençler üzerinden plaka altındaki 8 piezoya ulaşır.',
      why: 'Neden Arduino veya ESP32 kullanmıyoruz? 8 piezodan aynı anda 8 farklı sinüs dalgasını (200 Hz – 4500 Hz) sıfır faz kaymasıyla üretmek için 48 kHz donanım senkronlu 8 kanallı DAC gerekir. Standart bir 7.1 USB ses kartı zaten bilgisayarla tam senkron çalışan hazır bir 8 kanallı laboratuvar sinyal üretecidir!',
      warn: 'Kablo Karmaşasını Önleme İpucu: Daha başlamadan kağıt bant ve kalemle P1’den P8’e kadar 8 küçük numara etiketi hazırla; her lehimlediğin ve taktığın kablonun iki ucuna etiket yapıştır.',
      check: '✓ Hazırlık: 70×50 cm düz masa, 320°C havya + lehim teli, 5 dk çift bileşenli epoksi, 400 kum zımpara, cetvel, asetat kalemi, yan keski ve küçük yıldız tornavida.',
      parts: ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07'],
    },
    {
      num: '02 / 10',
      shortTitle: 'Plaka & Milimetrik Cetvel',
      tag: 'PARÇA P-01 · 250 × 250 × 1.0 mm',
      title: 'Metal Plaka Seçimi ve Alt Yüzeye P1..P8 + T1..T4 Koordinat İşaretlemesi',
      subtitle: '250×250 mm × 1.0 mm 6061-T6 Alüminyum levhayı ters çevirip cetvelle 4 takoz ve 8 piezo merkezini milimetrik olarak çiz.',
      what: '3B sahnede plaka ters çevrilmiş durumda ve alt yüzeyindeki cetvel koordinatları görünüyor. Plaka %100 dümdüzdür; üzerinde kesinlikle delik, vida veya oluk açılmaz. Kalınlık 1.0 mm (en fazla 1.2 mm) 6061-T6 alüminyum olmalıdır.',
      how: '1) Plakanın ALT YÜZÜNÜ yukarı bakacak şekilde temiz bir bezin üzerine koy (üst yüzü çizilmesin).\n2) 4 köşeden hem X hem Y yönünde tam 35 mm (3.5 cm) içeri ölçüp 4 adet Sünger Takoz Merkezini (T1, T2, T3, T4) kare olarak çiz.\n3) Plakanın 4 kenarına saat yönünde KUZEY, DOĞU, GÜNEY, BATI yaz.\n4) Her 250 mm kenarda sol köşeden 85 mm ve 165 mm noktalarını işaretle; bu noktalardan kenardan 18 mm içeriye girip 8 Piezo Merkezini (Kuzey: P1-P2, Doğu: P3-P4, Güney: P5-P6, Batı: P7-P8) daire içine al.\n5) Sadece bu 8 piezo dairesini (Ø35 mm) 400 kum zımpara ile dairesel hareketle hafifçe matlaştır ve izopropil alkol/kolonyayla yağdan arındır.',
      why: 'Eğilme rijitliği kalınlığın küpüyle artar (D ∝ h³): 3 mm plaka, 1 mm plakadan tam 27 kat daha serttir ve piezolar onu bükemez. 85 mm ve 165 mm yerleşimi ise kenarı L/3 ve 2L/3 noktalarından uyararak 0–9 arası tüm asimetrik rakam modlarını kör nokta bırakmadan kontrol eder.',
      warn: 'Kritik Hata: Alüminyum yüzeyindeki görünmez fabrika koruma yağı alkolle silinmezse ve zımpara yapılmazsa, epoksi kuruduktan 10 dakika sonra piezo titreşimle plakadan "çıt" diye atar!',
      check: '✓ Kontrol: Plakada eğrilik/bombe olmamalı; P1..P8 numaraları yazılmış, 8 daire zımparalanmış ve yağdan arındırılmış olmalı.',
      parts: ['P-01'],
    },
    {
      num: '03 / 10',
      shortTitle: '4× 2.5 cm Sünger Takoz',
      tag: 'PARÇA P-03 · AKUSTİK İZOLASYON',
      title: '4 Adet 2.5 cm (25 mm) Yumuşak İzolasyon Takozunun Masaya Yerleştirilmesi',
      subtitle: 'Plaka ortadan vidalanmaz! Köşelerden 35 mm içerideki 4 yumuşak takoz üzerinde serbestçe yüzer ve altında 20 mm boşluk açar.',
      what: '30×30 mm tabanlı, tam 25 mm (2.5 cm) yüksekliğinde 4 adet orta-yumuşak gözenekli EVA sünger, akustik sünger veya yumuşak silikon takoz.',
      how: '1) Masanın ortasında 180 mm × 180 mm (18×18 cm) kare oluşturacak şekilde 4 takozu köşelere koy (250 mm plakanın köşelerinden 35 mm içerideki T1..T4 işaretlerine tam denk gelir).\n2) Takozların kaymaması için YALNIZCA masaya değen alt yüzlerine ince çift taraflı bant yapıştır — plakanın altına yapıştırma ki plakayı istediğin zaman kaldırabilesin.\n3) Plakayı takozların üstüne bırakıp su terazisiyle (veya telefonun su terazisi uygulamasıyla) düz durduğunu kontrol et.',
      why: '2.5 cm yükseklik iki kritik işi çözer: (1) Metal plaka serbest sınır koşulunda (Free-Edge Kirchhoff–Love) titreşir, enerji masaya kaçmaz. (2) Plakanın altına yapıştıracağımız 8 piezo ve lehimli kablolar masaya hiç değmeden 20 mm havada kalır!',
      warn: 'Sert ahşap, metal somun veya sert plastik ayak KULLANMA! Sert destekler plakayı düğüm noktasına zorlar ve rakam simetrisini bozar. Mutlaka parmakla bastırınca esneyen yumuşak sünger/silikon kullan.',
      check: '✓ Kontrol: Plaka 4 takoz üstünde düz duruyor, hafifçe bastırınca yaylanıyor ve altında en az 20 mm açık mesafe var.',
      parts: ['P-01', 'P-03'],
    },
    {
      num: '04 / 10',
      shortTitle: 'Piezo (+/−) Kablo Lehim',
      tag: 'PARÇA P-02 · 22 AWG BURGU ÇİFT',
      title: 'Piezo Kablo Lehimleme: İç Beyaz Seramik (+), Dış Sarı Pirinç (−) ve Burgu Çift',
      subtitle: 'Piezoları plakaya yapıştırmadan ÖNCE masada 40 cm kırmızı (+) ve siyah (−) çok telli 22 AWG kabloları lehimle.',
      what: 'Sol tarafta 3B yakın çekimde dev 35 mm piezo disk, lehim noktaları, 320°C havya ucu ve bükülmüş burgu kablo çiftini görüyorsun. Piezo iki elektrottan oluşur: Ortadaki Ø25 mm BEYAZ PZT SERAMİK = Pozitif (+ Sinyal) kutup, dıştaki Ø35 mm SARI PİRİNÇ HALKA = Negatif (− Dönüş) kutup.',
      how: '1) KABLO KESİMİ: 8 piezo için 8 adet 40 cm KIRMIZI ve 8 adet 40 cm SİYAH 22–24 AWG ÇOK TELLİ (stranded) esnek bakır kablo kes. Uçlarından 3 mm sıyırıp lehimle kalayla (tinning).\n2) KIRMIZI (+) LEHİMLEME: Havyayı 320°C’ye getir. Beyaz seramik dairenin tam ortasına değil, KENARINA yakın bir noktaya minicik pasta sür ve KIRMIZI kabloyu EN FAZLA 1.5–2 SANİYE dokundurarak lehimle.\n3) SİYAH (−) LEHİMLEME: Dıştaki sarı pirinç halkanın kenarını maket bıçağıyla 2 mm hafifçe kazı (oksit kalksın) ve SİYAH kabloyu buraya lehimle.\n4) BURGU & GERİLİM GİDERME: İki kabloyu boylu boyunca birbirine burgu (twisted pair) yap. Kabloların kopmaması için lehim noktalarının 2 mm dışındaki kılıfı minicik bir damla epoksi/bantla sabitle (seramiği kaplama!). Her kablonun boş ucuna P1..P8 etiketi yapıştır.',
      why: 'Neden 22–24 AWG çok telli kablo ve burgu çift? (1) Tek damarlı sert kablo plakanın titreşimini kilitler ve birkaç dakikada lehim dibinden kırılır. (2) Burgu çift, 2–5 kHz sürücü sinyallerinin komşu kanallara elektromanyetik parazit (crosstalk) yaymasını engeller. (3) 8 piezoda da Kırmızı = Seramik (+) / Siyah = Pirinç (−) aynı olmazsa ters bağlı piezo 180° ters faz üretir ve rakam bozulur!',
      warn: 'Havyayı beyaz seramiğin üstünde 3 saniyeden fazla tutarsan gümüş kaplama yanıp soyulur ve bir daha lehim tutmaz! Önce kabloyu önceden lehimle kapla (kalayla), sonra tek dokunuşta birleştir.',
      check: '✓ Kontrol: 8 piezonun tamamında Kırmızı (+) = İç Beyaz Seramik, Siyah (−) = Dış Sarı Pirinç; kablo uçları P1..P8 etiketli ve birbirine burgu yapılmış.',
      parts: ['P-02'],
    },
    {
      num: '05 / 10',
      shortTitle: 'Alttan Paralel Epoksi Montaj',
      tag: 'KRİTİK ADIM · YÜZ YÜZE YAPIŞTIRMA',
      title: 'Plakayı 180° Ters Çevirip 8 Piezoyu ALT YÜZEYE Paralel Epoksiyle Yapıştırma',
      subtitle: 'Piezonun kablosuz düz sarı pirinç arka yüzü plakaya yapışır; beyaz seramik ve lehimli kablolar DIŞARIYA (boşluğa) bakar!',
      what: '3B animasyonda plaka 180° ters döner, mavi 3B şırınga zımparalanmış P1..P8 dairelerine ince çift bileşenli epoksi bırakır ve lehimli 8 piezo disk sırayla plakaya tam paralel (yüz yüze) olarak yapışır.',
      how: '1) 5 dakikalık çift bileşenli (A+B) şeffaf epoksiden eşit miktarda sıkıp kürdanla 30 saniye homojen karıştır (4’er piezo halinde iki parti karıştırmak donma riskini önler).\n2) Zımparalanmış P1..P8 dairelerinin her birine pirinç tanesi kadar ince epoksi sür.\n3) Piezo diskin KABLOSUZ DÜZ PİRİNÇ ARKA YÜZÜNÜ epoksiye bastır — BEYAZ SERAMİKLİ VE LEHİMLİ YÜZ SANA (yukarıya/dışarıya) bakmalıdır!\n4) Kabloların çıkış yönünü en yakın dış kenara doğru çevir (P1-P2 Kuzeye, P3-P4 Doğuya, P5-P6 Güneye, P7-P8 Batıya baksın).\n5) Her piezonun ortasına parmağınla 60 saniye bastırarak hava kabarcığını dışarı at, taşan epoksiyi sil ve tam kürleşme için 20 dakika bekle.',
      why: 'Eğer lehimli yüzü plakaya yapıştırmaya çalışırsan lehim tümseği metal ile piezo arasında boşluk bırakır ve titreşim aktarılamaz. Düz pirinç arka yüzü sert epoksiyle yapıştırdığında %100 sıfır temas elde edilir ve radyal gerilme doğrudan plaka bükülmesine dönüşür!',
      warn: 'KESİNLİKLE silikon, sıcak silikon (silikon tabancası) veya çift taraflı köpük bant kullanma! Yumuşak yapıştırıcılar amortisör gibi davranır ve 1–4 kHz dalgaların %80’ini yutar.',
      check: '✓ Kontrol: 20 dk sonunda 8 piezo tırnakla yoklandığında taş gibi sert yapışmış ve tüm kablo çıkışları en yakın dış kenara bakıyor olmalı.',
      parts: ['P-01', 'P-02'],
    },
    {
      num: '06 / 10',
      shortTitle: 'Göz Hizası Kesit & 20mm Boşluk',
      tag: 'FİZİKSEL DOĞRULAMA · ±Z BÜKÜLME',
      title: 'Göz Hizası Yan Kesit: 20 mm Hava Boşluğu ve Gerilimsiz Kablo Çıkışı',
      subtitle: 'Plakayı düz çevirip 4 yeşil sünger takozun üzerine koy; piezolar masaya hiç değmeden 20 mm havada asılı kalır.',
      what: '3B kamera tam masa hizasına (göz hizasına) indi: Plakanın yükünü sadece köşelerdeki 4 yeşil 25 mm sünger takoz taşır. Mavi ışıklı bölge, alttaki 8 piezo ile masa arasındaki 20 mm’lik boş hava koridorunu gösterir.',
      how: '1) Epoksi tamamen kuruyunca plakayı dikkatlice düz çevir (pürüzsüz çıplak alüminyum üstte, 8 piezo altta).\n2) Plakayı 4 adet 25 mm yeşil sünger takozun üstüne (T1..T4 işaretleri takozlara gelecek şekilde) oturt.\n3) Göz hizasına eğilip plakanın altına bak: 8 piezonun hiçbiri ve hiçbir lehim noktası masaya değmemeli.\n4) Her kenardan çıkan 2’şer burgu kablo çiftini (toplam 8 çift), plakayı aşağı çekmeyecek biçimde 2 cm gevşek bir "U" kavisi vererek masa yüzeyine indir ve kenardan 2 cm dışarıda masaya bir parça bantla sabitle.',
      why: 'Piezo plakaya paralel yapışıkken elektrik gerilimiyle genişleyip daralır (bimorf etki) ve plakayı AŞAĞI–YUKARI (±z ekseninde) büker. Kablolara verilen minik gevşek kavis, plakanın özgürce sallanmasını sağlar ve kabloların lehim yerini çekiştirmesini önler.',
      warn: 'Piezoların üstüne basan veya kabloları gergin çekilmiş bir plaka yamulur, kum hep bir köşeye kayar! Masaya indirdiğin kablolar mutlaka serbest ve gevşek kavisli olmalı.',
      check: '✓ Kontrol: Plakanın altından bir kurşun kalem geçirdiğinde hiçbir piezoya veya takılmadan 20 mm boşluktan rahatça geçmeli.',
      parts: ['P-01', 'P-02', 'P-03'],
    },
    {
      num: '07 / 10',
      shortTitle: '8× 100 Ω 2W Direnç & BTL Hat',
      tag: 'PARÇA P-04 · KRİTİK KABLO ŞEMASI',
      title: '8× 100 Ω 2W Seri Koruma Direnci ve Bağımsız BTL (−) Dönüş Kablolaması',
      subtitle: 'Kırmızı (+) hat 100 Ω 2W dirençten geçer; Siyah (−) hat dirençsiz ve DİĞER KANALLARLA BİRLEŞTİRİLMEDEN doğrudan amfiye gider!',
      what: '3B sahnede plakanın 4 kenarının 2.5 cm dışına dizilmiş 8 adet klemensli 100 Ω 2W direnç bloğunu (R1..R8) ve her piezodan gelen Kırmızı (+) / Mavi-Siyah (−) çift kabloyu görüyorsun. Renk halkaları: Kahverengi – Siyah – Kahverengi – Altın.',
      how: '1) YÖN KONTROLÜ: 100 Ω 2W direnç kutupsuzdur (sağı solu fark etmez). Her kanal (P1..P8) için 1 adet direnç ayır.\n2) KIRMIZI (+) HAT BAĞLANTISI: Piezonun KIRMIZI (+ beyaz seramik) kablosunu direncin 1. bacağına lehimle (veya 2’li vidalı klemense sık). Direncin 2. bacağına amfiye gidecek yeni bir kırmızı kabloyu (20–30 cm) bağla.\n3) YALITIM: Direnç bacaklarının çıplak metal kısımlarını ısıyla daralan makaron veya elektrik bandıyla tamamen kapat (metal plakaya veya yan tele değmesin).\n4) SİYAH (−) HAT BAĞLANTISI: Piezonun SİYAH (− sarı pirinç) kablosuna DİRENÇ TAKMA; bu kabloyu kendi kanalının amfi (−) klemensine kadar tek başına uzat.',
      why: 'İki temel elektrik kuralı vardır: (1) Piezo 15–30 nF’lık bir kapasitördür; 4 kHz’de empedansı düşer, seri 100 Ω 2W direnç TPA3116D2 amfiyi aşırı akım korumasından korur (0.25W küçük direnç 30 saniyede yanar, mutlaka 2W kullan!). (2) TPA3116D2 BTL (Köprü) çıkışlıdır: L− ve R− uçları toprak (0V) değildir, aktif ters fazlı çıkışlardır!',
      warn: 'EN KRİTİK KABLO UYARISI: 8 piezonun Siyah (−) kablolarını ASLA tek bir ortak toprakta (Common GND) birleştirme! Her piezonun Siyah (−) kablosu yalnızca kendi amfi kanalının (L− veya R−) klemensine bağımsız bağlanmalıdır; birleştirirsen amfi anında kısa devre yapar!',
      check: '✓ Kontrol: 8 kanalda da Kırmızı (+) → [100 Ω 2W] → Amfi (+), Siyah (−) → [Doğrudan] → Amfi (−) şeklinde tamamen izole ve bağımsız 8 çift hazır.',
      parts: ['P-02', 'P-04'],
    },
    {
      num: '08 / 10',
      shortTitle: '4× Amfi Klemens & 24V Güç',
      tag: 'PARÇA P-05 & P-06 · 24 PIN BAĞLANTI',
      title: '4× TPA3116D2 Stereo Amfi Klemens Vidalaması ve 24V 5A DC Güç Dağıtımı',
      subtitle: 'Her amfinin 4 hoparlör çıkış klemensi (L+, L−, R+, R−) plakanın bir kenarını sürer; 24V DC güç arkadaki 1→4 ahtapot kablodan gelir.',
      what: '3B sahnede plakanın solunda Amfi-1 (Kuzey) & Amfi-4 (Batı), sağında Amfi-2 (Doğu) & Amfi-3 (Güney) simetrik dizilmiştir. Tüm amfilerin mavi 4’lü çıkış klemensleri plakaya, 24V güç girişleri arkadaki 1→4 dağıtıcı bloğa, AUX girişleri ise öndeki ses kartına bakar.',
      how: '1) KLEMENS VİDALAMA (Her kablo ucunu 6 mm soy, telleri burkup klemense sok ve vidayı iyice sık):\n   • AMFİ-1 (Kuzey): L+ ← R1(Kırmızı) · L− ← P1(Siyah)  |  R+ ← R2(Kırmızı) · R− ← P2(Siyah)\n   • AMFİ-2 (Doğu):  L+ ← R3(Kırmızı) · L− ← P3(Siyah)  |  R+ ← R4(Kırmızı) · R− ← P4(Siyah)\n   • AMFİ-3 (Güney): L+ ← R5(Kırmızı) · L− ← P5(Siyah)  |  R+ ← R6(Kırmızı) · R− ← P6(Siyah)\n   • AMFİ-4 (Batı):  L+ ← R7(Kırmızı) · L− ← P7(Siyah)  |  R+ ← R8(Kırmızı) · R− ← P8(Siyah)\n2) 24V DC GÜÇ BAĞLANTISI (Adaptör fişe TAKILI DEĞİLKEN!): 24V 5A adaptör ucunu 1 Dişi → 4 Erkek 5.5×2.5 mm DC ahtapot kabloya tak; 4 erkek ucu 4 amfinin DC IN soketine tak. (Eğer amfinde DC soket yerine vidalı VCC/GND varsa: Adaptörün İÇ MERKEZ PİMİ = +24V VCC, DIŞ KILIFI = GND−).\n3) DÜĞME AYARLARI: 4 amfinin tamamında Bass & Treble düğmelerini tam ORTAYA (Saat 12), Ses (Volume) düğmelerini ise %30 seviyesine getir.',
      why: '1.0 mm alüminyum plakada kumu havaya sıçratacak ivme (Γ > 1g) için piezolara 15–22 Vpp gerilim gerekir. 24V beslemeli 4 adet TPA3116D2 (8×50W) kartı, ısınmadan ve sinyal kırpmadan (clipping) 8 kanala eşit kazanç sağlar.',
      warn: 'Klemens dışına tek bir ince bakır tel bile taşarsa yan klemense değip amfiyi yakabilir! Vidaları sıktıktan sonra her kabloyu hafifçe çekip yerinden çıkmadığını test et. 24V DC ters kutup (+ / −) amfiyi anında yakar!',
      check: '✓ Kontrol: 4 amfinin 16 hoparlör vidası sıkı, taşan bakır tel yok, 4 DC güç ucu takılı ve 4 ses düğmesi aynı hizada (%30). (Tam CH1–CH8 tablosu için üstten "Kablo & Pin Haritası"na tıkla!)',
      parts: ['P-04', 'P-05', 'P-06'],
    },
    {
      num: '09 / 10',
      shortTitle: '7.1 Ses Kartı & 4× TRS AUX',
      tag: 'PARÇA P-07 · RENK KODLU JAK & OS AYARI',
      title: '7.1 USB Ses Kartı, 4× 3.5 mm TRS Stereo Kablo Pinleri ve Bilgisayar Ayarı',
      subtitle: 'Renk kodlu 4 jakı 4 amfinin AUX IN girişine tak, USB’yi bilgisayara bağla ve işletim sisteminde 7.1 Tam Aralık (Full-Range) modunu aç.',
      what: '3B sahnede öndeki 7.1 USB Ses Kartından çıkan Yeşil, Siyah/Gri, Turuncu ve Camgöbeği renkli 4 stereo TRS AUX kablosunun her bir amfinin ön ses girişine, mavi USB kablosunun ise doğrudan bilgisayara bağlandığını görüyorsun.',
      how: '1) 4× 3.5 mm TRS STEREO AUX KABLOSUNU TAK (Fiş üzerinde 2 siyah yalıtım halkası = 3 metal bölge: Uç=Sol/L, Orta=Sağ/R, Gövde=GND):\n   • 🟢 YEŞİL JAK (Front L/R)   → Amfi-1 AUX IN  (Sol=P1 Kuzey-Sol, Sağ=P2 Kuzey-Sağ)\n   • ⚫ SİYAH JAK (Rear L/R)    → Amfi-2 AUX IN  (Sol=P3 Doğu-Üst, Sağ=P4 Doğu-Alt)\n   • 🟠 TURUNCU JAK (Cen / Sub) → Amfi-3 AUX IN  (Sol/Tip=P5 Güney-Sağ, Sağ/Ring=P6 Güney-Sol)\n   • ⚪ GRİ JAK (Side L/R)      → Amfi-4 AUX IN  (Sol=P7 Batı-Alt, Sağ=P8 Batı-Üst)\n   *(Not: Amfinde 3.5 mm yerine RCA girişi varsa 3.5mm→2×RCA kablo kullan: BEYAZ RCA = Sol/L, KIRMIZI RCA = Sağ/R; 3 pin XH2.54 soket varsa L=Sol, G=GND, R=Sağ).* \n2) USB BAĞLANTISI: Ses kartının USB kablosunu doğrudan bilgisayarın anakart USB portuna tak (ucuz pasif çoklayıcı/hub kullanma).\n3) WINDOWS / macOS SES AYARI: Ses Denetim Masası (mmsys.cpl) → USB 7.1 Ses Kartı → Yapılandır → "7.1 Surround" seç → Tüm hoparlörleri "Tam Aralık (Full-Range)" işaretle → "Bass Management / Subwoofer Crossover" kutusunu KAPAT → Gelişmiş sekmesinde "16 bit, 48000 Hz" seç ve tüm efektleri (Enhancements) kapat.',
      why: 'Eğer 2 halkalı Stereo (TRS) yerine 1 halkalı Mono (TS) kablo kullanırsan her kenardaki ikinci piezo (P2, P4, P6, P8) tamamen susar! Benzer şekilde, Windows ayarında Subwoofer/Bass filtresi açık kalırsa Turuncu jaktaki Sağ (Sub) kanal 120 Hz üstünü keser ve Güney kenardaki P6 piezosu 1–4 kHz sinyallerini alamaz.',
      warn: 'Telefon kulaklığı gibi 3 siyah halkalı mikrofonlu (TRRS) kablolar bazı TPA3116D2 soketlerinde toprak (GND) kayması yapıp vızıltı çıkarır. Standart 2 siyah halkalı (3 kutuplu) TRS Stereo AUX kablo kullan!',
      check: '✓ Kontrol: Windows 7.1 Yapılandır ekranında "Test Et" butonuna bastığında 8 kanalın her biri sırayla kendi kenarındaki piezodan (P1→P2→P3→P4→P5→P6→P7→P8) net ses vermeli.',
      parts: ['P-05', 'P-07'],
    },
    {
      num: '10 / 10',
      shortTitle: 'Multimetre Testi & Kum Sentezi',
      tag: 'CANLI KALİBRASYON · 0–9 RAKAM SENTEZİ',
      title: 'Güç Öncesi Multimetre Kontrolü, Kum Serpme ve Canlı “3” Rakamı Sentezi!',
      subtitle: '30 saniyelik kısa devre testini yap, 1 tatlı kaşığı kuru kuvars kumu serp ve PULSE+ ekranıyla paralel oluşan ilk rakamını izle.',
      what: '3B sahnede sistem tam güçle çalışıyor: 4 amfinin yeşil güç LED’leri yanık, kablolardan faz-senkronlu sinyaller akıyor, 8 piezo altın dalga halkaları yayıyor ve plaka üzerindeki 12.000 kum taneciği zıplayarak “3” rakamının düğüm vadisine kilitleniyor.',
      how: '1) GÜÇ ÖNCESİ 30 SANİYELİK MULTİMETRE TESTİ (Adaptör henüz fişte değilken!): Multimetreyi Direnç (Ω) kademesine al. Her amfinin L+/L− ve R+/R− klemenslerine probları dokundur. Piezo DC’de kapasitör olduğu için ekranda OL / sonsuz direnç görmelisin. Eğer 0 Ω veya ~100 Ω sabit okuyorsan o piezo kablolarında kısa devre vardır — gücü açmadan düzelt!\n2) GÜCÜ VER: 24V 5A adaptörü prize tak; 4 amfinin güç LED’lerinin yandığını ve hiçbir direncin ısınmadığını kontrol et.\n3) KUM SERP: 0.1–0.3 mm kuru beyaz silis/kuvars kumundan SADECE 1 tatlı kaşığı (~4 gram) alıp çay süzgeciyle plakanın üstüne ince, homojen bir örtü gibi serp.\n4) CANLI SENTEZ: PULSE+ ekranında "Stüdyo" sekmesine geç → Donanım: "8 Piezo (Ev Prototipi)", Malzeme: "Alüminyum" seç → "Ses Açık" butonuna bas → "3" rakamına tıkla.\n5) KAZANÇ KALİBRASYONU: 4 amfinin ses düğmelerini yavaşça %30’dan %45–%55 aralığına getir. 2–4 saniye içinde titreşen bölgelerdeki kum zıplayıp ekrandaki “3” rakamıyla birebir aynı düğüm çizgisinde duracaktır!',
      why: 'Kazanç doğru eşiğe (%45–%55) geldiğinde rakamın dışındaki plaka ivmesi yerçekimini aşar (Γ = a/g > 1). Kum tanecikleri hiçbir yazılım hilesi olmadan yalnızca 8 piezonun yıkıcı girişimle susturduğu (I ≈ 0) sessiz vadide birikir!',
      warn: 'Sorun Giderme: (1) Kum hiç zıplamıyorsa amfi sesini biraz daha aç veya epoksinin sert kuruduğunu kontrol et. (2) Rakam yamuk/bulanık çıkıyorsa 1 piezonun (+)/(−) kablosu ters lehimlenmiştir veya 1 kanalın AUX/klemens bağlantısı gevşektir.',
      check: '✓ Tebrikler! Artık 0’dan 9’a tüm rakamları, harfleri, kendi çizimlerini ve Fizik Lab içindeki canlı frekans kaydırıcılarını gerçek metal plakan üzerinde paralel çalıştırabilirsin.',
      parts: ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07'],
    },
  ],
  en: [
    {
      num: '01 / 10',
      shortTitle: 'System & Signal Flow',
      tag: 'ARCHITECTURE OVERVIEW',
      title: 'PULSE+ Real-World Hardware Architecture: Full Cable Flow from PC to Sand',
      subtitle: 'An 8-channel phase-coherent acoustic bench built from 7 standard parts and 4 clean cabling stages — zero Arduino or CNC machining.',
      what: 'In the 3D workbench on the left, you see the complete physical layout: a 250×250×1.0 mm flat aluminum plate resting on 4 green foam corner pads, 8 underside parallel 35 mm piezo discs, 8× 100 Ω 2W series resistors around the perimeter, 4 symmetrical TPA3116D2 stereo amps on the left and right, a 7.1 USB sound card in front, and a 24V power brick + laptop in the back.',
      how: '1) DIGITAL STAGE (Blue USB Cable): PULSE+ on your laptop computes 8 frequencies and phases, sending them via USB to the front 7.1 USB Sound Card.\n2) ANALOG LINE STAGE (4× Color-Coded 3.5 mm TRS AUX Cables): The Green, Black, Orange, and Grey stereo jacks feed the AUX IN sockets of the 4 TPA3116D2 amplifiers.\n3) POWER STAGE (Orange 24V DC 1→4 Octopus Splitter): The rear 24V 5A DC brick powers all 4 amps cleanly through a 1-to-4 barrel splitter.\n4) SPEAKER & PIEZO STAGE (8× Red/Black Twisted Pairs + 8× 100 Ω Resistors): Each amp’s independent BTL L and R outputs drive 2 underside piezos through series 100 Ω resistors.',
      why: 'Why no Arduino? Driving 8 piezos with 8 simultaneous sine waves (200 Hz – 4500 Hz) and microsecond phase coherence requires an 8-channel 48 kHz synchronous DAC. A standard 7.1 USB sound card is already a plug-and-play phase-locked 8-channel signal generator!',
      warn: 'Cable Hygiene Tip: Before starting, make 8 masking-tape labels (P1 through P8) and tag BOTH ends of every twisted-pair wire as you solder it.',
      check: '✓ Prep: 70×50 cm flat desk, 320°C soldering iron + solder, 5-min 2-part epoxy, 400-grit sandpaper, mm ruler, marker, wire strippers, small Phillips screwdriver.',
      parts: ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07'],
    },
    {
      num: '02 / 10',
      shortTitle: 'Plate & Millimeter Grid',
      tag: 'PART P-01 · 250 × 250 × 1.0 mm',
      title: 'Metal Plate Selection & Marking P1..P8 and T1..T4 Millimeter Coordinates',
      subtitle: 'Flip a 250×250 mm × 1.0 mm 6061-T6 aluminum sheet upside down and mark all 4 pad centers and 8 piezo centers accurately.',
      what: 'In the 3D view, the plate is flipped upside down displaying its millimeter ruler grid. The plate stays 100% flat with zero holes or grooves. Use 1.0 mm (max 1.2 mm) 6061-T6 aluminum.',
      how: '1) Lay the plate UNDERSIDE UP on a soft cloth so the top face stays scratch-free.\n2) Measure 35 mm inward in both X and Y from all 4 corners to mark the 4 Foam Pad Centers (T1..T4).\n3) Label the 4 edges clockwise: NORTH, EAST, SOUTH, WEST.\n4) Along every 250 mm edge, measure 85 mm and 165 mm from the corner, and 18 mm inward from the outer rim to mark the 8 Piezo Centers (North: P1-P2, East: P3-P4, South: P5-P6, West: P7-P8).\n5) Lightly scuff only those 8 Ø35 mm circles with 400-grit sandpaper and degrease thoroughly with isopropyl alcohol.',
      why: 'Flexural rigidity scales with thickness cubed (D ∝ h³): a 3 mm sheet is 27× stiffer than a 1 mm sheet and will not flex under piezo discs. Placing piezos at L/3 (85 mm) and 2L/3 (165 mm) excites both symmetric and asymmetric modes for all digits 0–9.',
      warn: 'Critical Mistake: Skipping the sanding and alcohol wipe leaves invisible rolling oils on aluminum, causing epoxy-bonded piezos to pop off after 10 minutes of vibration!',
      check: '✓ Verify: Plate is dead flat; P1..P8 are labeled, scuffed, and completely oil-free.',
      parts: ['P-01'],
    },
    {
      num: '03 / 10',
      shortTitle: '4× 2.5 cm Isolation Pads',
      tag: 'PART P-03 · ACOUSTIC ISOLATION',
      title: 'Placing the 4 Soft 2.5 cm (25 mm) Foam / Silicone Corner Isolation Pads',
      subtitle: 'Never bolt the center of the plate! It floats freely on 4 soft pads inset 35 mm from the corners, creating a 20 mm air gap.',
      what: 'Four 30×30 mm base × 25 mm (2.5 cm) tall medium-soft open-cell EVA foam, acoustic foam, or soft silicone blocks.',
      how: '1) Arrange the 4 pads on your desk in an 180 × 180 mm square matching the T1..T4 corner marks.\n2) Stick thin double-sided tape ONLY to the bottom face touching the desk so you can still lift the plate anytime.\n3) Rest the plate on top and check with a spirit level that all 4 corners sit completely level.',
      why: 'The 25 mm height solves two physics constraints at once: it enforces the true free-edge Kirchhoff–Love boundary condition (preventing energy leakage into the desk) and gives the underside piezos + wires a 20 mm open-air corridor.',
      warn: 'Do NOT use hard wood, metal standoffs, or rigid plastic feet — hard mounts clamp nodal lines and distort asymmetric digits.',
      check: '✓ Verify: Plate sits level, bounces freely when tapped lightly, and has ≥20 mm open space underneath.',
      parts: ['P-01', 'P-03'],
    },
    {
      num: '04 / 10',
      shortTitle: 'Piezo (+/−) Wire Solder',
      tag: 'PART P-02 · 22 AWG TWISTED PAIR',
      title: 'Piezo Lead Soldering: Inner White Ceramic (+), Outer Brass (−) & Twisted Pair',
      subtitle: 'Solder 40 cm red (+) and black (−) 22 AWG stranded twisted-pair wires to all 8 piezos BEFORE gluing them to the plate.',
      what: 'The isolated 3D closeup shows a magnified 35 mm piezo disc, solder fillets, 320°C iron tip, and helical twisted pair. Inner Ø25 mm WHITE PZT CERAMIC = Positive (+ Signal); outer Ø35 mm YELLOW BRASS RIM = Negative (− Return).',
      how: '1) CUT & TIN: Cut eight 40 cm RED and eight 40 cm BLACK 22–24 AWG STRANDED copper wires. Strip 3 mm on each end and pre-tin with solder.\n2) RED (+) SOLDER: Set iron to 320°C. Place a tiny dab of flux near the OUTER EDGE of the inner white ceramic (not dead center) and solder the RED wire in UNDER 2 SECONDS.\n3) BLACK (−) SOLDER: Lightly scrape a 2 mm spot on the outer yellow brass rim to remove oxidation and solder the BLACK wire there.\n4) TWIST & LABEL: Twist each red/black pair together tightly along its length to cancel EMI. Add a tiny strain-relief dab on the wire insulation (not on the ceramic) and label the free ends P1..P8.',
      why: 'Stranded 22–24 AWG wire stays flexible so it never damps plate motion or snaps off. Twisting the pair cancels 2–5 kHz electromagnetic crosstalk. Identical polarity (+ ceramic, − brass) across all 8 discs is mandatory so phases add constructively rather than inverting by 180°.',
      warn: 'Holding the iron on the white ceramic for >3 seconds delaminates the silver electrode permanently! Pre-tin the wire first so the joint melts in one quick touch.',
      check: '✓ Verify: All 8 piezos have Red (+) on inner white ceramic, Black (−) on outer brass rim, neatly twisted and labeled P1..P8.',
      parts: ['P-02'],
    },
    {
      num: '05 / 10',
      shortTitle: 'Underside Parallel Epoxy',
      tag: 'CRITICAL STEP · FACE-TO-FACE BONDING',
      title: 'Flip Plate 180° & Bond All 8 Piezos Parallel to the UNDERSIDE with Rigid Epoxy',
      subtitle: 'The flat unwired brass backing glues flush to the plate; the white ceramic and solder joints face OUTWARD into the air!',
      what: 'In the 3D scene, the plate flips upside down, the cyan 3D syringe dispenses rigid 2-part epoxy onto P1..P8, and all 8 wired piezos descend flush onto the underside.',
      how: '1) Mix equal pea-sized portions of 5-minute 2-part (A+B) rigid clear epoxy for 30 seconds (mix in two batches of 4 piezos so it never cures early).\n2) Spread a thin, uniform coat over the scuffed P1..P8 circles.\n3) Press each piezo down with its FLAT UNWIRED BRASS BACK against the epoxy, keeping the WHITE CERAMIC + SOLDERED SIDE facing YOU (outward).\n4) Point each twisted pair straight toward its nearest outer edge (P1-P2 North, P3-P4 East, P5-P6 South, P7-P8 West).\n5) Hold firm pressure for 60 seconds to expel air bubbles, wipe excess squeeze-out, and cure undisturbed for 20 minutes.',
      why: 'Facing the solder joints outward prevents solder bumps from lifting the piezo off the plate. The flat brass back bonds 100% flush via a thin rigid epoxy film, transferring radial piezo strain directly into vertical plate bending!',
      warn: 'NEVER use silicone, hot-melt glue, or double-sided foam tape! Soft adhesives act like shock absorbers and eat 80% of 1–4 kHz vibration energy.',
      check: '✓ Verify: After 20 min, all 8 piezos are rock-solid flush against the underside with leads pointing cleanly to the nearest edges.',
      parts: ['P-01', 'P-02'],
    },
    {
      num: '06 / 10',
      shortTitle: 'Eye-Level Cross-Section',
      tag: 'PHYSICAL VERIFICATION · ±Z BENDING',
      title: 'Eye-Level Side Cross-Section: 20 mm Air Gap & Slack Cable Routing',
      subtitle: 'Turn the plate right-side up onto the 4 green corner pads and inspect from eye level — piezos float 20 mm above the desk.',
      what: 'The 3D camera drops to desk height: the 4 green 25 mm pads carry the plate’s weight while the cyan beam highlights the 20 mm open-air gap under all 8 suspended piezos.',
      how: '1) Once cured, turn the plate right-side up (smooth bare metal on top, 8 piezos underneath).\n2) Place the plate onto the 4 green 25 mm corner pads matching T1..T4.\n3) Crouch to eye level and verify that ZERO piezos or solder blobs touch the desk.\n4) Guide each edge’s two twisted pairs down to the tabletop with a gentle 2 cm "U" slack loop and tape them lightly to the desk 2 cm outside the plate perimeter.',
      why: 'An underside parallel piezo expands and contracts radially with AC voltage, creating a bimorph bending moment that flexes the plate vertically (±z). The gentle cable slack lets the plate vibrate freely without tugging on the solder joints.',
      warn: 'Tight, pulled wires tilt the plate and cause sand to slide downhill to one side! Always leave a relaxed slack loop from every piezo to the desk.',
      check: '✓ Verify: A pencil slides smoothly under all 8 piezos inside the 20 mm air corridor without snagging.',
      parts: ['P-01', 'P-02', 'P-03'],
    },
    {
      num: '07 / 10',
      shortTitle: '8× 100 Ω 2W & BTL Wires',
      tag: 'PART P-04 · CRITICAL WIRING RULE',
      title: 'Wiring 8× 100 Ω 2W Series Protection Resistors & Independent BTL (−) Returns',
      subtitle: 'Each Red (+) wire passes through one 100 Ω 2W resistor; each Black (−) wire runs straight to its own amp terminal — NEVER tied together!',
      what: 'In the 3D scene, eight terminal-mounted 100 Ω 2W metal-film resistors (R1..R8, Brown–Black–Brown–Gold) ring the plate perimeter, with Red (+) passing through the resistor and Black/Cyan (−) passing cleanly alongside it.',
      how: '1) NO POLARITY: Resistors have no +/− direction. Prepare one 100 Ω 2W resistor per channel (R1..R8).\n2) RED (+) SERIES LINE: Connect each piezo’s RED (+ white ceramic) wire to Resistor Leg-1 (via screw terminal or solder). Connect Resistor Leg-2 to a 20–30 cm red wire heading to the amp’s (+) speaker terminal.\n3) INSULATE: Cover both exposed resistor leads completely with heat-shrink tubing or electrical tape so they can never touch the aluminum plate or neighboring channels.\n4) BLACK (−) DIRECT LINE: Do NOT put a resistor on the BLACK (− brass) wire; run it directly and independently to the matching amp’s (−) speaker terminal.',
      why: 'Two essential electrical facts: (1) A piezo is a 15–30 nF capacitor whose impedance drops at 3–5 kHz; a series 100 Ω 2W resistor keeps the TPA3116D2 amp safely loaded (1/4W resistors burn up in seconds!). (2) TPA3116D2 outputs are BTL (Bridge-Tied Load): L− and R− are active inverted outputs, NOT common ground!',
      warn: 'MOST IMPORTANT WIRING WARNING: NEVER tie the 8 black (−) wires together into a common ground! Each piezo’s black wire must return exclusively to its own channel’s L− or R− terminal, or the BTL amplifier will short-circuit immediately!',
      check: '✓ Verify: All 8 channels follow Amp (+) → [100 Ω 2W] → Piezo Red (+), and Amp (−) → [Direct] → Piezo Black (−), fully insulated.',
      parts: ['P-02', 'P-04'],
    },
    {
      num: '08 / 10',
      shortTitle: '4× Amps & 24V DC Power',
      tag: 'PARTS P-05 & P-06 · 24-PIN WIRING',
      title: 'Wiring the 4× TPA3116D2 Stereo Amp Terminals & 24V 5A DC Power Distribution',
      subtitle: 'Each amp’s 4 screw terminals (L+, L−, R+, R−) drive one plate edge; the rear 1→4 barrel splitter delivers 24V DC to all 4 boards.',
      what: 'In the 3D workbench, Amp-1 (North) & Amp-4 (West) sit on the left and Amp-2 (East) & Amp-3 (South) sit on the right. Every amp has its blue speaker terminals facing the plate, 24V DC power jack facing the rear 1→4 splitter hub, and AUX input facing the front sound card.',
      how: '1) SCREW TERMINALS (Strip 6 mm, twist strands tightly, clamp securely):\n   • AMP-1 (North): L+ ← R1(Red) · L− ← P1(Black)  |  R+ ← R2(Red) · R− ← P2(Black)\n   • AMP-2 (East):  L+ ← R3(Red) · L− ← P3(Black)  |  R+ ← R4(Red) · R− ← P4(Black)\n   • AMP-3 (South): L+ ← R5(Red) · L− ← P5(Black)  |  R+ ← R6(Red) · R− ← P6(Black)\n   • AMP-4 (West):  L+ ← R7(Red) · L− ← P7(Black)  |  R+ ← R8(Red) · R− ← P8(Black)\n2) 24V DC POWER (With wall brick UNPLUGGED!): Plug the 24V 5A brick into the 1-female-to-4-male 5.5×2.5 mm DC octopus splitter and plug all 4 ends into the 4 amps. (If wiring screw VCC/GND instead: Center pin = +24V VCC, Outer sleeve = GND−).\n3) KNOB PRESETS: Set Bass & Treble to 12 o’clock (flat center) and Master Volume to 30% on all 4 boards.',
      why: 'Achieving >1g surface acceleration on a 1.0 mm aluminum plate demands 15–22 Vpp drive across each piezo. Four 24V-powered TPA3116D2 (2×50W) modules deliver clean, unclipped swing across all 8 channels without overheating.',
      warn: 'Even a single stray copper whisker bridging adjacent screw terminals can destroy a Class-D chip! Tug-test every screwed wire and verify +24V polarity before plugging into mains power.',
      check: '✓ Verify: All 16 speaker screws tight, zero stray strands, 4 DC plugs seated, all 4 volume knobs matched at 30%. (Click "Wiring & Pin Map" above for the full CH1–CH8 table!)',
      parts: ['P-04', 'P-05', 'P-06'],
    },
    {
      num: '09 / 10',
      shortTitle: '7.1 DAC & 4× TRS AUX',
      tag: 'PART P-07 · JACK COLOR & OS SETUP',
      title: '7.1 USB Sound Card, 4× 3.5 mm TRS Stereo Pinout & OS Full-Range Configuration',
      subtitle: 'Connect the 4 color-coded stereo jacks to the 4 amps, plug USB directly into your PC, and enable 7.1 Full-Range with Bass Management OFF.',
      what: 'The 3D scene shows the Green, Black/Grey, Orange, and Cyan 3.5 mm TRS cables routing cleanly from the front 7.1 USB DAC to all 4 amps, plus the blue USB data cable running straight to the laptop.',
      how: '1) PLUG 4× 3.5 mm TRS STEREO AUX CABLES (Must have 2 black insulating rings: Tip=Left/L, Ring=Right/R, Sleeve=GND):\n   • 🟢 GREEN JACK (Front L/R)   → Amp-1 AUX IN (L=P1 North-Left, R=P2 North-Right)\n   • ⚫ BLACK JACK (Rear L/R)    → Amp-2 AUX IN (L=P3 East-Top, R=P4 East-Bottom)\n   • 🟠 ORANGE JACK (Cen / Sub)  → Amp-3 AUX IN (Tip/Cen=P5 South-Right, Ring/Sub=P6 South-Left)\n   • ⚪ GREY JACK (Side L/R)     → Amp-4 AUX IN (L=P7 West-Bottom, R=P8 West-Top)\n   *(If your amp uses RCA inputs, use 3.5mm→2×RCA cables: WHITE RCA = Left/L, RED RCA = Right/R.)*\n2) USB CONNECTION: Plug the DAC directly into a native PC USB port (avoid unpowered USB hubs).\n3) OS AUDIO SETUP: Open Sound Control Panel (mmsys.cpl) → USB 7.1 DAC → Configure → Select "7.1 Surround" → Check ALL speakers as "Full-Range" → TURN OFF "Bass Management / Subwoofer Crossover" → Set Advanced format to "16-bit, 48000 Hz" and disable all Enhancements.',
      why: 'Using a 1-ring Mono (TS) cable silences the Right channel on every edge (P2, P4, P6, P8). Leaving Subwoofer Bass Management enabled filters everything above 120 Hz on the Orange jack’s Right (LFE) channel, silencing piezo P6!',
      warn: 'Avoid 3-ring phone headset cables (TRRS) — their extra microphone ring can shift the ground contact in TPA3116D2 sockets and introduce hum. Use standard 2-ring Stereo TRS cables.',
      check: '✓ Verify: Clicking Test in the OS 7.1 setup produces a crisp tone sequentially from all 8 edge piezos (P1→P8).',
      parts: ['P-05', 'P-07'],
    },
    {
      num: '10 / 10',
      shortTitle: 'Multimeter & Live Sand',
      tag: 'LIVE CALIBRATION · 0–9 SYNTHESIS',
      title: 'Pre-Power Multimeter Safety Check, Sand Sprinkling & Synthesizing Digit “3” Live!',
      subtitle: 'Run a 30-second continuity check, sprinkle 1 level teaspoon of quartz sand, and watch your real plate mirror PULSE+ live.',
      what: 'All 4 amps are powered on, glowing pulses stream through every cable, all 8 underside piezos radiate phase-locked bending waves, and 12,000 3D quartz grains lock into the nodal valley of digit “3”.',
      how: '1) 30-SECOND MULTIMETER CHECK (Before plugging in 24V!): Set multimeter to Ω mode and probe across L+/L− and R+/R− on all 4 amps. Because piezos are capacitive, you must read OL / open circuit. If you read 0 Ω or ~100 Ω steady, locate and fix the short before applying power!\n2) POWER ON: Plug the 24V 5A brick into AC mains; verify all 4 green amp LEDs light up and no resistors get hot.\n3) SPRINKLE SAND: Sift ONLY 1 level teaspoon (~4 g) of dry 0.1–0.3 mm white silica/quartz sand evenly over the top of the aluminum plate.\n4) LAUNCH SYNTHESIS: Switch PULSE+ to "Studio" → select "8 Piezos (Home Prototype)" and "Aluminum" → turn "Audio On" → click digit "3".\n5) GAIN CALIBRATION: Slowly raise all 4 amp volume knobs from 30% to 45%–55%. Within 2–4 seconds, sand bounces out of vibrating antinodes and settles crisply into the quiet “3” nodal valley!',
      why: 'Once gain reaches 45%–55%, antinode acceleration exceeds gravity (Γ = a/g > 1). Sand grains bounce freely until they fall into the exact curve where all 8 edge waves destructively cancel to dead silence (I ≈ 0)!',
      warn: 'Troubleshooting: (1) Sand won’t bounce → raise amp gain toward 55% or verify rigid epoxy cure. (2) Blurry digit → check if one piezo has reversed (+)/(−) leads or a loose screw terminal.',
      check: '✓ Congratulations! You can now run digits 0–9, words, custom drawings, and live Physics Lab frequency sliders in real time on your own desk.',
      parts: ['P-01', 'P-02', 'P-03', 'P-04', 'P-05', 'P-06', 'P-07'],
    },
  ],
};

// ---------------------------------------------------------------------------
// Complete End-to-End CH1–CH8 Master Wiring & Pinout Matrix (TR / EN)
// ---------------------------------------------------------------------------
export const WIRING_MATRIX = {
  tr: [
    { ch: 'CH1 · P1', pos: 'Kuzey-Sol (85 mm, 18 mm)', jack: '🟢 Yeşil Jak (Front)', trs: 'Uç (Tip = Sol / L) · Beyaz RCA', amp: 'Amfi-1 · OUT L+ / L−', res: 'R1 (100Ω 2W · L+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH2 · P2', pos: 'Kuzey-Sağ (165 mm, 18 mm)', jack: '🟢 Yeşil Jak (Front)', trs: 'Halka (Ring = Sağ / R) · Kırmızı RCA', amp: 'Amfi-1 · OUT R+ / R−', res: 'R2 (100Ω 2W · R+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH3 · P3', pos: 'Doğu-Üst (85 mm, 18 mm)', jack: '⚫ Siyah Jak (Rear)', trs: 'Uç (Tip = Sol / L) · Beyaz RCA', amp: 'Amfi-2 · OUT L+ / L−', res: 'R3 (100Ω 2W · L+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH4 · P4', pos: 'Doğu-Alt (165 mm, 18 mm)', jack: '⚫ Siyah Jak (Rear)', trs: 'Halka (Ring = Sağ / R) · Kırmızı RCA', amp: 'Amfi-2 · OUT R+ / R−', res: 'R4 (100Ω 2W · R+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH5 · P5', pos: 'Güney-Sağ (165 mm, 18 mm)', jack: '🟠 Turuncu Jak (Cen/Sub)', trs: 'Uç (Tip = Center / L) · Beyaz RCA', amp: 'Amfi-3 · OUT L+ / L−', res: 'R5 (100Ω 2W · L+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH6 · P6', pos: 'Güney-Sol (85 mm, 18 mm)', jack: '🟠 Turuncu Jak (Cen/Sub)', trs: 'Halka (Ring = Sub / R · Filtre KAPALI)', amp: 'Amfi-3 · OUT R+ / R−', res: 'R6 (100Ω 2W · R+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH7 · P7', pos: 'Batı-Alt (165 mm, 18 mm)', jack: '⚪ Gri Jak (Side)', trs: 'Uç (Tip = Sol / L) · Beyaz RCA', amp: 'Amfi-4 · OUT L+ / L−', res: 'R7 (100Ω 2W · L+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
    { ch: 'CH8 · P8', pos: 'Batı-Üst (85 mm, 18 mm)', jack: '⚪ Gri Jak (Side)', trs: 'Halka (Ring = Sağ / R) · Kırmızı RCA', amp: 'Amfi-4 · OUT R+ / R−', res: 'R8 (100Ω 2W · R+ ile Kırmızı arası)', piezo: 'Kırmızı(+) Beyaz Seramik · Siyah(−) Pirinç' },
  ],
  en: [
    { ch: 'CH1 · P1', pos: 'North-Left (85 mm, 18 mm)', jack: '🟢 Green Jack (Front)', trs: 'Tip (Left / L) · White RCA', amp: 'Amp-1 · OUT L+ / L−', res: 'R1 (100Ω 2W · Series on L+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH2 · P2', pos: 'North-Right (165 mm, 18 mm)', jack: '🟢 Green Jack (Front)', trs: 'Ring (Right / R) · Red RCA', amp: 'Amp-1 · OUT R+ / R−', res: 'R2 (100Ω 2W · Series on R+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH3 · P3', pos: 'East-Top (85 mm, 18 mm)', jack: '⚫ Black Jack (Rear)', trs: 'Tip (Left / L) · White RCA', amp: 'Amp-2 · OUT L+ / L−', res: 'R3 (100Ω 2W · Series on L+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH4 · P4', pos: 'East-Bottom (165 mm, 18 mm)', jack: '⚫ Black Jack (Rear)', trs: 'Ring (Right / R) · Red RCA', amp: 'Amp-2 · OUT R+ / R−', res: 'R4 (100Ω 2W · Series on R+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH5 · P5', pos: 'South-Right (165 mm, 18 mm)', jack: '🟠 Orange Jack (Cen/Sub)', trs: 'Tip (Center / L) · White RCA', amp: 'Amp-3 · OUT L+ / L−', res: 'R5 (100Ω 2W · Series on L+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH6 · P6', pos: 'South-Left (85 mm, 18 mm)', jack: '🟠 Orange Jack (Cen/Sub)', trs: 'Ring (Sub / R · Crossover OFF)', amp: 'Amp-3 · OUT R+ / R−', res: 'R6 (100Ω 2W · Series on R+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH7 · P7', pos: 'West-Bottom (165 mm, 18 mm)', jack: '⚪ Grey Jack (Side)', trs: 'Tip (Left / L) · White RCA', amp: 'Amp-4 · OUT L+ / L−', res: 'R7 (100Ω 2W · Series on L+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
    { ch: 'CH8 · P8', pos: 'West-Top (85 mm, 18 mm)', jack: '⚪ Grey Jack (Side)', trs: 'Ring (Right / R) · Red RCA', amp: 'Amp-4 · OUT R+ / R−', res: 'R8 (100Ω 2W · Series on R+ Red)', piezo: 'Red(+) White Ceramic · Black(−) Brass' },
  ],
};

// ---------------------------------------------------------------------------
// Zero-Link Complete Parts & Alternatives Inventory (P-01 .. P-07)
// ---------------------------------------------------------------------------
export const BUILD_BOM = {
  tr: [
    {
      code: 'P-01',
      name: 'Düz Kare Metal Plaka (Alüminyum 6061-T6)',
      qty: '1 Adet',
      spec: '250 × 250 mm kare, 1.0 mm kalınlık (0.8 – 1.2 mm aralığı), tamamen düz ve deliksiz.',
      alt: 'C260 Pirinç Levha (250×250×0.8 mm — sıcak altın tınılı) veya 304 Paslanmaz Çelik (250×250×0.8 mm).',
      why: '1.0 mm kalınlık piezo disklerin bükülme dalgası üretmesi için ideal rijitliktedir; 3 mm levha 27× daha serttir.',
    },
    {
      code: 'P-02',
      name: '35 mm Piezoelektrik Seramik Disk (PZT) + Sert Epoksi',
      qty: '8 Adet (+2 Yedek)',
      spec: 'Ø35 mm pirinç tabanlı, Ø25 mm PZT seramik katmanlı pasif piezo disk + 5 dk çift bileşenli (A+B) şeffaf epoksi.',
      alt: 'Ø27 mm Piezo Disk veya Dayton Audio DAEX19CT-4 (19 mm, 4 Ω, 5W) mini yüzey uyarıcı (exciter).',
      why: 'Plakanın ALT YÜZÜNE paralel yapıştırılarak metali aşağı–yukarı (±z) büken eğilme momenti üretir.',
    },
    {
      code: 'P-03',
      name: 'Yumuşak Akustik İzolasyon Takozu (2.5 cm Yükseklik)',
      qty: '4 Adet',
      spec: '30 × 30 mm taban, 25 mm (2.5 cm) yükseklik, orta-yumuşak EVA sünger veya silikon küp.',
      alt: '25 mm kalınlıkta yoğun bulaşık süngeri küpleri, neopren kauçuk takoz veya yumuşak silikon stoper.',
      why: 'Plakayı köşelerden 35 mm içeride taşır; alttaki piezolara 20 mm hava boşluğu açar ve titreşimi masadan yalıtır.',
    },
    {
      code: 'P-04',
      name: '100 Ω 2 Watt Seri Koruma Direnci + 22 AWG Çok Telli Kablo',
      qty: '8 Direnç + 6m Kırmızı/Siyah Kablo',
      spec: '100 Ohm, 2 Watt (%5 veya %1) metal film / karbon direnç + 22–24 AWG çok telli esnek bakır kablo + makaron / 8’li klemens.',
      alt: '47 Ω – 150 Ω arası herhangi bir 2W / 3W taş veya metal oksit direnç (DAEX19CT-4 exciter kullanılırsa direnç gerekmez).',
      why: 'Piezo kapasitif yük olduğu için yüksek frekansta TPA3116D2 amfiyi aşırı akım kapanmasından korur.',
    },
    {
      code: 'P-05',
      name: 'TPA3116D2 2×50W Stereo Class-D Amfi Kartı',
      qty: '4 Adet (Toplam 8 BTL Kanal)',
      spec: 'Çift kanallı (Stereo L/R) TPA3116D2 dijital amfi modülü (12V–24V DC beslemeli, 4 pin vidalı çıkış klemensli).',
      alt: '4× PAM8610 (2×15W 12V) mini stereo amfi kartı veya 4× TDA7297 (2×15W) stereo amfi modülü.',
      why: 'Her kart 2 piezoyu (1 kenarı) bağımsız BTL çıkışla sürer; 4 kart 8 bağımsız kanala 15–22 Vpp salınım verir.',
    },
    {
      code: 'P-06',
      name: '24V 5A DC Güç Adaptörü + 1’den 4’e DC Ahtapot Dağıtıcı',
      qty: '1 Adaptör + 1 Dağıtıcı (5.5×2.5 mm)',
      spec: '24V DC, 5 Amper (120W) regüleli adaptör (İç Pim = +24V, Dış Kılıf = GND) + 1 Dişi → 4 Erkek DC dağıtıcı kablo.',
      alt: 'Eski bir 19V 4.74A (90W) laptop şarj adaptörü veya 12V 8A regüleli LED şerit güç kaynağı.',
      why: '4 adet stereo amfiyi kutup karıştırma riski olmadan tek prizden gürültüsüz ve dengeli biçimde besler.',
    },
    {
      code: 'P-07',
      name: '7.1 Harici USB Ses Kartı + 4× 3.5 mm TRS AUX + Kuvars Kumu',
      qty: '1 Ses Kartı + 4× TRS Kablo + 50g Kum',
      spec: 'Front(Yeşil), Rear(Siyah), Cen/Sub(Turuncu), Side(Gri) 3.5 mm jaklı 7.1 USB DAC + 4× 2 halkalı TRS stereo kablo + 0.1–0.3 mm silis kumu.',
      alt: '5.1 Harici USB Ses Kartı (6 kanal), masaüstü PC anakartının arka 7.1 jakları; kum yerine ince kuru sofra tuzu.',
      why: 'Bilgisayardan 8 kanalı 48 kHz faz-senkronlu olarak çıkarır; Arduino veya ek yazılım ihtiyacını ortadan kaldırır.',
    },
  ],
  en: [
    {
      code: 'P-01',
      name: 'Flat Square Metal Plate (Aluminum 6061-T6)',
      qty: '1 Piece',
      spec: '250 × 250 mm square, 1.0 mm thickness (0.8 – 1.2 mm range), 100% flat and uncut.',
      alt: 'C260 Brass Sheet (250×250×0.8 mm — warm golden tone) or 304 Stainless Steel (250×250×0.8 mm).',
      why: '1.0 mm provides ideal flexural rigidity for piezo bending waves; a 3 mm plate is 27× too stiff.',
    },
    {
      code: 'P-02',
      name: '35 mm Piezoelectric Ceramic Disc (PZT) + Rigid Epoxy',
      qty: '8 Pieces (+2 Spare)',
      spec: 'Ø35 mm brass-backed, Ø25 mm PZT ceramic element passive piezo disc + 5-min 2-part (A+B) rigid epoxy.',
      alt: 'Ø27 mm Piezo Discs or Dayton Audio DAEX19CT-4 (19 mm, 4 Ω, 5W) coin surface exciters.',
      why: 'Bonds parallel to the UNDERSIDE of the plate to generate vertical (±z) bending moments.',
    },
    {
      code: 'P-03',
      name: 'Soft Acoustic Isolation Pads (2.5 cm Height)',
      qty: '4 Pieces',
      spec: '30 × 30 mm footprint, 25 mm (2.5 cm) tall medium-soft EVA foam or silicone blocks.',
      alt: '25 mm dense sponge cubes, neoprene rubber blocks, or soft silicone bumpers.',
      why: 'Supports the plate 35 mm from corners, creating a 20 mm air gap beneath the underside piezos.',
    },
    {
      code: 'P-04',
      name: '100 Ω 2 Watt Series Resistors + 22 AWG Stranded Hookup Wire',
      qty: '8 Resistors + 6m Red/Black Wire',
      spec: '100 Ohm, 2 Watt (5% or 1%) metal-film resistors + 22–24 AWG flexible stranded copper wire + heat-shrink / terminal strip.',
      alt: 'Any 47 Ω – 150 Ω 2W / 3W power resistor (not needed if using 4 Ω voice-coil exciters).',
      why: 'Prevents capacitive piezo impedance drops at high frequencies from tripping Class-D amp protection.',
    },
    {
      code: 'P-05',
      name: 'TPA3116D2 2×50W Stereo Class-D Amplifier Board',
      qty: '4 Boards (8 BTL Channels)',
      spec: 'Dual-channel (Stereo L/R) TPA3116D2 digital amp module (12V–24V DC input, 4-pin screw speaker terminals).',
      alt: '4× PAM8610 (2×15W 12V) mini stereo boards or 4× TDA7297 (2×15W) stereo amplifier modules.',
      why: 'Each board drives 2 piezos (1 plate edge) with independent BTL outputs delivering 15–22 Vpp swing.',
    },
    {
      code: 'P-06',
      name: '24V 5A DC Power Adapter + 1-to-4 DC Barrel Splitter',
      qty: '1 Brick + 1 Splitter (5.5×2.5 mm)',
      spec: '24V DC, 5 Amp (120W) regulated brick (Center Pin = +24V, Sleeve = GND) + 1-female-to-4-male DC octopus splitter.',
      alt: 'Spare 19V 4.74A (90W) laptop charger or 12V 8A regulated DC power supply.',
      why: 'Powers all 4 stereo amplifier boards cleanly from a single wall outlet with zero polarity guesswork.',
    },
    {
      code: 'P-07',
      name: '7.1 External USB Sound Card + 4× 3.5 mm TRS AUX + Quartz Sand',
      qty: '1 DAC + 4× TRS Cables + 50g Sand',
      spec: 'Multi-jack 7.1 USB DAC (Green, Black, Orange, Grey jacks) + 4× 2-ring Stereo TRS cables + 0.1–0.3 mm dry quartz sand.',
      alt: '5.1 External USB Sound Card (6-ch), desktop motherboard rear 7.1 jacks; fine dry table salt instead of sand.',
      why: 'Outputs 8 phase-synchronized 48 kHz analog channels straight from your PC without an Arduino.',
    },
  ],
};

// ---------------------------------------------------------------------------
// 3D WebGL Controller Class
// ---------------------------------------------------------------------------
export class HowToBuild3DController {
  constructor(containerEl, lang = 'tr', onBackToStudio = null) {
    this.container = containerEl;
    this.lang = lang === 'en' ? 'en' : 'tr';
    this.onBackToStudio = onBackToStudio;

    this.targetProgress = 0; // 0 .. 9 (10 stages: 0..9)
    this.progress = 0;
    this.activeStepIdx = 0;
    this.cameraPreset = 'auto'; // 'auto' | 'side' | 'under' | 'closeup' | 'elec'
    this.autoPlay = false;
    this.bomOpen = false;
    this.wiringOpen = false;
    this.clock = 0;
    this.disposed = false;

    this.userYaw = 0;
    this.userPitch = 0;
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };

    this._buildDOM();
    this._initThree();
    this._buildSceneModels();
    this._bindEvents();
    this._syncUI(true);
    this._animate = this._animate.bind(this);
    this._raf = requestAnimationFrame(this._animate);
  }

  _copy() {
    return this.lang === 'en'
      ? {
          scrollHint: 'Scroll wheel anywhere to scrub the 10-step 3D assembly · Drag to orbit',
          camAuto: 'Smart Camera',
          camSide: 'Eye-Level Cut',
          camUnder: 'Underside Epoxy',
          camCloseup: 'Piezo (+/−) Solder',
          camElec: 'Amps & 7.1 Wiring',
          autoTourOff: '▶ Auto-Play',
          autoTourOn: '⏸ Pause',
          wiringBtn: 'Wiring Map (CH1–CH8)',
          bomBtn: 'Parts List (7)',
          backStudio: '← Studio',
          secWhat: '1. WHAT ARE WE LOOKING AT?',
          secHow: '2. EXACT WIRING & ASSEMBLY STEPS (MILLIMETER DETAIL)',
          secWhy: '3. WHY IS IT WIRED & BUILT THIS WAY? (PHYSICS & CIRCUIT LOGIC)',
          secWarn: '⚠ CRITICAL WARNING & COMMON MISTAKE TO AVOID',
          secBlueprint: 'TECHNICAL SCHEMATIC & PINOUT FOR THIS STEP',
          prevBtn: '← Previous Step',
          nextBtn: 'Next Step →',
          finishBtn: 'Test in Live Studio →',
          bomTitle: 'Complete Parts List & Alternatives (No External Links)',
          bomSub: 'Anyone can source these 7 standard parts locally or online by searching their exact technical names below:',
          bomSpecLbl: 'Exact Specification:',
          bomAltLbl: 'Compatible Alternatives:',
          bomWhyLbl: 'Physical Role:',
          wiringTitle: 'End-to-End CH1–CH8 Master Cable & Pinout Matrix',
          wiringSub: 'Follow any single channel left-to-right from the 7.1 USB Sound Card all the way to its exact piezo solder pad on the plate:',
          wiringCols: ['Channel', 'Plate Edge & Coords', '7.1 USB Jack', 'TRS / RCA Pin', 'TPA3116D2 BTL Output', '100 Ω 2W Resistor', 'Piezo Polarity'],
          wiringFoot: 'POWER & SAFETY: 24V 5A Brick (Center +24V / Outer GND) → 1-to-4 5.5×2.5mm DC Splitter → All 4 Amps. NEVER tie the 8 Black (−) speaker returns together!',
          modalClose: '✕ Close',
          toolsLine: 'Required Hand Tools: 320°C soldering iron + rosin-core solder, 5-min 2-part rigid epoxy, 400-grit sandpaper, millimeter ruler, marker, heat-shrink tubing, wire stripper, small Phillips screwdriver, multimeter.',
        }
      : {
          scrollHint: '10 adımlı 3B kurulumu ilerletmek için fare tekerleğini çevir · Sürükleyerek döndür',
          camAuto: 'Akıllı Kamera',
          camSide: 'Göz Hizası Kesit',
          camUnder: 'Alttan Epoksi',
          camCloseup: 'Piezo (+/−) Lehim',
          camElec: 'Amfi & 7.1 Kablo',
          autoTourOff: '▶ Otomatik',
          autoTourOn: '⏸ Duraklat',
          wiringBtn: 'Kablo & Pin Haritası (CH1–CH8)',
          bomBtn: 'Malzeme Listesi (7)',
          backStudio: '← Stüdyo',
          secWhat: '1. BU ADIMDA NEYİ İNCELİYORUZ?',
          secHow: '2. KABLO & MONTAJ ADIMLARI (EN İNCE AYRINTISINA KADAR)',
          secWhy: '3. NEDEN BÖYLE BAĞLIYORUZ? (ELEKTRİK & FİZİK MANTIĞI)',
          secWarn: '⚠ KRİTİK UYARI VE SIK YAPILAN HATA',
          secBlueprint: 'BU ADIMIN TEKNİK ŞEMASI VE PİN / ÖLÇÜ HARİTASI',
          prevBtn: '← Önceki Adım',
          nextBtn: 'Sonraki Adım →',
          finishBtn: 'Canlı Stüdyoda Dene →',
          bomTitle: 'Tam Malzeme Listesi ve Alternatifler (Link Yok · Sıfırdan Kurulum)',
          bomSub: 'Aşağıdaki 7 parçayı herhangi bir elektronikçiden veya hırdavatçıdan tam teknik isimleriyle temin edebilirsin:',
          bomSpecLbl: 'Tam Teknik Özellik:',
          bomAltLbl: 'Bulamazsan Alternatifler:',
          bomWhyLbl: 'Sistemdeki Görevi:',
          wiringTitle: 'Uçtan Uca CH1–CH8 Tam Kablo & Pin Bağlantı Matrisi',
          wiringSub: 'Kurulum yaparken elindeki herhangi bir kabloyu soldan sağa takip ederek hangi jaktan hangi piezoya gittiğini %100 kesinlikle gör:',
          wiringCols: ['Kanal', 'Plaka Kenarı & Ölçü', '7.1 Ses Kartı Jakı', 'TRS / RCA Pini', 'TPA3116D2 BTL Çıkış', '100 Ω 2W Seri Direnç', 'Piezo Kutupları'],
          wiringFoot: 'GÜÇ & GÜVENLİK: 24V 5A Adaptör (İç Pim +24V / Dış Kılıf GND) → 1→4 5.5×2.5mm DC Ahtapot Kablo → 4 Amfi. 8 Siyah (−) piezo dönüşünü ASLA ortak toprakta birleştirme!',
          modalClose: '✕ Kapat',
          toolsLine: 'Gerekli El Aletleri: 320°C kalem havya + reçineli lehim teli, 5 dk çift bileşenli sert epoksi, 400 kum zımpara, milimetrik cetvel, asetat kalemi, makaron/elektrik bandı, kablo soyucu, yıldız tornavida, multimetre.',
        };
  }

  _buildDOM() {
    this.container.innerHTML = `
      <div class="build3d-workbench" id="build3dViewport">
        <!-- LEFT / CENTER COLUMN: Dedicated Unobstructed 3D WebGL Stage -->
        <div class="build3d-stage-col">
          <div class="build3d-stage-header">
            <div class="build3d-cam-group" id="build3dCamGroup">
              <button type="button" class="b3d-cam-btn active" data-cam="auto"></button>
              <button type="button" class="b3d-cam-btn" data-cam="side"></button>
              <button type="button" class="b3d-cam-btn" data-cam="under"></button>
              <button type="button" class="b3d-cam-btn" data-cam="closeup"></button>
              <button type="button" class="b3d-cam-btn" data-cam="elec"></button>
            </div>
            <div class="build3d-top-actions">
              <button type="button" class="b3d-action-btn" id="btnBuild3dAuto"></button>
              <button type="button" class="b3d-action-btn b3d-wire-trigger" id="btnBuild3dWiring"></button>
              <button type="button" class="b3d-action-btn b3d-bom-trigger" id="btnBuild3dBom"></button>
              <button type="button" class="b3d-action-btn" id="btnBuild3dBack"></button>
            </div>
          </div>

          <div class="build3d-stage-box">
            <div class="build3d-canvas-host" id="build3dCanvasHost"></div>
            <div class="build3d-pins" id="build3dPins"></div>

            <div class="build3d-hud-pill" id="build3dHudPill">
              <span class="mouse-wheel-icon"><span class="wheel-dot"></span></span>
              <span id="build3dScrollHintText"></span>
            </div>
          </div>

          <div class="build3d-timeline-bar">
            <div class="b3d-timeline-track">
              <div class="b3d-timeline-fill" id="build3dRailFill"></div>
            </div>
            <div class="b3d-timeline-stops" id="build3dRailStops"></div>
          </div>
        </div>

        <!-- RIGHT COLUMN: Docked Step-by-Step Engineering Dossier -->
        <aside class="build3d-dossier-col" id="build3dCard">
          <div class="b3d-card-header">
            <span class="b3d-step-pill" id="b3dStepPill">01 / 10</span>
            <span class="b3d-tag-pill" id="b3dTagPill"></span>
          </div>

          <h2 class="b3d-card-title" id="b3dTitle"></h2>
          <p class="b3d-card-sub" id="b3dSub"></p>

          <div class="b3d-sections" id="b3dDossierScroll">
            <div class="b3d-blueprint-card">
              <div class="b3d-blueprint-head" id="b3dLblBlueprint"></div>
              <div class="b3d-blueprint-host" id="b3dBlueprintHost"></div>
            </div>

            <div class="b3d-sec">
              <span class="b3d-sec-lbl" id="b3dLblWhat"></span>
              <p id="b3dTextWhat"></p>
            </div>

            <div class="b3d-sec b3d-sec-how">
              <span class="b3d-sec-lbl" id="b3dLblHow"></span>
              <div class="b3d-numbered-list" id="b3dTextHow"></div>
            </div>

            <div class="b3d-sec b3d-sec-why">
              <span class="b3d-sec-lbl" id="b3dLblWhy"></span>
              <p id="b3dTextWhy"></p>
            </div>

            <div class="b3d-sec b3d-sec-warn" id="b3dWarnBox">
              <span class="b3d-sec-lbl" id="b3dLblWarn"></span>
              <p id="b3dTextWarn"></p>
            </div>

            <div class="b3d-check-box" id="b3dCheckBox"></div>

            <div class="b3d-parts-row">
              <div class="b3d-parts-chips" id="b3dPartsChips"></div>
            </div>
          </div>

          <div class="b3d-card-nav">
            <button type="button" class="b3d-nav-btn" id="btnB3dPrev"></button>
            <button type="button" class="b3d-nav-btn b3d-nav-primary" id="btnB3dNext"></button>
          </div>
        </aside>

        <!-- Full Slide-Over BOM & Alternatives Modal -->
        <div class="build3d-bom-drawer hidden" id="build3dBomDrawer">
          <div class="b3d-bom-head">
            <div>
              <h3 id="b3dBomTitle"></h3>
              <p id="b3dBomSub"></p>
            </div>
            <button type="button" class="b3d-action-btn" id="btnB3dBomClose"></button>
          </div>
          <div class="b3d-bom-grid" id="b3dBomGrid"></div>
          <div class="b3d-bom-tools" id="b3dBomTools"></div>
        </div>

        <!-- Full Slide-Over CH1-CH8 Master Wiring & Pinout Matrix Modal -->
        <div class="build3d-bom-drawer hidden" id="build3dWiringDrawer">
          <div class="b3d-bom-head">
            <div>
              <h3 id="b3dWiringTitle"></h3>
              <p id="b3dWiringSub"></p>
            </div>
            <button type="button" class="b3d-action-btn" id="btnB3dWiringClose"></button>
          </div>
          <div class="b3d-wiring-table-wrap" id="b3dWiringTableHost"></div>
          <div class="b3d-wiring-foot" id="b3dWiringFoot"></div>
        </div>
      </div>
    `;

    this.elViewport = this.container.querySelector('#build3dViewport');
    this.canvasHost = this.container.querySelector('#build3dCanvasHost');
    this.pinsHost = this.container.querySelector('#build3dPins');
    this.elRailStops = this.container.querySelector('#build3dRailStops');
    this.elRailFill = this.container.querySelector('#build3dRailFill');
    this.elScrollHintText = this.container.querySelector('#build3dScrollHintText');

    this.elCamGroup = this.container.querySelector('#build3dCamGroup');
    this.btnAuto = this.container.querySelector('#btnBuild3dAuto');
    this.btnWiring = this.container.querySelector('#btnBuild3dWiring');
    this.btnBom = this.container.querySelector('#btnBuild3dBom');
    this.btnBack = this.container.querySelector('#btnBuild3dBack');

    this.elStepPill = this.container.querySelector('#b3dStepPill');
    this.elTagPill = this.container.querySelector('#b3dTagPill');
    this.elTitle = this.container.querySelector('#b3dTitle');
    this.elSub = this.container.querySelector('#b3dSub');
    this.elDossierScroll = this.container.querySelector('#b3dDossierScroll');
    this.elLblBlueprint = this.container.querySelector('#b3dLblBlueprint');
    this.elBlueprintHost = this.container.querySelector('#b3dBlueprintHost');
    this.elLblWhat = this.container.querySelector('#b3dLblWhat');
    this.elTextWhat = this.container.querySelector('#b3dTextWhat');
    this.elLblHow = this.container.querySelector('#b3dLblHow');
    this.elTextHow = this.container.querySelector('#b3dTextHow');
    this.elLblWhy = this.container.querySelector('#b3dLblWhy');
    this.elTextWhy = this.container.querySelector('#b3dTextWhy');
    this.elWarnBox = this.container.querySelector('#b3dWarnBox');
    this.elLblWarn = this.container.querySelector('#b3dLblWarn');
    this.elTextWarn = this.container.querySelector('#b3dTextWarn');
    this.elCheckBox = this.container.querySelector('#b3dCheckBox');
    this.elPartsChips = this.container.querySelector('#b3dPartsChips');
    this.btnPrev = this.container.querySelector('#btnB3dPrev');
    this.btnNext = this.container.querySelector('#btnB3dNext');

    this.elBomDrawer = this.container.querySelector('#build3dBomDrawer');
    this.elBomTitle = this.container.querySelector('#b3dBomTitle');
    this.elBomSub = this.container.querySelector('#b3dBomSub');
    this.elBomGrid = this.container.querySelector('#b3dBomGrid');
    this.elBomTools = this.container.querySelector('#b3dBomTools');
    this.btnBomClose = this.container.querySelector('#btnB3dBomClose');

    this.elWiringDrawer = this.container.querySelector('#build3dWiringDrawer');
    this.elWiringTitle = this.container.querySelector('#b3dWiringTitle');
    this.elWiringSub = this.container.querySelector('#b3dWiringSub');
    this.elWiringTableHost = this.container.querySelector('#b3dWiringTableHost');
    this.elWiringFoot = this.container.querySelector('#b3dWiringFoot');
    this.btnWiringClose = this.container.querySelector('#btnB3dWiringClose');
  }

  _initThree() {
    const w = Math.max(320, this.canvasHost.clientWidth || 860);
    const h = Math.max(300, this.canvasHost.clientHeight || 640);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07090f);

    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    this.camera.position.set(0, 4.15, 5.55);
    this.cameraLookAt = new THREE.Vector3(0, 0.15, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.canvasHost.appendChild(this.renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x090b10, 0.98);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.35);
    keyLight.position.set(4.5, 7.8, 5.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 22;
    const d = 5.4;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    rimLight.position.set(-5.0, 4.2, -4.5);
    this.scene.add(rimLight);

    const underLight = new THREE.PointLight(0xe8c476, 1.4, 9);
    underLight.position.set(0, 0.15, 1.9);
    this.scene.add(underLight);
  }

  // -------------------------------------------------------------------------
  // Procedural Silkscreen Textures (Crisp 3D Printed Engineering Labels)
  // -------------------------------------------------------------------------
  _makeBrushedMetalTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c4ccd6';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 950; i++) {
      const y = Math.random() * 256;
      const alpha = 0.03 + Math.random() * 0.06;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(30,41,59,${alpha})`;
      ctx.fillRect(0, y, 256, 1);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  _makePlateUndersideRulerTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 512, 512);

    // Millimeter grid lines every 25mm (51.2 px)
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const p = (i / 10) * 512;
      ctx.beginPath();
      ctx.moveTo(p, 8);
      ctx.lineTo(p, 504);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(8, p);
      ctx.lineTo(504, p);
      ctx.stroke();
    }

    // Outer border & ruler ticks
    ctx.strokeStyle = 'rgba(232,196,118,0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, 500, 500);

    // Edge compass labels (Note: Plane is rotated so when plateRig.rotation.x = PI, top in world = North/South)
    ctx.fillStyle = '#e8c476';
    ctx.font = 'bold 17px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('250 mm × 250 mm × 1.0 mm · ALT YÜZ / UNDERSIDE', 256, 252);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('P1..P8: 85mm & 165mm (18mm INSET) · T1..T4: 35mm', 256, 276);

    // 4 Foam pad squares (35mm / 250mm = 0.14 => 72 px from corner)
    const padPx = [
      { id: 'T1', x: 72, y: 72 },
      { id: 'T2', x: 440, y: 72 },
      { id: 'T3', x: 440, y: 440 },
      { id: 'T4', x: 72, y: 440 },
    ];
    padPx.forEach((t) => {
      ctx.strokeStyle = '#34d399';
      ctx.fillStyle = 'rgba(52,211,153,0.16)';
      ctx.lineWidth = 2.5;
      ctx.fillRect(t.x - 28, t.y - 28, 56, 56);
      ctx.strokeRect(t.x - 28, t.y - 28, 56, 56);
      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(t.id, t.x, t.y + 5);
    });

    // 8 Piezo circles mapped to piezoCoords: u = (x/2.5 + 0.5)*512, v = (z/2.5 + 0.5)*512
    const pts = [
      { id: 'P1', x: -0.42, z: -1.04 },
      { id: 'P2', x: 0.42, z: -1.04 },
      { id: 'P3', x: 1.04, z: -0.42 },
      { id: 'P4', x: 1.04, z: 0.42 },
      { id: 'P5', x: 0.42, z: 1.04 },
      { id: 'P6', x: -0.42, z: 1.04 },
      { id: 'P7', x: -1.04, z: 0.42 },
      { id: 'P8', x: -1.04, z: -0.42 },
    ];
    pts.forEach((pt) => {
      const cx = (pt.x / 2.5 + 0.5) * 512;
      const cy = (pt.z / 2.5 + 0.5) * 512;
      ctx.beginPath();
      ctx.arc(cx, cy, 36, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(232,196,118,0.15)';
      ctx.fill();
      ctx.strokeStyle = '#e8c476';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 17px monospace';
      ctx.fillText(pt.id, cx, cy + 6);
    });

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  _makeAmpSilkscreenTexture(title, chText, jackColorHex) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#065f46';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 240);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(title, 128, 36);

    ctx.fillStyle = '#e8c476';
    ctx.font = 'bold 16px monospace';
    ctx.fillText(chText, 128, 60);

    // Output terminal labels on right edge (+X local = faces plate)
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px monospace';
    ctx.textAlign = 'right';
    ctx.fillText('L+ L-', 242, 108);
    ctx.fillText('R+ R-', 242, 166);

    // DC 24V label at back (-Z local) & AUX IN at front (+Z local)
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('DC 24V (+ / -)', 128, 22);
    ctx.fillStyle = jackColorHex;
    ctx.font = 'bold 15px monospace';
    ctx.fillText('AUX IN (3.5mm TRS)', 128, 240);

    return new THREE.CanvasTexture(c);
  }

  _makeDacSilkscreenTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#181e2c';
    ctx.fillRect(0, 0, 512, 256);
    ctx.strokeStyle = 'rgba(56,189,248,0.45)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('7.1 USB AUDIO DAC · 48kHz', 256, 212);

    const labels = [
      { txt: '1:FRONT', sub: 'AMP-1', x: 82, col: '#22c55e' },
      { txt: '2:REAR', sub: 'AMP-2', x: 198, col: '#cbd5e1' },
      { txt: '3:C/SUB', sub: 'AMP-3', x: 314, col: '#f59e0b' },
      { txt: '4:SIDE', sub: 'AMP-4', x: 430, col: '#38bdf8' },
    ];
    labels.forEach((l) => {
      ctx.fillStyle = l.col;
      ctx.font = 'bold 18px monospace';
      ctx.fillText(l.txt, l.x, 42);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '15px monospace';
      ctx.fillText(l.sub, l.x, 66);
    });
    return new THREE.CanvasTexture(c);
  }

  _makePsuSilkscreenTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#14161c';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 244, 116);
    ctx.fillStyle = '#e8c476';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('24V DC · 5A', 128, 56);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('CENTER (+) · 120W', 128, 92);
    return new THREE.CanvasTexture(c);
  }

  _makeScreenTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#090b10';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = '#e8c476';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 492, 300);
    ctx.fillStyle = '#e8c476';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('PULSE+ 8-CH SYNCHRONIZED DAC', 26, 44);
    ctx.strokeStyle = 'rgba(232,196,118,0.45)';
    ctx.strokeRect(36, 70, 200, 200);
    ctx.fillStyle = '#f5d996';
    ctx.font = 'bold 138px sans-serif';
    ctx.fillText('3', 98, 220);
    const freqs = ['F1 268Hz', 'F2 512Hz', 'F3 845Hz', 'F4 1240Hz', 'F5 1690Hz', 'F6 2210Hz', 'F7 2840Hz', 'F8 3520Hz'];
    freqs.forEach((lbl, i) => {
      const y = 80 + i * 24;
      ctx.fillStyle = '#34d399';
      ctx.fillRect(265, y, 110 + (i % 3) * 32, 12);
      ctx.fillStyle = '#d4d4d8';
      ctx.font = '12px monospace';
      ctx.fillText(lbl, 415, y + 11);
    });
    return new THREE.CanvasTexture(c);
  }

  _buildSceneModels() {
    // 1. Lab Workbench Desk Surface + Subtle Metric Grid
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(12.0, 0.16, 9.0),
      new THREE.MeshStandardMaterial({ color: 0x0b0e15, roughness: 0.85, metalness: 0.12 })
    );
    desk.position.set(0, -0.08, 0);
    desk.receiveShadow = true;
    this.scene.add(desk);

    const grid = new THREE.GridHelper(10.5, 42, 0x2a3446, 0x151b26);
    grid.position.y = 0.002;
    this.scene.add(grid);

    // 2. 4× Soft 25mm Green EVA / Silicone Isolation Pads (35mm inset => +/-0.90)
    this.padsGroup = new THREE.Group();
    this.scene.add(this.padsGroup);
    this.padCoords = [
      [-0.9, -0.9],
      [0.9, -0.9],
      [0.9, 0.9],
      [-0.9, 0.9],
    ];
    this.padMeshes = [];
    const padGeo = new THREE.BoxGeometry(0.32, 0.25, 0.32);
    const padMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.72,
      metalness: 0.05,
      emissive: 0x064e3b,
      emissiveIntensity: 0.25,
    });
    this.padCoords.forEach(([px, pz]) => {
      const m = new THREE.Mesh(padGeo, padMat.clone());
      m.position.set(px, 0.125, pz);
      m.castShadow = true;
      m.receiveShadow = true;
      this.padsGroup.add(m);
      this.padMeshes.push(m);
    });

    // 3. Rig for Plate + Underside Millimeter Silkscreen + 8 Piezos + Epoxy + Sand
    this.plateRig = new THREE.Group();
    this.plateRig.position.set(0, 0.265, 0);
    this.scene.add(this.plateRig);

    const metalTex = this._makeBrushedMetalTexture();
    const plateGeo = new THREE.BoxGeometry(2.5, 0.03, 2.5, 36, 1, 36);
    this._plateBasePos = Float32Array.from(plateGeo.attributes.position.array);
    this.plateMat = new THREE.MeshStandardMaterial({
      color: 0xd8e0ea,
      map: metalTex,
      roughness: 0.3,
      metalness: 0.86,
    });
    this.plateMesh = new THREE.Mesh(plateGeo, this.plateMat);
    this.plateMesh.castShadow = true;
    this.plateMesh.receiveShadow = true;
    this.plateRig.add(this.plateMesh);

    // Millimeter Ruler Silkscreen Plane on Plate Underside (visible when plate flips!)
    this.markingGroup = new THREE.Group();
    const rulerPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.48, 2.48),
      new THREE.MeshBasicMaterial({
        map: this._makePlateUndersideRulerTexture(),
        transparent: true,
        side: THREE.DoubleSide,
      })
    );
    rulerPlane.rotation.x = Math.PI / 2;
    rulerPlane.position.y = -0.017;
    this.markingGroup.add(rulerPlane);
    this.plateRig.add(this.markingGroup);

    // 4. 8× 35mm Underside Parallel Piezo Discs + Epoxy Layer
    this.piezoCoords = [
      { id: 'P1', edge: 'N', x: -0.42, z: -1.04, ampIdx: 0, ch: 0 },
      { id: 'P2', edge: 'N', x: 0.42, z: -1.04, ampIdx: 0, ch: 1 },
      { id: 'P3', edge: 'E', x: 1.04, z: -0.42, ampIdx: 1, ch: 0 },
      { id: 'P4', edge: 'E', x: 1.04, z: 0.42, ampIdx: 1, ch: 1 },
      { id: 'P5', edge: 'S', x: 0.42, z: 1.04, ampIdx: 2, ch: 0 },
      { id: 'P6', edge: 'S', x: -0.42, z: 1.04, ampIdx: 2, ch: 1 },
      { id: 'P7', edge: 'W', x: -1.04, z: 0.42, ampIdx: 3, ch: 0 },
      { id: 'P8', edge: 'W', x: -1.04, z: -0.42, ampIdx: 3, ch: 1 },
    ];

    this.piezoUnits = [];
    this.epoxyDrops = [];
    this.waveRings = [];

    const brassGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.012, 32);
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.24, metalness: 0.88 });
    const ceramicGeo = new THREE.CylinderGeometry(0.125, 0.125, 0.008, 32);
    const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.08 });
    const epoxyGeo = new THREE.CylinderGeometry(0.165, 0.165, 0.006, 28);
    const epoxyMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.85,
      roughness: 0.15,
    });

    this.piezoCoords.forEach((pc) => {
      const ep = new THREE.Mesh(epoxyGeo, epoxyMat.clone());
      ep.position.set(pc.x, -0.018, pc.z);
      this.plateRig.add(ep);
      this.epoxyDrops.push(ep);

      const pGroup = new THREE.Group();
      pGroup.position.set(pc.x, -0.025, pc.z);
      pGroup.add(new THREE.Mesh(brassGeo, brassMat));

      const ceramic = new THREE.Mesh(ceramicGeo, ceramicMat);
      ceramic.position.y = -0.007;
      pGroup.add(ceramic);

      const padPos = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 })
      );
      padPos.position.set(0.05, -0.012, 0);
      pGroup.add(padPos);

      const padNeg = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 })
      );
      padNeg.position.set(-0.145, -0.006, 0);
      pGroup.add(padNeg);

      this.plateRig.add(pGroup);
      this.piezoUnits.push(pGroup);

      const ringGeo = new THREE.RingGeometry(0.17, 0.21, 32);
      ringGeo.rotateX(-Math.PI / 2);
      const ring = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({ color: 0xe8c476, transparent: true, opacity: 0, side: THREE.DoubleSide })
      );
      ring.position.set(pc.x, -0.032, pc.z);
      this.plateRig.add(ring);
      this.waveRings.push(ring);
    });

    // 5. Animated 3D Epoxy Syringe (Step 5 Underside Bonding)
    this.syringeGroup = new THREE.Group();
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.42, 20),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.85, roughness: 0.2 })
    );
    barrel.position.y = 0.26;
    this.syringeGroup.add(barrel);
    const plunger = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.32, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 })
    );
    plunger.position.y = 0.52;
    this.syringeGroup.add(plunger);
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.025, 0.12, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 })
    );
    tip.rotation.x = Math.PI;
    tip.position.y = 0.03;
    this.syringeGroup.add(tip);
    this.syringeGroup.visible = false;
    this.scene.add(this.syringeGroup);

    // 6. Giant 3D Magnified Piezo Disc + Twisted Pair + Soldering Iron Cutaway (Step 4)
    this._buildGiantPiezoShowcase();

    // 7. 3D Air-Gap Highlight Beam under Plate (Step 6 Eye-Level Cross-Section)
    this.airGapBeam = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.19, 0.35),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18 })
    );
    this.airGapBeam.position.set(0, 0.11, 0.95);
    this.airGapBeam.visible = false;
    this.scene.add(this.airGapBeam);

    // 8. 8× 100 Ω 2W Series Protection Resistors mounted cleanly on perimeter terminal blocks
    this.resistorsGroup = new THREE.Group();
    this.scene.add(this.resistorsGroup);
    this.resistorUnits = [];
    this.resLayout = [
      { id: 'R1', x: -0.45, z: -1.48, rotY: 0, leadIn: [-0.45, -1.36], leadOut: [-0.63, -1.48], gndPass: [-0.45, -1.56] },
      { id: 'R2', x: 0.45, z: -1.48, rotY: 0, leadIn: [0.45, -1.36], leadOut: [0.27, -1.48], gndPass: [0.45, -1.56] },
      { id: 'R3', x: 1.48, z: -0.45, rotY: Math.PI / 2, leadIn: [1.36, -0.45], leadOut: [1.62, -0.45], gndPass: [1.56, -0.35] },
      { id: 'R4', x: 1.48, z: 0.45, rotY: Math.PI / 2, leadIn: [1.36, 0.45], leadOut: [1.62, 0.45], gndPass: [1.56, 0.35] },
      { id: 'R5', x: 0.45, z: 1.48, rotY: 0, leadIn: [0.45, 1.36], leadOut: [0.63, 1.48], gndPass: [0.45, 1.56] },
      { id: 'R6', x: -0.45, z: 1.48, rotY: 0, leadIn: [-0.45, 1.36], leadOut: [-0.27, 1.48], gndPass: [-0.45, 1.56] },
      { id: 'R7', x: -1.48, z: 0.45, rotY: Math.PI / 2, leadIn: [-1.36, 0.45], leadOut: [-1.62, 0.45], gndPass: [-1.56, 0.35] },
      { id: 'R8', x: -1.48, z: -0.45, rotY: Math.PI / 2, leadIn: [-1.36, -0.45], leadOut: [-1.62, -0.45], gndPass: [-1.56, -0.35] },
    ];
    this.resLayout.forEach((rl) => {
      const rUnit = this._createResistorMesh();
      rUnit.position.set(rl.x, 0.08, rl.z);
      rUnit.rotation.y = rl.rotY;
      this.resistorsGroup.add(rUnit);
      this.resistorUnits.push(rUnit);
    });

    // 9. Properly Oriented Symmetrical 4× TPA3116D2 Stereo Amplifier Boards
    // Left amps (Amp-1, Amp-4) face INWARD (+X -> plate); Right amps (Amp-2, Amp-3) face INWARD (-X -> plate)
    this.ampsGroup = new THREE.Group();
    this.scene.add(this.ampsGroup);
    this.ampUnits = [];
    this.ampCoords = [
      { x: -2.42, z: -0.68, side: 'L', title: 'AMP-1 · N', chText: 'L:P1  R:P2', jackHex: '#22c55e' },
      { x: 2.42, z: -0.68, side: 'R', title: 'AMP-2 · E', chText: 'L:P3  R:P4', jackHex: '#cbd5e1' },
      { x: 2.42, z: 0.68, side: 'R', title: 'AMP-3 · S', chText: 'L:P5  R:P6', jackHex: '#f59e0b' },
      { x: -2.42, z: 0.68, side: 'L', title: 'AMP-4 · W', chText: 'L:P7  R:P8', jackHex: '#38bdf8' },
    ];
    this.ampCoords.forEach((ac) => {
      const amp = this._createAmplifierMesh(ac);
      amp.position.set(ac.x, 0, ac.z);
      this.ampsGroup.add(amp);
      this.ampUnits.push(amp);
    });

    // 10. 24V 5A DC Power Adapter Brick + 1-to-4 DC Splitter Hub (Rear Perimeter)
    this.psuUnit = this._createPowerBrickMesh();
    this.psuUnit.position.set(-1.68, 0, -2.25);
    this.ampsGroup.add(this.psuUnit);

    this.dcSplitterHub = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.14, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4, metalness: 0.3 })
    );
    this.dcSplitterHub.position.set(0, 0.07, -2.25);
    this.dcSplitterHub.castShadow = true;
    this.ampsGroup.add(this.dcSplitterHub);

    // 11. 7.1 External USB Sound Card (Front-Center: x = 0, z = +2.22)
    this.dacGroup = new THREE.Group();
    this.scene.add(this.dacGroup);
    this.dacUnit = this._createUsbDacMesh();
    this.dacUnit.position.set(0, 0, 2.22);
    this.dacGroup.add(this.dacUnit);

    // 12. 3D Laptop Running PULSE+ (Back-Right: x = +1.68, z = -2.3)
    this.laptopUnit = this._createLaptopMesh();
    this.laptopUnit.position.set(1.68, 0, -2.3);
    this.laptopUnit.rotation.y = -0.24;
    this.dacGroup.add(this.laptopUnit);

    // 13. Zero-Clipping Perimeter Cable Splines + Animated Electrical Flow Pulses
    this._buildWiringSplines();

    // 14. 12,000 3D Ballistic Quartz Sand Grains on Top of the Plate
    this._buildSandParticles();

    // 15. Step-Aware Projected 3D Callout Pins
    this._initCalloutPins();
  }

  _buildGiantPiezoShowcase() {
    this.giantPiezoGroup = new THREE.Group();
    this.giantPiezoGroup.position.set(0, 0.92, 0.15);
    this.giantPiezoGroup.rotation.x = 0.52;

    // Brass disc (Ø35 mm scaled up)
    const gBrass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.05, 56),
      new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.22, metalness: 0.9 })
    );
    this.giantPiezoGroup.add(gBrass);

    // White PZT ceramic disc (Ø25 mm scaled up)
    const gCeramic = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.66, 0.036, 56),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.06 })
    );
    gCeramic.position.y = 0.04;
    this.giantPiezoGroup.add(gCeramic);

    // Shiny silver solder fillets + Red (+) and Black/Cyan (−) pads
    const solderMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.15 });
    const f1 = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 20), solderMat);
    f1.scale.set(1.1, 0.65, 1.1);
    f1.position.set(0.45, 0.06, 0.06);
    this.giantPiezoGroup.add(f1);

    const f2 = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 20), solderMat);
    f2.scale.set(1.1, 0.65, 1.1);
    f2.position.set(-0.78, 0.035, 0.06);
    this.giantPiezoGroup.add(f2);

    // Helical Twisted-Pair 22 AWG Red (+) and Cyan/Black (−) Wires!
    const redPts = [new THREE.Vector3(0.45, 0.07, 0.06), new THREE.Vector3(0.55, 0.14, 0.45)];
    const blkPts = [new THREE.Vector3(-0.78, 0.04, 0.06), new THREE.Vector3(-0.52, 0.12, 0.45)];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const z = 0.65 + t * 1.15;
      const ang = t * Math.PI * 5;
      const r = 0.045;
      redPts.push(new THREE.Vector3(Math.cos(ang) * r, 0.1 + Math.sin(ang) * r, z));
      blkPts.push(new THREE.Vector3(Math.cos(ang + Math.PI) * r, 0.1 + Math.sin(ang + Math.PI) * r, z));
    }
    this.giantPiezoGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(redPts), 64, 0.03, 10, false),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
      )
    );
    this.giantPiezoGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(blkPts), 64, 0.03, 10, false),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 })
      )
    );

    // 3D Soldering Iron demonstrating gentle <2s touch on the ceramic edge!
    this.solderIron = new THREE.Group();
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.07, 0.72, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    handle.position.y = 0.76;
    this.solderIron.add(handle);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.032, 0.4, 16),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.9, roughness: 0.25 })
    );
    shaft.position.y = 0.22;
    this.solderIron.add(shaft);
    const ironTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.025, 0.16, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.7, metalness: 0.85 })
    );
    ironTip.rotation.x = Math.PI;
    ironTip.position.y = -0.04;
    this.solderIron.add(ironTip);
    this.solderIron.position.set(0.55, 0.22, 0.06);
    this.solderIron.rotation.z = -0.45;
    this.giantPiezoGroup.add(this.solderIron);

    this.giantPiezoGroup.visible = false;
    this.scene.add(this.giantPiezoGroup);
  }

  _createResistorMesh() {
    const g = new THREE.Group();
    // 2-pole screw barrier block base
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.04, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 })
    );
    base.position.y = -0.04;
    g.add(base);

    // Blue 2W Metal Film Resistor Body
    const bodyGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.22, 16);
    bodyGeo.rotateZ(Math.PI / 2);
    g.add(new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.35, metalness: 0.1 })));

    const leadGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.36, 10);
    leadGeo.rotateZ(Math.PI / 2);
    g.add(new THREE.Mesh(leadGeo, new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.2 })));

    // 100 Ohm Color Bands: Brown, Black, Brown, Gold
    const bandColors = [0x78350f, 0x09090b, 0x78350f, 0xeab308];
    [-0.06, -0.02, 0.02, 0.07].forEach((bx, idx) => {
      const bGeo = new THREE.CylinderGeometry(0.043, 0.043, 0.018, 16);
      bGeo.rotateZ(Math.PI / 2);
      const b = new THREE.Mesh(bGeo, new THREE.MeshStandardMaterial({ color: bandColors[idx], roughness: 0.3 }));
      b.position.x = bx;
      g.add(b);
    });

    // Brass screw terminals at both ends of the block
    const screwGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.02, 12);
    const screwMat = new THREE.MeshStandardMaterial({ color: 0xe8c476, metalness: 0.9, roughness: 0.25 });
    [
      [-0.14, 0.05],
      [0.14, 0.05],
      [-0.14, -0.06],
      [0.14, -0.06],
    ].forEach(([sx, sz]) => {
      const s = new THREE.Mesh(screwGeo, screwMat);
      s.position.set(sx, -0.015, sz);
      g.add(s);
    });
    return g;
  }

  _createAmplifierMesh(ac) {
    const g = new THREE.Group();
    const inwardSign = ac.side === 'L' ? 1 : -1; // Left amps have speaker terminals at +X; Right amps at -X

    // Green PCB with custom silkscreen top texture
    const pcbTex = this._makeAmpSilkscreenTexture(ac.title, ac.chText, ac.jackHex);
    const pcbSideMat = new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.5 });
    const pcbTopMat = new THREE.MeshStandardMaterial({ map: pcbTex, roughness: 0.42, metalness: 0.15 });
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.036, 0.84),
      [pcbSideMat, pcbSideMat, pcbTopMat, pcbSideMat, pcbSideMat, pcbSideMat]
    );
    pcb.position.y = 0.04;
    pcb.castShadow = true;
    g.add(pcb);

    // Finned Black Aluminum Heatsink (center)
    const hs = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.15, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.35, metalness: 0.85 })
    );
    hs.position.set(0, 0.125, 0);
    hs.castShadow = true;
    g.add(hs);

    // 2 Copper Toroid Inductors next to speaker terminals
    const torGeo = new THREE.TorusGeometry(0.062, 0.024, 12, 24);
    torGeo.rotateX(Math.PI / 2);
    const torMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.3, metalness: 0.88 });
    [-0.18, 0.18].forEach((tz) => {
      const tor = new THREE.Mesh(torGeo, torMat);
      tor.position.set(inwardSign * 0.22, 0.09, tz);
      g.add(tor);
    });

    // 2 Blue Electrolytic Filter Capacitors
    const capGeo = new THREE.CylinderGeometry(0.052, 0.052, 0.16, 16);
    const capMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.3, metalness: 0.4 });
    [-0.18, 0.18].forEach((cz) => {
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(-inwardSign * 0.23, 0.13, cz);
      g.add(cap);
    });

    // Blue 4-Pin Speaker Output Screw Terminal Block (faces INWARD toward plate!)
    const term = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.11, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.38 })
    );
    term.position.set(inwardSign * 0.37, 0.1, 0);
    g.add(term);

    // 4 Brass Screw Heads on top of Speaker Terminal Block (L+, L-, R+, R-)
    const scGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.015, 12);
    const scMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, metalness: 0.9, roughness: 0.2 });
    [-0.18, -0.06, 0.06, 0.18].forEach((sz) => {
      const s = new THREE.Mesh(scGeo, scMat);
      s.position.set(inwardSign * 0.37, 0.16, sz);
      g.add(s);
    });

    // 3.5mm Stereo AUX Input Socket (on FRONT edge +Z facing 7.1 DAC!)
    const auxJack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.09, 16),
      new THREE.MeshStandardMaterial({ color: new THREE.Color(ac.jackHex), roughness: 0.35 })
    );
    auxJack.rotation.x = Math.PI / 2;
    auxJack.position.set(0, 0.085, 0.42);
    g.add(auxJack);

    // 24V DC Barrel Power Jack (on REAR edge -Z facing 24V PSU Splitter!)
    const dcJack = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.11, 0.13),
      new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.5 })
    );
    dcJack.position.set(0, 0.09, -0.39);
    g.add(dcJack);

    // 3 Gold Volume / Bass / Treble Knobs on OUTER edge
    const knobGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.07, 16);
    knobGeo.rotateZ(Math.PI / 2);
    const knobMat = new THREE.MeshStandardMaterial({ color: 0xe8c476, roughness: 0.25, metalness: 0.9 });
    [-0.2, 0, 0.2].forEach((kz) => {
      const k = new THREE.Mesh(knobGeo, knobMat);
      k.position.set(-inwardSign * 0.44, 0.085, kz);
      g.add(k);
    });

    // Green Power LED
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x34d399 })
    );
    led.position.set(-inwardSign * 0.32, 0.08, 0.28);
    g.add(led);

    return g;
  }

  _createPowerBrickMesh() {
    const g = new THREE.Group();
    const topMat = new THREE.MeshStandardMaterial({ map: this._makePsuSilkscreenTexture(), roughness: 0.45 });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.55, metalness: 0.2 });
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(1.02, 0.24, 0.52),
      [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]
    );
    box.position.y = 0.12;
    box.castShadow = true;
    g.add(box);
    return g;
  }

  _createUsbDacMesh() {
    const g = new THREE.Group();
    const topMat = new THREE.MeshStandardMaterial({ map: this._makeDacSilkscreenTexture(), roughness: 0.35, metalness: 0.45 });
    const sideMat = new THREE.MeshStandardMaterial({ color: 0x1e2433, roughness: 0.4, metalness: 0.65 });
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.2, 0.58),
      [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]
    );
    chassis.position.y = 0.1;
    chassis.castShadow = true;
    g.add(chassis);

    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.06, 24),
      new THREE.MeshStandardMaterial({ color: 0xe8c476, roughness: 0.25, metalness: 0.88 })
    );
    wheel.position.set(0, 0.22, 0.08);
    g.add(wheel);

    // 4 Color-Coded 3.5mm Stereo Jacks: Green (Front), Black/Silver (Rear), Orange (Cen/Sub), Cyan (Side)
    const jackColors = [0x22c55e, 0x94a3b8, 0xf59e0b, 0x38bdf8];
    const jackGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.07, 16);
    jackGeo.rotateX(Math.PI / 2);
    [-0.45, -0.15, 0.15, 0.45].forEach((jx, idx) => {
      const j = new THREE.Mesh(jackGeo, new THREE.MeshStandardMaterial({ color: jackColors[idx], roughness: 0.3 }));
      j.position.set(jx, 0.1, -0.3);
      g.add(j);
    });
    return g;
  }

  _createLaptopMesh() {
    const g = new THREE.Group();
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.05, 0.98),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.32, metalness: 0.8 })
    );
    base.position.y = 0.025;
    base.castShadow = true;
    g.add(base);

    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.05, -0.46);
    lidGroup.rotation.x = -0.32;

    const lid = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.92, 0.04),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.8 })
    );
    lid.position.set(0, 0.46, 0);
    lidGroup.add(lid);

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.34, 0.82),
      new THREE.MeshBasicMaterial({ map: this._makeScreenTexture() })
    );
    screen.position.set(0, 0.46, 0.022);
    lidGroup.add(screen);

    g.add(lidGroup);
    return g;
  }

  // -------------------------------------------------------------------------
  // Zero-Clipping Perimeter Cable Routing (ALL 16 Piezo Leads + 16 Amp BTL
  // Wires + 1-to-4 DC Power + 4 Color-Coded TRS AUX + USB + Live Flow Pulses)
  // -------------------------------------------------------------------------
  _buildWiringSplines() {
    this.piezoWiresGroup = new THREE.Group();
    this.ampWiresGroup = new THREE.Group();
    this.dacWiresGroup = new THREE.Group();
    this.scene.add(this.piezoWiresGroup);
    this.scene.add(this.ampWiresGroup);
    this.scene.add(this.dacWiresGroup);

    this.flowPulses = []; // { curve, mesh, group, speed, offset }

    const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });
    const blkMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.4 });

    const addCable = (parent, pts, radius, mat, pulseColor = null, speed = 0.45) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 28, radius, 8, false), mat);
      parent.add(mesh);
      if (pulseColor !== null) {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(radius * 2.1, 10, 10),
          new THREE.MeshBasicMaterial({ color: pulseColor })
        );
        parent.add(dot);
        this.flowPulses.push({ curve, mesh: dot, parent, speed, offset: Math.random() });
      }
    };

    // 1. Piezos (underside) -> 8× 100 Ω 2W Resistor Terminal Blocks (BOTH Red + & Cyan/Black −!)
    this.piezoCoords.forEach((pc, idx) => {
      const rl = this.resLayout[idx];
      // Red (+) wire drops smoothly into 20mm air gap and enters resistor leadIn
      addCable(
        this.piezoWiresGroup,
        [
          new THREE.Vector3(pc.x, 0.23, pc.z),
          new THREE.Vector3(pc.x * 1.16, 0.08, pc.z * 1.16),
          new THREE.Vector3(rl.leadIn[0], 0.08, rl.leadIn[1]),
          new THREE.Vector3(rl.x, 0.08, rl.z),
        ],
        0.013,
        redMat,
        0xfca5a5,
        0.55
      );

      // Black/Cyan (−) independent BTL return runs alongside to pass-through terminal
      addCable(
        this.piezoWiresGroup,
        [
          new THREE.Vector3(pc.x + 0.05, 0.23, pc.z + 0.05),
          new THREE.Vector3(pc.x * 1.16 + 0.05, 0.05, pc.z * 1.16 + 0.05),
          new THREE.Vector3(rl.gndPass[0], 0.05, rl.gndPass[1]),
        ],
        0.011,
        blkMat
      );
    });

    // 2. 8× Resistor Terminal Blocks -> Exact Amp BTL Screw Terminals (L+/L− & R+/R−) via Perimeter Channels!
    this.piezoCoords.forEach((pc, idx) => {
      const rl = this.resLayout[idx];
      const ac = this.ampCoords[pc.ampIdx];
      const inwardSign = ac.side === 'L' ? 1 : -1;
      const termX = ac.x + inwardSign * 0.37;
      const zPos = ac.z + (pc.ch === 0 ? -0.18 : 0.06);
      const zNeg = ac.z + (pc.ch === 0 ? -0.06 : 0.18);

      // Clean perimeter waypoints so NO wire ever clips through the plate or foam pads!
      let midPtsPos = [];
      let midPtsNeg = [];
      if (pc.edge === 'N') {
        // Route behind north edge (z = -1.68) over to Amp-1 on the Left (-2.42, -0.68)
        midPtsPos = [
          new THREE.Vector3(rl.leadOut[0], 0.05, -1.64),
          new THREE.Vector3(-1.74, 0.05, -1.62),
          new THREE.Vector3(-1.82, 0.06, zPos),
        ];
        midPtsNeg = [
          new THREE.Vector3(rl.gndPass[0], 0.035, -1.72),
          new THREE.Vector3(-1.8, 0.035, -1.7),
          new THREE.Vector3(-1.88, 0.05, zNeg),
        ];
      } else if (pc.edge === 'E') {
        // Direct short span from East resistors (x=1.48) to Amp-2 on Right (x=2.42)
        midPtsPos = [new THREE.Vector3(1.82, 0.06, (rl.z + zPos) * 0.5)];
        midPtsNeg = [new THREE.Vector3(1.82, 0.04, (rl.gndPass[1] + zNeg) * 0.5)];
      } else if (pc.edge === 'S') {
        // Route along front perimeter (z = +1.64) over to Amp-3 on Right (+2.42, +0.68)
        midPtsPos = [
          new THREE.Vector3(rl.leadOut[0], 0.05, 1.64),
          new THREE.Vector3(1.74, 0.05, 1.62),
          new THREE.Vector3(1.82, 0.06, zPos),
        ];
        midPtsNeg = [
          new THREE.Vector3(rl.gndPass[0], 0.035, 1.72),
          new THREE.Vector3(1.8, 0.035, 1.7),
          new THREE.Vector3(1.88, 0.05, zNeg),
        ];
      } else {
        // West edge: direct short span from West resistors (x=-1.48) to Amp-4 on Left (x=-2.42)
        midPtsPos = [new THREE.Vector3(-1.82, 0.06, (rl.z + zPos) * 0.5)];
        midPtsNeg = [new THREE.Vector3(-1.82, 0.04, (rl.gndPass[1] + zNeg) * 0.5)];
      }

      addCable(
        this.ampWiresGroup,
        [new THREE.Vector3(rl.leadOut[0], 0.08, rl.leadOut[1]), ...midPtsPos, new THREE.Vector3(termX, 0.1, zPos)],
        0.013,
        redMat,
        0xef4444,
        0.5
      );
      addCable(
        this.ampWiresGroup,
        [new THREE.Vector3(rl.gndPass[0], 0.05, rl.gndPass[1]), ...midPtsNeg, new THREE.Vector3(termX, 0.1, zNeg)],
        0.011,
        blkMat
      );
    });

    // 3. 24V 5A PSU (-1.68, -2.25) -> 1-to-4 DC Splitter Hub (0, -2.25) -> All 4 Amps Rear DC Jacks (Zero Plate Clipping!)
    const psuMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 });
    addCable(
      this.ampWiresGroup,
      [new THREE.Vector3(-1.17, 0.08, -2.25), new THREE.Vector3(-0.21, 0.07, -2.25)],
      0.022,
      psuMat,
      0xfef08a,
      0.6
    );
    const dcRoutes = [
      // Amp-1 (-2.42, -0.68) rear DC jack at (-2.42, -1.07)
      [new THREE.Vector3(-0.18, 0.07, -2.2), new THREE.Vector3(-2.42, 0.05, -2.02), new THREE.Vector3(-2.42, 0.09, -1.07)],
      // Amp-2 (+2.42, -0.68) rear DC jack at (+2.42, -1.07)
      [new THREE.Vector3(0.18, 0.07, -2.2), new THREE.Vector3(2.42, 0.05, -2.02), new THREE.Vector3(2.42, 0.09, -1.07)],
      // Amp-3 (+2.42, +0.68) outer-right channel around Amp-2 to (+2.42, +0.29)
      [
        new THREE.Vector3(0.2, 0.07, -2.24),
        new THREE.Vector3(3.08, 0.04, -1.85),
        new THREE.Vector3(3.08, 0.04, 0.12),
        new THREE.Vector3(2.42, 0.09, 0.29),
      ],
      // Amp-4 (-2.42, +0.68) outer-left channel around Amp-1 to (-2.42, +0.29)
      [
        new THREE.Vector3(-0.2, 0.07, -2.24),
        new THREE.Vector3(-3.08, 0.04, -1.85),
        new THREE.Vector3(-3.08, 0.04, 0.12),
        new THREE.Vector3(-2.42, 0.09, 0.29),
      ],
    ];
    dcRoutes.forEach((pts) => addCable(this.ampWiresGroup, pts, 0.015, psuMat, 0xf59e0b, 0.42));

    // 4. 7.1 USB Sound Card (0, +2.22) -> 4 Color-Coded 3.5mm TRS Stereo AUX Cables -> Front AUX IN of each Amp!
    const auxRoutes = [
      // 1: Green (Front L/R) -> Amp-1 (-2.42, -0.26) around outer-left
      {
        col: 0x22c55e,
        pts: [
          new THREE.Vector3(-0.45, 0.1, 1.92),
          new THREE.Vector3(-1.55, 0.04, 1.95),
          new THREE.Vector3(-3.18, 0.04, 1.4),
          new THREE.Vector3(-3.18, 0.04, -0.15),
          new THREE.Vector3(-2.42, 0.085, -0.26),
        ],
      },
      // 2: Silver/Black (Rear L/R) -> Amp-2 (+2.42, -0.26) around outer-right
      {
        col: 0x94a3b8,
        pts: [
          new THREE.Vector3(-0.15, 0.1, 1.92),
          new THREE.Vector3(1.55, 0.04, 1.95),
          new THREE.Vector3(3.18, 0.04, 1.4),
          new THREE.Vector3(3.18, 0.04, -0.15),
          new THREE.Vector3(2.42, 0.085, -0.26),
        ],
      },
      // 3: Orange (Cen/Sub) -> Amp-3 (+2.42, +1.1) front-right
      {
        col: 0xf59e0b,
        pts: [
          new THREE.Vector3(0.15, 0.1, 1.92),
          new THREE.Vector3(1.65, 0.04, 1.85),
          new THREE.Vector3(2.42, 0.06, 1.45),
          new THREE.Vector3(2.42, 0.085, 1.1),
        ],
      },
      // 4: Cyan/Grey (Side L/R) -> Amp-4 (-2.42, +1.1) front-left
      {
        col: 0x38bdf8,
        pts: [
          new THREE.Vector3(0.45, 0.1, 1.92),
          new THREE.Vector3(-1.35, 0.04, 2.08),
          new THREE.Vector3(-2.42, 0.06, 1.55),
          new THREE.Vector3(-2.42, 0.085, 1.1),
        ],
      },
    ];
    auxRoutes.forEach((ar) => {
      addCable(
        this.dacWiresGroup,
        ar.pts,
        0.016,
        new THREE.MeshStandardMaterial({ color: ar.col, roughness: 0.35 }),
        ar.col,
        0.38
      );
    });

    // 5. Blue USB Cable from 7.1 DAC (0.68, 0.1, 2.22) around far right edge to Laptop (1.68, 0.04, -1.9)
    addCable(
      this.dacWiresGroup,
      [
        new THREE.Vector3(0.68, 0.1, 2.22),
        new THREE.Vector3(3.38, 0.04, 1.75),
        new THREE.Vector3(3.38, 0.04, -1.55),
        new THREE.Vector3(2.15, 0.04, -1.9),
      ],
      0.02,
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3 }),
      0x7dd3fc,
      0.5
    );
  }

  _buildSandParticles() {
    const N = 12000;
    this.sandCount = N;
    this.sandScattered = new Float32Array(N * 2);
    this.sandTarget3 = new Float32Array(N * 2);

    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 96px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('3', 64, 66);
    const img = ctx.getImageData(0, 0, 128, 128).data;
    const validPts = [];
    for (let y = 0; y < 128; y++) {
      for (let x = 0; x < 128; x++) {
        if (img[(y * 128 + x) * 4] > 128) {
          validPts.push([(x / 127 - 0.5) * 1.65, (y / 127 - 0.5) * 1.65]);
        }
      }
    }

    const posArr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const sx = (Math.random() - 0.5) * 2.15;
      const sz = (Math.random() - 0.5) * 2.15;
      this.sandScattered[i * 2] = sx;
      this.sandScattered[i * 2 + 1] = sz;

      const pt = validPts[i % validPts.length] || [0, 0];
      this.sandTarget3[i * 2] = pt[0] + (Math.random() - 0.5) * 0.032;
      this.sandTarget3[i * 2 + 1] = pt[1] + (Math.random() - 0.5) * 0.032;

      posArr[i * 3] = sx;
      posArr[i * 3 + 1] = 0.022;
      posArr[i * 3 + 2] = sz;
    }

    this.sandGeo = new THREE.BufferGeometry();
    this.sandGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    this.sandMat = new THREE.PointsMaterial({ color: 0xf5d996, size: 0.022, transparent: true, opacity: 0.92 });
    this.sandPoints = new THREE.Points(this.sandGeo, this.sandMat);
    this.plateRig.add(this.sandPoints);
  }

  _initCalloutPins() {
    this.calloutDefs = [
      {
        id: 'plate',
        pos: new THREE.Vector3(0, 0.34, 0),
        steps: [0, 1, 9],
        tr: 'P-01 · 250×250×1.0 mm 6061-T6 Alüminyum Plaka',
        en: 'P-01 · 250×250×1.0 mm 6061-T6 Aluminum Plate',
      },
      {
        id: 'pads',
        pos: new THREE.Vector3(-0.9, 0.14, 0.9),
        steps: [1, 2, 5],
        color: 'mint',
        tr: 'P-03 · 4× 25 mm Sünger Takoz (35 mm İçeride)',
        en: 'P-03 · 4× 25 mm Foam Pads (35 mm Inset)',
      },
      {
        id: 'airgap',
        pos: new THREE.Vector3(0, 0.1, 1.05),
        steps: [2, 5],
        color: 'cyan',
        tr: '20 mm Hava Boşluğu (Piezolar Masaya Değmez!)',
        en: '20 mm Air Clearance (Piezos Float Free!)',
      },
      {
        id: 'polarity_pos',
        pos: new THREE.Vector3(0.45, 1.15, 0.25),
        steps: [3],
        tr: 'Kırmızı (+) → Beyaz Seramik Kenarı (320°C, <2 sn)',
        en: 'Red (+) → White Ceramic Rim (320°C, <2s)',
      },
      {
        id: 'polarity_neg',
        pos: new THREE.Vector3(-0.78, 0.98, 0.25),
        steps: [3],
        color: 'cyan',
        tr: 'Siyah (− BTL) → Dış Sarı Pirinç Halka (Kazı & Lehimle)',
        en: 'Black (− BTL) → Outer Brass Rim (Scrape & Solder)',
      },
      {
        id: 'piezos',
        pos: new THREE.Vector3(0.42, 0.65, 1.04),
        steps: [4],
        color: 'cyan',
        tr: 'P-02 · Düz Pirinç Yüz Yapışır · Lehimli Yüz Dışarı Bakar',
        en: 'P-02 · Flat Brass Bonds Flush · Solder Faces Outward',
      },
      {
        id: 'piezos_side',
        pos: new THREE.Vector3(0.42, 0.24, 1.04),
        steps: [5],
        color: 'cyan',
        tr: '8× 35 mm Piezo (Alttan Paralel · Gevşek U Kablo Kavisi)',
        en: '8× 35 mm Piezos (Underside Parallel · Slack U-Loop)',
      },
      {
        id: 'resistors',
        pos: new THREE.Vector3(0.45, 0.16, 1.48),
        steps: [6],
        tr: 'P-04 · 100 Ω 2W Seri (+ Hattında) · Siyah (−) Dirençsiz BTL',
        en: 'P-04 · 100 Ω 2W Series (+ Line) · Black (−) Direct BTL',
      },
      {
        id: 'ampsL',
        pos: new THREE.Vector3(-2.42, 0.3, 0),
        steps: [0, 7],
        color: 'mint',
        tr: 'P-05 · Amfi-1 (Kuzey P1-P2) & Amfi-4 (Batı P7-P8)',
        en: 'P-05 · Amp-1 (North P1-P2) & Amp-4 (West P7-P8)',
      },
      {
        id: 'ampsR',
        pos: new THREE.Vector3(2.42, 0.3, 0),
        steps: [7],
        color: 'mint',
        tr: 'P-05 · Amfi-2 (Doğu P3-P4) & Amfi-3 (Güney P5-P6)',
        en: 'P-05 · Amp-2 (East P3-P4) & Amp-3 (South P5-P6)',
      },
      {
        id: 'psu',
        pos: new THREE.Vector3(-0.85, 0.28, -2.25),
        steps: [7],
        tr: 'P-06 · 24V 5A Adaptör → 1→4 DC Ahtapot (Merkez +24V)',
        en: 'P-06 · 24V 5A Brick → 1→4 DC Splitter (Center +24V)',
      },
      {
        id: 'dac',
        pos: new THREE.Vector3(0, 0.3, 2.22),
        steps: [0, 8],
        color: 'cyan',
        tr: 'P-07 · 7.1 USB DAC (Yeşil/Siyah/Turuncu/Gri TRS Jak)',
        en: 'P-07 · 7.1 USB DAC (Green/Black/Orange/Grey TRS Jacks)',
      },
      {
        id: 'laptop',
        pos: new THREE.Vector3(1.68, 0.72, -2.3),
        steps: [8, 9],
        tr: 'Bilgisayar · PULSE+ 48 kHz 8 Kanal (Bass Filtresi KAPALI)',
        en: 'Laptop · PULSE+ 48 kHz 8-Ch (Bass Crossover OFF)',
      },
    ];

    this.pinsHost.innerHTML = '';
    this.pinEls = this.calloutDefs.map((def) => {
      const el = document.createElement('div');
      el.className = `b3d-pin ${def.color ? `pin-${def.color}` : ''}`;
      el.innerHTML = `<span class="b3d-pin-dot"></span><span class="b3d-pin-txt"></span>`;
      this.pinsHost.appendChild(el);
      return { def, el, txtEl: el.querySelector('.b3d-pin-txt') };
    });
  }

  _bindEvents() {
    this._onWheel = (e) => {
      if (this.bomOpen || this.wiringOpen) return;
      const inDossier = e.target.closest('#b3dDossierScroll');
      if (inDossier) {
        const atTop = inDossier.scrollTop <= 0 && e.deltaY < 0;
        const atBottom =
          inDossier.scrollTop + inDossier.clientHeight >= inDossier.scrollHeight - 2 && e.deltaY > 0;
        if (!atTop && !atBottom) return;
      }
      e.preventDefault();
      this.autoPlay = false;
      this.cameraPreset = 'auto';
      this._syncCamPresetButtons();

      const delta = clamp(e.deltaY, -160, 160);
      this.targetProgress = clamp(this.targetProgress + delta * 0.0048, 0, 9);
    };
    this.elViewport.addEventListener('wheel', this._onWheel, { passive: false });

    this.canvasHost.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.dragStart.x = e.clientX;
      this.dragStart.y = e.clientY;
      this.canvasHost.setPointerCapture(e.pointerId);
    });
    this.canvasHost.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.dragStart.x;
      const dy = e.clientY - this.dragStart.y;
      this.dragStart.x = e.clientX;
      this.dragStart.y = e.clientY;
      this.userYaw = clamp(this.userYaw - dx * 0.006, -1.45, 1.45);
      this.userPitch = clamp(this.userPitch + dy * 0.005, -0.45, 0.65);
    });
    const endDrag = () => {
      this.isDragging = false;
    };
    this.canvasHost.addEventListener('pointerup', endDrag);
    this.canvasHost.addEventListener('pointercancel', endDrag);

    this.elCamGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cam]');
      if (!btn) return;
      this.cameraPreset = btn.dataset.cam;
      this.userYaw = 0;
      this.userPitch = 0;
      if (this.cameraPreset === 'closeup' && Math.round(this.targetProgress) !== 3) {
        this.jumpToStep(3, true);
      } else if (this.cameraPreset === 'under' && Math.round(this.targetProgress) !== 4) {
        this.jumpToStep(4, true);
      } else if (this.cameraPreset === 'side' && Math.round(this.targetProgress) !== 5) {
        this.jumpToStep(5, true);
      } else if (this.cameraPreset === 'elec' && Math.round(this.targetProgress) < 7) {
        this.jumpToStep(8, true);
      }
      this._syncCamPresetButtons();
    });

    this.btnAuto.addEventListener('click', () => {
      this.autoPlay = !this.autoPlay;
      if (this.autoPlay && this.targetProgress >= 8.95) this.targetProgress = 0;
      this._syncTopButtons();
    });

    this.btnBom.addEventListener('click', () => {
      this.wiringOpen = false;
      this.elWiringDrawer.classList.add('hidden');
      this.bomOpen = !this.bomOpen;
      this.elBomDrawer.classList.toggle('hidden', !this.bomOpen);
    });
    this.btnBomClose.addEventListener('click', () => {
      this.bomOpen = false;
      this.elBomDrawer.classList.add('hidden');
    });

    this.btnWiring.addEventListener('click', () => {
      this.bomOpen = false;
      this.elBomDrawer.classList.add('hidden');
      this.wiringOpen = !this.wiringOpen;
      this.elWiringDrawer.classList.toggle('hidden', !this.wiringOpen);
    });
    this.btnWiringClose.addEventListener('click', () => {
      this.wiringOpen = false;
      this.elWiringDrawer.classList.add('hidden');
    });

    this.btnBack.addEventListener('click', () => {
      if (typeof this.onBackToStudio === 'function') this.onBackToStudio();
    });

    this.btnPrev.addEventListener('click', () => {
      this.autoPlay = false;
      this.jumpToStep(Math.max(0, Math.round(this.targetProgress) - 1));
    });
    this.btnNext.addEventListener('click', () => {
      this.autoPlay = false;
      const cur = Math.round(this.targetProgress);
      if (cur >= 9) {
        if (typeof this.onBackToStudio === 'function') this.onBackToStudio();
      } else {
        this.jumpToStep(cur + 1);
      }
    });

    this._onKeyDown = (e) => {
      if (this.container.classList.contains('hidden')) return;
      if (e.key === 'Escape' && (this.bomOpen || this.wiringOpen)) {
        this.bomOpen = false;
        this.wiringOpen = false;
        this.elBomDrawer.classList.add('hidden');
        this.elWiringDrawer.classList.add('hidden');
        return;
      }
      if (this.bomOpen || this.wiringOpen) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        this.autoPlay = false;
        this.jumpToStep(Math.min(9, Math.round(this.targetProgress) + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        this.autoPlay = false;
        this.jumpToStep(Math.max(0, Math.round(this.targetProgress) - 1));
      }
    };
    window.addEventListener('keydown', this._onKeyDown);

    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(this.canvasHost);
    }
  }

  jumpToStep(idx, keepPreset = false) {
    this.targetProgress = clamp(idx, 0, 9);
    if (!keepPreset) this.cameraPreset = 'auto';
    this.userYaw = 0;
    this.userPitch = 0;
    this._syncCamPresetButtons();
    this._syncTopButtons();
  }

  setLanguage(nextLang) {
    this.lang = nextLang === 'en' ? 'en' : 'tr';
    this._syncUI(true);
  }

  resize() {
    if (!this.renderer || !this.canvasHost) return;
    if (!this.canvasHost.clientWidth || !this.canvasHost.clientHeight) return;
    const w = Math.max(320, this.canvasHost.clientWidth || 860);
    const h = Math.max(300, this.canvasHost.clientHeight || 640);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _syncCamPresetButtons() {
    this.elCamGroup.querySelectorAll('[data-cam]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cam === this.cameraPreset);
    });
  }

  _syncTopButtons() {
    const c = this._copy();
    this.btnAuto.textContent = this.autoPlay ? c.autoTourOn : c.autoTourOff;
    this.btnAuto.classList.toggle('active', this.autoPlay);
  }

  _syncUI(forceFull = false) {
    const c = this._copy();
    const stages = BUILD_STAGES[this.lang] || BUILD_STAGES.tr;

    if (forceFull) {
      this.elScrollHintText.textContent = c.scrollHint;
      this.elCamGroup.querySelector('[data-cam="auto"]').textContent = c.camAuto;
      this.elCamGroup.querySelector('[data-cam="side"]').textContent = c.camSide;
      this.elCamGroup.querySelector('[data-cam="under"]').textContent = c.camUnder;
      this.elCamGroup.querySelector('[data-cam="closeup"]').textContent = c.camCloseup;
      this.elCamGroup.querySelector('[data-cam="elec"]').textContent = c.camElec;
      this.btnWiring.textContent = c.wiringBtn;
      this.btnBom.textContent = c.bomBtn;
      this.btnBack.textContent = c.backStudio;
      this.elLblBlueprint.textContent = c.secBlueprint;
      this.elLblWhat.textContent = c.secWhat;
      this.elLblHow.textContent = c.secHow;
      this.elLblWhy.textContent = c.secWhy;
      this.elLblWarn.textContent = c.secWarn;

      this.elRailStops.innerHTML = stages
        .map(
          (st, i) => `
          <button type="button" class="b3d-stop-btn ${i === this.activeStepIdx ? 'active' : ''}" data-step="${i}">
            <span class="b3d-stop-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="b3d-stop-lbl">${st.shortTitle}</span>
          </button>
        `
        )
        .join('');

      this.elRailStops.querySelectorAll('.b3d-stop-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.autoPlay = false;
          this.jumpToStep(Number(btn.dataset.step));
        });
      });

      this.pinEls.forEach((p) => {
        p.txtEl.textContent = this.lang === 'en' ? p.def.en : p.def.tr;
      });

      this._renderBomDrawer();
      this._renderWiringDrawer();
      this._syncTopButtons();
      this._syncCamPresetButtons();
    }

    const st = stages[this.activeStepIdx] || stages[0];
    this.elStepPill.textContent = st.num;
    this.elTagPill.textContent = st.tag;
    this.elTitle.textContent = st.title;
    this.elSub.textContent = st.subtitle;
    this.elBlueprintHost.innerHTML = getStepBlueprintSVG(this.activeStepIdx, this.lang);
    this.elTextWhat.textContent = st.what;

    this.elTextHow.innerHTML = st.how
      .split('\n')
      .map((line) => `<div class="b3d-how-item">${line}</div>`)
      .join('');

    this.elTextWhy.textContent = st.why;
    if (st.warn) {
      this.elWarnBox.classList.remove('hidden');
      this.elTextWarn.textContent = st.warn;
    } else {
      this.elWarnBox.classList.add('hidden');
    }
    this.elCheckBox.textContent = st.check;

    if (this.elDossierScroll) {
      this.elDossierScroll.scrollTop = 0;
    }

    const bomList = BUILD_BOM[this.lang] || BUILD_BOM.tr;
    this.elPartsChips.innerHTML = st.parts
      .map((code) => {
        const item = bomList.find((b) => b.code === code);
        return `<button type="button" class="b3d-part-chip" data-open-bom="${code}">${code} · ${
          item ? item.name.split('(')[0].trim() : ''
        }</button>`;
      })
      .join('');

    this.elPartsChips.querySelectorAll('[data-open-bom]').forEach((chip) => {
      chip.addEventListener('click', () => {
        this.wiringOpen = false;
        this.elWiringDrawer.classList.add('hidden');
        this.bomOpen = true;
        this.elBomDrawer.classList.remove('hidden');
      });
    });

    this.btnPrev.textContent = c.prevBtn;
    this.btnPrev.disabled = this.activeStepIdx === 0;
    this.btnNext.textContent = this.activeStepIdx === 9 ? c.finishBtn : c.nextBtn;

    this.elRailStops.querySelectorAll('.b3d-stop-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === this.activeStepIdx);
      btn.classList.toggle('done', idx < this.activeStepIdx);
    });
  }

  _renderBomDrawer() {
    const c = this._copy();
    const list = BUILD_BOM[this.lang] || BUILD_BOM.tr;
    this.elBomTitle.textContent = c.bomTitle;
    this.elBomSub.textContent = c.bomSub;
    this.btnBomClose.textContent = c.modalClose;
    this.elBomTools.innerHTML = `<strong>🛠️</strong> ${c.toolsLine}`;

    this.elBomGrid.innerHTML = list
      .map(
        (item) => `
        <article class="b3d-bom-item">
          <div class="b3d-bom-top">
            <span class="b3d-bom-code">${item.code}</span>
            <span class="b3d-bom-qty">${item.qty}</span>
          </div>
          <h4>${item.name}</h4>
          <p class="b3d-bom-spec"><strong>${c.bomSpecLbl}</strong> ${item.spec}</p>
          <p class="b3d-bom-alt"><strong>${c.bomAltLbl}</strong> ${item.alt}</p>
          <p class="b3d-bom-why"><strong>${c.bomWhyLbl}</strong> ${item.why}</p>
        </article>
      `
      )
      .join('');
  }

  _renderWiringDrawer() {
    const c = this._copy();
    const rows = WIRING_MATRIX[this.lang] || WIRING_MATRIX.tr;
    this.elWiringTitle.textContent = c.wiringTitle;
    this.elWiringSub.textContent = c.wiringSub;
    this.btnWiringClose.textContent = c.modalClose;
    this.elWiringFoot.textContent = c.wiringFoot;

    const headCells = c.wiringCols.map((col) => `<th>${col}</th>`).join('');
    const bodyRows = rows
      .map(
        (r) => `
        <tr>
          <td class="w-ch">${r.ch}</td>
          <td>${r.pos}</td>
          <td>${r.jack}</td>
          <td>${r.trs}</td>
          <td class="w-amp">${r.amp}</td>
          <td class="w-res">${r.res}</td>
          <td class="w-piezo">${r.piezo}</td>
        </tr>
      `
      )
      .join('');

    this.elWiringTableHost.innerHTML = `
      <table class="b3d-wiring-table">
        <thead><tr>${headCells}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
    `;
  }

  // -------------------------------------------------------------------------
  // Continuous 10-Stage 3D Animation Choreography (`progress` in 0.0 .. 9.0)
  // -------------------------------------------------------------------------
  _updateSceneForProgress(p, dt) {
    this.clock += dt;

    const isOverview = 1 - smoothstep(0.0, 0.72, p);
    const inGiantPiezoStep = smoothstep(2.45, 2.85, p) * (1 - smoothstep(3.2, 3.6, p));

    // Plate flip state: flipped upside-down (PI) during Step 2 (p≈1, marking) and Step 5 (p≈4, gluing)
    const flipStep2 = smoothstep(0.45, 0.9, p) * (1 - smoothstep(1.35, 1.85, p));
    const flipStep5 = smoothstep(3.35, 3.85, p) * (1 - smoothstep(4.35, 4.85, p));
    const flipFactor = Math.max(flipStep2, flipStep5);

    // Hide/slide plate & pads cleanly out of the way during Step 4 (Giant Piezo Soldering Showcase)
    const stageMainVis = 1 - inGiantPiezoStep;
    this.plateRig.visible = stageMainVis > 0.05;
    this.plateRig.rotation.x = flipFactor * Math.PI;
    const padDropLift = (1 - smoothstep(1.6, 2.2, p)) * smoothstep(1.1, 1.5, p) * 0.45;
    this.plateRig.position.y = lerp(0.265, 0.65, flipFactor) + padDropLift - inGiantPiezoStep * 1.4;

    this.markingGroup.visible = flipFactor > 0.05;

    // 4 Foam pads visibility
    const padsVis = Math.max(isOverview, smoothstep(1.4, 2.0, p)) * stageMainVis;
    this.padMeshes.forEach((m, idx) => {
      const sc = clamp(padsVis * 1.15 - idx * 0.04, 0, 1);
      m.scale.setScalar(Math.max(0.001, sc));
      m.visible = sc > 0.01;
    });

    // Giant 3D Piezo Soldering Showcase (Step 4: p ≈ 3.0)
    this.giantPiezoGroup.visible = inGiantPiezoStep > 0.01;
    this.giantPiezoGroup.scale.setScalar(Math.max(0.001, inGiantPiezoStep));
    if (this.giantPiezoGroup.visible) {
      this.giantPiezoGroup.rotation.y = Math.sin(this.clock * 0.65) * 0.22;
      // Gently animate soldering iron touching pad for <2s then lifting
      const touch = Math.max(0, Math.sin(this.clock * 2.2));
      this.solderIron.position.y = 0.24 - touch * 0.12;
    }

    // 8 Underside Piezos & Cyan Epoxy Drops
    const piezoAssemble = smoothstep(3.45, 4.15, p);
    const piezoVis = Math.max(isOverview, piezoAssemble);

    // Animated 3D Epoxy Syringe over the 8 piezo zones during Step 5 (p ≈ 3.5..4.3)
    const syringeVis = smoothstep(3.45, 3.75, p) * (1 - smoothstep(4.25, 4.55, p));
    this.syringeGroup.visible = syringeVis > 0.02;
    if (this.syringeGroup.visible) {
      const activePIdx = Math.floor((this.clock * 1.8) % this.piezoCoords.length);
      const targetPc = this.piezoCoords[activePIdx];
      this.syringeGroup.position.x = lerp(this.syringeGroup.position.x, targetPc.x, 0.14);
      this.syringeGroup.position.z = lerp(this.syringeGroup.position.z, -targetPc.z, 0.14);
      this.syringeGroup.position.y = 0.72 + Math.sin(this.clock * 6) * 0.04;
    }

    this.piezoUnits.forEach((pGroup, idx) => {
      const localT = clamp((piezoVis - idx * 0.04) / 0.68, 0, 1);
      pGroup.visible = localT > 0.01;
      pGroup.scale.setScalar(Math.max(0.001, localT));
      pGroup.position.y = lerp(-0.34, -0.025, localT);

      const ep = this.epoxyDrops[idx];
      ep.visible = localT > 0.01;
      ep.scale.setScalar(Math.max(0.001, localT));
    });

    // Eye-Level Air-Gap Beam (Step 6: p ≈ 5.0)
    const airBeamVis = smoothstep(4.5, 4.85, p) * (1 - smoothstep(5.35, 5.7, p));
    this.airGapBeam.visible = airBeamVis > 0.02;
    this.airGapBeam.material.opacity = airBeamVis * (0.16 + 0.08 * Math.sin(this.clock * 4));

    // 8× 100 Ω Resistors & Piezo Wires (Overview or Step 7: p >= 5.5)
    const resVis = Math.max(isOverview, smoothstep(5.45, 6.15, p)) * stageMainVis;
    this.resistorsGroup.visible = resVis > 0.01;
    this.piezoWiresGroup.visible = resVis > 0.15;
    this.resistorUnits.forEach((ru, idx) => {
      const sc = clamp((resVis - idx * 0.03) / 0.75, 0, 1);
      ru.scale.setScalar(Math.max(0.001, sc));
      ru.position.y = lerp(0.32, 0.08, sc);
    });

    // 4× TPA3116D2 Amplifiers, 24V Brick & 1-to-4 DC Splitter (Overview or Step 8: p >= 6.5)
    const ampVis = Math.max(isOverview, smoothstep(6.45, 7.15, p)) * stageMainVis;
    this.ampsGroup.visible = ampVis > 0.01;
    this.ampWiresGroup.visible = ampVis > 0.2;
    this.ampUnits.forEach((au, idx) => {
      const sc = clamp((ampVis - idx * 0.06) / 0.75, 0, 1);
      au.scale.setScalar(Math.max(0.001, sc));
      au.position.y = lerp(0.45, 0, sc);
    });
    this.psuUnit.scale.setScalar(Math.max(0.001, ampVis));
    this.dcSplitterHub.scale.setScalar(Math.max(0.001, ampVis));

    // 7.1 USB Sound Card & Laptop (Overview or Step 9: p >= 7.5)
    const dacVis = Math.max(isOverview, smoothstep(7.45, 8.15, p)) * stageMainVis;
    this.dacGroup.visible = dacVis > 0.01;
    this.dacWiresGroup.visible = dacVis > 0.25;
    this.dacUnit.scale.setScalar(Math.max(0.001, dacVis));
    this.laptopUnit.scale.setScalar(Math.max(0.001, dacVis));

    // Animated Signal Flow Pulses along active cables!
    this.flowPulses.forEach((fp) => {
      if (!fp.parent.visible) return;
      const t = (this.clock * fp.speed + fp.offset) % 1.0;
      fp.curve.getPointAt(t, fp.mesh.position);
    });

    // Vertical (±z) Plate Bending Animation
    const bendStrength = Math.max(
      isOverview * 0.45,
      smoothstep(4.5, 5.0, p) * (1 - smoothstep(5.3, 5.7, p)) * 1.15,
      smoothstep(8.3, 8.9, p) * 0.85
    );
    const posAttr = this.plateMesh.geometry.attributes.position;
    const baseArr = this._plateBasePos;
    for (let i = 0; i < posAttr.count; i++) {
      const bx = baseArr[i * 3];
      const by = baseArr[i * 3 + 1];
      const bz = baseArr[i * 3 + 2];
      const wave =
        bendStrength > 0.005
          ? Math.sin(bx * 3.6 + this.clock * 6.5) * Math.cos(bz * 3.6 - this.clock * 5.2) * 0.022 * bendStrength
          : 0;
      posAttr.array[i * 3 + 1] = by + wave;
    }
    posAttr.needsUpdate = true;

    // Glowing Wave Rings around the 8 piezos
    const ringStrength = Math.max(isOverview * 0.65, smoothstep(8.3, 8.9, p));
    this.waveRings.forEach((ring, idx) => {
      if (ringStrength < 0.02) {
        ring.visible = false;
        return;
      }
      ring.visible = true;
      const pulse = (this.clock * 1.6 + idx * 0.15) % 1.0;
      ring.scale.setScalar(1 + pulse * 0.9);
      ring.material.opacity = (1 - pulse) * 0.65 * ringStrength;
    });

    // 12,000 3D Ballistic Sand Grains
    const sandVis = Math.max(isOverview, smoothstep(8.15, 8.55, p));
    this.sandPoints.visible = sandVis > 0.02 && flipFactor < 0.1;
    if (this.sandPoints.visible) {
      const formT = Math.max(isOverview * 0.94, smoothstep(8.35, 8.92, p));
      const sArr = this.sandGeo.attributes.position.array;
      for (let i = 0; i < this.sandCount; i++) {
        const sx = this.sandScattered[i * 2];
        const sz = this.sandScattered[i * 2 + 1];
        const tx = this.sandTarget3[i * 2];
        const tz = this.sandTarget3[i * 2 + 1];
        const gx = lerp(sx, tx, formT);
        const gz = lerp(sz, tz, formT);
        const jitter = (1 - formT * 0.86) * Math.abs(Math.sin(this.clock * 11 + i * 0.37)) * 0.04;
        sArr[i * 3] = gx;
        sArr[i * 3 + 1] = 0.02 + jitter;
        sArr[i * 3 + 2] = gz;
      }
      this.sandGeo.attributes.position.needsUpdate = true;
    }
  }

  _updateCamera(p) {
    const keyframes = [
      // 0: Full Symmetrical Workbench Overview (fits amps, PSU, DAC, laptop cleanly!)
      { pos: [0.0, 4.75, 6.25], look: [0.0, 0.12, 0.0] },
      // 1: Top-Down Close-up on Flipped Plate Underside Millimeter Grid
      { pos: [0.0, 3.4, 1.35], look: [0.0, 0.62, 0.0] },
      // 2: 4× 2.5cm Green Corner Isolation Pads Close-Up
      { pos: [2.15, 1.25, 2.5], look: [0.0, 0.18, 0.0] },
      // 3: Giant Isolated 3D Piezo Disc + Twisted Pair + Soldering Iron Cutaway
      { pos: [0.0, 1.75, 2.55], look: [0.0, 0.9, 0.35] },
      // 4: Flipped Underside Parallel Epoxy Bonding + Animated Syringe
      { pos: [0.0, 2.95, 2.0], look: [0.0, 0.62, 0.0] },
      // 5: Exact Eye-Level Side Cross-Section (20mm Air Gap + ±z Bending!)
      { pos: [0.0, 0.24, 3.1], look: [0.0, 0.2, 0.0] },
      // 6: 8× 100 Ω 2W Series Protection Resistors & Independent BTL Wires
      { pos: [1.65, 2.55, 3.3], look: [0.0, 0.12, 0.3] },
      // 7: Symmetrical 4× TPA3116D2 Stereo Amplifiers, 1-to-4 DC Splitter & BTL Speaker Wires
      { pos: [0.0, 4.45, 5.15], look: [0.0, 0.12, -0.25] },
      // 8: 7.1 USB Sound Card Color-Coded TRS Cables & Laptop
      { pos: [0.45, 3.75, 5.65], look: [0.0, 0.15, 0.35] },
      // 9: Live 3D Ballistic Quartz Sand Forming Digit "3" on Plate
      { pos: [0.0, 2.95, 2.6], look: [0.0, 0.26, 0.0] },
    ];

    let targetPos;
    let targetLook;

    if (this.cameraPreset === 'side') {
      targetPos = new THREE.Vector3(0.0, 0.24, 3.1);
      targetLook = new THREE.Vector3(0.0, 0.2, 0.0);
    } else if (this.cameraPreset === 'under') {
      targetPos = new THREE.Vector3(0.0, 2.95, 2.0);
      targetLook = new THREE.Vector3(0.0, 0.62, 0.0);
    } else if (this.cameraPreset === 'closeup') {
      targetPos = new THREE.Vector3(0.0, 1.75, 2.55);
      targetLook = new THREE.Vector3(0.0, 0.9, 0.35);
    } else if (this.cameraPreset === 'elec') {
      targetPos = new THREE.Vector3(0.0, 4.6, 5.75);
      targetLook = new THREE.Vector3(0.0, 0.12, 0.05);
    } else {
      const i0 = clamp(Math.floor(p), 0, 9);
      const i1 = clamp(i0 + 1, 0, 9);
      const f = smoothstep(0, 1, p - i0);
      const k0 = keyframes[i0];
      const k1 = keyframes[i1];
      targetPos = new THREE.Vector3(
        lerp(k0.pos[0], k1.pos[0], f),
        lerp(k0.pos[1], k1.pos[1], f),
        lerp(k0.pos[2], k1.pos[2], f)
      );
      targetLook = new THREE.Vector3(
        lerp(k0.look[0], k1.look[0], f),
        lerp(k0.look[1], k1.look[1], f),
        lerp(k0.look[2], k1.look[2], f)
      );
    }

    // Auto-Aspect Distance Scaling so models never clip on narrow screens
    const aspect = this.camera.aspect || 1.35;
    const aspectPullback = aspect < 1.32 ? clamp(1.32 / Math.max(0.65, aspect), 1.0, 1.55) : 1.0;

    const offset = targetPos.clone().sub(targetLook).multiplyScalar(aspectPullback);
    const radius = offset.length();
    const theta = Math.atan2(offset.x, offset.z) + this.userYaw;
    const phi = clamp(Math.asin(clamp(offset.y / Math.max(0.001, radius), -0.98, 0.98)) + this.userPitch, -0.08, 1.42);

    const finalPos = new THREE.Vector3(
      targetLook.x + radius * Math.cos(phi) * Math.sin(theta),
      targetLook.y + radius * Math.sin(phi),
      targetLook.z + radius * Math.cos(phi) * Math.cos(theta)
    );

    this.camera.position.lerp(finalPos, 0.12);
    this.cameraLookAt.lerp(targetLook, 0.14);
    this.camera.lookAt(this.cameraLookAt);
  }

  _updateProjectedPins() {
    const w = this.canvasHost.clientWidth || 860;
    const h = this.canvasHost.clientHeight || 640;

    this.pinEls.forEach((p) => {
      const visible = p.def.steps.includes(this.activeStepIdx);
      if (!visible) {
        p.el.style.opacity = '0';
        p.el.style.pointerEvents = 'none';
        return;
      }
      const v = p.def.pos.clone().project(this.camera);
      if (v.z > 1) {
        p.el.style.opacity = '0';
        return;
      }
      const padX = Math.min(175, w * 0.24);
      const sx = clamp((v.x * 0.5 + 0.5) * w, padX, w - padX);
      const sy = clamp((-v.y * 0.5 + 0.5) * h, 42, h - 54);
      p.el.style.opacity = '1';
      p.el.style.transform = `translate3d(${Math.round(sx)}px, ${Math.round(sy)}px, 0) translate(-50%, -100%)`;
    });
  }

  _animate() {
    if (this.disposed) return;
    if (this.container.classList.contains('hidden')) {
      this._raf = requestAnimationFrame(this._animate);
      return;
    }

    if (this.autoPlay && !this.bomOpen && !this.wiringOpen) {
      this.targetProgress += 0.0042;
      if (this.targetProgress >= 9) {
        this.targetProgress = 9;
        this.autoPlay = false;
        this._syncTopButtons();
      }
    }

    this.progress = lerp(this.progress, this.targetProgress, 0.11);
    const pct = clamp((this.progress / 9) * 100, 0, 100);
    if (this.elRailFill) this.elRailFill.style.width = `${pct.toFixed(1)}%`;

    const nearestIdx = clamp(Math.round(this.progress), 0, 9);
    if (nearestIdx !== this.activeStepIdx) {
      this.activeStepIdx = nearestIdx;
      this._syncUI(false);
    }

    this._updateSceneForProgress(this.progress, 1 / 60);
    this._updateCamera(this.progress);
    this.renderer.render(this.scene, this.camera);
    this._updateProjectedPins();

    this._raf = requestAnimationFrame(this._animate);
  }
}
