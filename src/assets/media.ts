import logoWebp from './optimized/logo.webp';
import logoPng from './optimized/logo.png';

import heroMobileWebp from './optimized/hero-mobile.webp';
import heroMobileJpg from './optimized/hero-mobile.jpg';

import heroDesktopWebp from './optimized/hero-desktop.webp';
import heroDesktopJpg from './optimized/hero-desktop.jpg';

import pricingWebp from './optimized/pricing.webp';
import pricingJpg from './optimized/pricing.jpg';

import whatsappIconWebp from './optimized/whatsapp-icon.webp';
import whatsappIconPng from './optimized/whatsapp-icon.png';

import airproWebp from './optimized/portfolio-airpro.webp';
import airproJpg from './optimized/portfolio-airpro.jpg';

import dapurbondaWebp from './optimized/portfolio-dapurbonda.webp';
import dapurbondaJpg from './optimized/portfolio-dapurbonda.jpg';

import pawcareWebp from './optimized/portfolio-pawcare.webp';
import pawcareJpg from './optimized/portfolio-pawcare.jpg';

import defectWebp from './optimized/portfolio-defect.webp';
import defectJpg from './optimized/portfolio-defect.jpg';

import lecraquelinWebp from './optimized/portfolio-lecraquelin.webp';
import lecraquelinJpg from './optimized/portfolio-lecraquelin.jpg';

import siamnoirWebp from './optimized/portfolio-siamnoir.webp';
import siamnoirJpg from './optimized/portfolio-siamnoir.jpg';

import drivejerWebp from './optimized/portfolio-drivejer.webp';
import drivejerJpg from './optimized/portfolio-drivejer.jpg';

import homeopathyWebp from './optimized/portfolio-homeopathy.webp';
import homeopathyJpg from './optimized/portfolio-homeopathy.jpg';

import gadgetfixWebp from './optimized/portfolio-gadgetfix.webp';
import gadgetfixJpg from './optimized/portfolio-gadgetfix.jpg';

import avatar1Webp from './optimized/avatar-1.webp';
import avatar1Jpg from './optimized/avatar-1.jpg';

import avatar2Webp from './optimized/avatar-2.webp';
import avatar2Jpg from './optimized/avatar-2.jpg';

import avatar3Webp from './optimized/avatar-3.webp';
import avatar3Jpg from './optimized/avatar-3.jpg';

export interface OptimizedImageAsset {
  webp: string;
  fallback: string;
  remoteFallback: string;
  width: number;
  height: number;
}

export const SITE_MEDIA = {
  logo: {
    webp: logoWebp,
    fallback: logoPng,
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/12/Gemini_Generated_Image_156a2b71c3371985-1.png',
    width: 650,
    height: 150,
  },
  heroMobile: {
    webp: heroMobileWebp,
    fallback: heroMobileJpg,
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/file_000000000acc81fab08e4270db73008a.png',
    width: 852,
    height: 1846,
  },
  heroDesktop: {
    webp: heroDesktopWebp,
    fallback: heroDesktopJpg,
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/12/Gemini_Generated_Image_fe619a5aa8d3eafc-scaled.jpeg',
    width: 1920,
    height: 1080,
  },
  pricing: {
    webp: pricingWebp,
    fallback: pricingJpg,
    remoteFallback:
      'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-03_14_01-PM-1.png',
    width: 807,
    height: 1374,
  },
  whatsappIcon: {
    webp: whatsappIconWebp,
    fallback: whatsappIconPng,
    remoteFallback:
      'https://lh3.googleusercontent.com/d/1c5Q15sT_lzSoaNobObm2_a2grEavkpXX',
    width: 128,
    height: 128,
  },
  portfolio: {
    airpro: {
      webp: airproWebp,
      fallback: airproJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_28_21-PM.png',
      width: 1000,
      height: 1175,
    },
    dapurBonda: {
      webp: dapurbondaWebp,
      fallback: dapurbondaJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_29_14-PM.png',
      width: 1000,
      height: 1175,
    },
    pawcare: {
      webp: pawcareWebp,
      fallback: pawcareJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_32_57-PM.png',
      width: 1000,
      height: 1176,
    },
    defectInspect: {
      webp: defectWebp,
      fallback: defectJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_41_06-PM.png',
      width: 1000,
      height: 1175,
    },
    leCraquelin: {
      webp: lecraquelinWebp,
      fallback: lecraquelinJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_43_00-PM.png',
      width: 1000,
      height: 1175,
    },
    siamNoir: {
      webp: siamnoirWebp,
      fallback: siamnoirJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_45_15-PM.png',
      width: 1000,
      height: 1175,
    },
    driveJer: {
      webp: drivejerWebp,
      fallback: drivejerJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-19-2026-04_31_22-AM.png',
      width: 1000,
      height: 1176,
    },
    ebookHomeopathy: {
      webp: homeopathyWebp,
      fallback: homeopathyJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-17-2026-01_51_52-PM.png',
      width: 1000,
      height: 1175,
    },
    gadgetfix: {
      webp: gadgetfixWebp,
      fallback: gadgetfixJpg,
      remoteFallback:
        'https://kitkecemasanhomeopathy.com/wp-content/uploads/2026/09/ChatGPT-Image-Sep-18-2026-10_27_07-PM.png',
      width: 1000,
      height: 1175,
    },
  },
  avatars: {
    client1: {
      webp: avatar1Webp,
      fallback: avatar1Jpg,
      remoteFallback:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      width: 150,
      height: 188,
    },
    client2: {
      webp: avatar2Webp,
      fallback: avatar2Jpg,
      remoteFallback:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      width: 150,
      height: 189,
    },
    client3: {
      webp: avatar3Webp,
      fallback: avatar3Jpg,
      remoteFallback:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      width: 150,
      height: 225,
    },
  },
} as const satisfies Record<string, OptimizedImageAsset | Record<string, OptimizedImageAsset>>;
