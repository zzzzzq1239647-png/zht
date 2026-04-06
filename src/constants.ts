export interface Product {
  id: string;
  name: string;
  category: 'Ceramics' | 'Textiles' | 'Woodwork' | 'Metals' | 'Ritual';
  price: number;
  description: string;
  image: string;
  secondaryImages?: string[];
  dimensions?: string;
  origin?: string;
  material?: string;
  reference?: string;
  collection?: string;
  isLimited?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'earthen-vessel-04',
    name: 'Earthen Vessel No. 04',
    category: 'Ceramics',
    price: 320,
    description: 'Hand-thrown stoneware with a reactive iron-speckled glaze. A testament to gravity and clay.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHaJfYfoEOi03O5hR_Yd5KDzRWMxlWw6zWN4ehmHCyK-7nqWQ6a_d69-ZNRssiuuUuHwai_1drbTLVlDYDO5Rwmpen_gibj3wZMO64dCz6ZzVaJoj-PEAv1o9VvvG-nhNTsBlKVFzLXeshjJyU9IXJsX_lTy6aYstJaLIEduFLXUr3xlAKoQGwzwH2hblUEuz-d73dRrc4jIY-heReHfvz9s0KHHumK4Vg1DAd7F_9ul_6B3A4JCPpgAzT2uxakI4dyfVzmS8JeDck',
    secondaryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCX1zhOHL4QLs_eabLmSlbX279UtLEDQwW9aMCr3APg3OtPJl-Oap9fZoIEsRkkcO7Wlqa8iNOHmb0BZvjUxzIVrmCueQHWK9DL5wy7gLIYnCrI3tCxsvI08h6wRuptVITeu-aTpA5oTWPhRPUji7A4wjWq_hGSkW5l6U3JbL4KhVv7-h_64xOyiOkeuJa58xwMLmOPRRC9E9Np2MfThsCsuDxtAMwhDesXdHObmZg_vLfNpYX6PU95i_5H3lkDz9zEmOwA_m84R8ck',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCdgrShGz3gENJ0LFiLCm3cSHW6AEZhbw1naOdL-XLnBjeALAxUnjhd5NpvxAvlqSCq6xReGd0Inju9_20PB6pa8EfzFz_gGmJjaTcMV-e934WxWeduScIY8iWl0Ro26Ofw8yxkIqHMplw6-TSqeq7oNAtAmLH4NkZZy6gAMEStakFtmFNfMZ18JREQarC4pYuBGB_wT0st_qmETAti7jDj4H65A2HksYtXiT2ZlhrM3N23KE5-08V7mm_qKCw3seg1H9EVwMAD4HBs'
    ],
    dimensions: '12" H x 9" W',
    origin: 'Kyoto Atelier',
    material: 'Ash-infused Clay',
    reference: 'AA-2024-004',
    collection: 'The Ochre Sands',
    isLimited: true
  },
  {
    id: 'woven-sage-throw',
    name: 'Woven Sage Throw',
    category: 'Textiles',
    price: 185,
    description: '100% Belgian linen, naturally dyed with local botanicals for a soft, aged patina.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjxLDDrnP2y2gr3E7FPyqPB8uCxCliSuba4vE-YJCaCHr7wVBZmmXYxBShI3BerRZi3Vzb4KkyVduYQb5UGXfycvnQQ_zFKYvQXr_NZ2Kfj6_vPjWUr_yQDPUu9UijIpILR2JDQFsFf5iZZCE3rD2PrWgHQUUokVIw2OS5PNiJoZXWszI8GMRuGDSvpDaK4JU7Z-GWEEmvm7TzQZ3oo-rVbXKeRPNUb9wmXJR-j3yEtlQVRZvkIhMCAjfcmRcTeb0f189rjIWDf1P_'
  },
  {
    id: 'walnut-sculpted-bowl',
    name: 'Walnut Sculpted Bowl',
    category: 'Woodwork',
    price: 140,
    description: 'Single-piece walnut carving.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuNGDBcukAECtcxnl33EPxG7XTY6zYsRSArTlJHv5u7mqfQyNB4kSGVnXjKNGllxFgt6gERU4gexkmS71S9pm6pU8ZwwNJSwdQiCP0MWsxS6Sd9vd8Ze1nTxwgbTC2XepGEZ4pyy4fMGoGm6q9f2sJq3Ld-n-DMRnOy_SnqwLwMPHL65mRoLooJ6a-msy8bor_oManwwl55oCey8bHqoHlE42r34rOODe9unjsOEnVjCq_RlgMGZpXjJkZVbt97DS1A8LyrZuW7a8T'
  },
  {
    id: 'amber-glass-suite',
    name: 'Amber Glass Suite',
    category: 'Ritual',
    price: 210,
    description: 'Mouth-blown recycled glass with signature air bubble inclusions.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaVvc160qTXQl0r9wtUamFTw_UwwwhRwYZA-cu0yOK1iX-HUa1wsB4JnvKUXoiYqkZEbU-GOan-Z9LJoYQugULCwtnVQHlZHOUEBrSTb6N1RpebC1dOlj01dzAtLNh9xB6sfhRaYIbkxlbScTauTtVgS6Zx50KvDNoXeePAEwP_nZp41BllbwXQlGL9LT4AGyOgQiohs_Q0QO5NogOUBlJNTn1KoYhUVFchDF8YstB9E94XGO-3yy9w22iI6bQKp0e57_EurINm-t9'
  },
  {
    id: 'earth-tones-i',
    name: 'Earth Tones I',
    category: 'Ritual',
    price: 1200,
    description: "Original acrylic on heavy-grit canvas. Part of the 'Grounding' series by local artist Elena Rossi.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbHV0WWZC9vFbXkwl6YgQqa0c2SQr2s_iDfL16Wi-DKRZ53lMgQw5C8D8t8DJmqzcVU2t6tztXSDqX5puXJ2J3ncmcDVST1qgKiYI2LjJgTz2m6AFtJ8oGH3xNTsyI2K4rPLaPGYyeJ4RX6xJ_NQ4i57XkE__p4jyeoDUQVjJdalVFfHBiijummqcIWiJzSP9oGWfW3fRhdoddTqtPwvYZL5QRFGIsfUuEJNkr_ev0vVuKLNjMj0mTHphx1r-EKWF9fkvvJYON2aZF'
  },
  {
    id: 'cedar-smoke-candle',
    name: 'Cedar & Smoke Soy Candle',
    category: 'Ritual',
    price: 48,
    description: 'Hand-poured into a reusable ceramic cup with a crackling wooden wick.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkTZ0ZSlLUyxk4YY1tnHqs8aRpkdiSgJTVMt5WnXjg2hYeGafYDT2XJHrcfm4hKTg3gOFOLvl8gYq-3xhXYsoP_gKL08NbWTlFWVXMnl6nV7UK6NgV7CTN1-QH9JkR0_rtfGhvHuCTGB49MQdopUAoyhCiOq-V4LQ_IqARSfo1plS6AqK_kUWXjIOxOKfju0RNs5EKHJZ5nBdzsvxAEP9jhZ6r_YsuMeFfp7gwln5Jbcj5ybWbgXOF-uTrscNqI1c0NLK7Dy9M0ntt'
  },
  {
    id: 'raw-linen-napkins',
    name: 'Raw Linen Napkins',
    category: 'Textiles',
    price: 45,
    description: 'Stack of hand-dyed linen napkins in shades of sage green and soft clay.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLU5wMoWsV-gMrX01HPM1I5LRFOzapLbH4Xx2BXKW07BFVIQCtb1okX8qU8BARc5m-UoFFWJFRfYXRJZz4KPXod75Ul7Y0Cq1L24pPYbepldJLOGhaJYHVWANnmbaE58V2k4jLWQIh8Xr94won5_vxpBQo-JBksZ_UXDAGYvXj_SVAF4OhdV7xERE6I7l_AHWHZI9i8wbPmR1oSNdcG4DTfloXn87HPjoNsyk6Z1jFisWTNjtd99FQhP2SngRaMhuSZ_Noc7CcXzNU'
  },
  {
    id: 'forged-brass-holder',
    name: 'Forged Brass Holder',
    category: 'Metals',
    price: 85,
    description: 'Hand-forged brass incense holder with a minimalist geometric design.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1ixOtUGY_yLJH7j7LiXgBosgnxq6QFGlGepLfREIDirKbmuF9v8PqSdm_ort_tqDsD5VUkRLBIktHzbZcld9WLArXoPUHfJJgUVQ6VORD2YWNyOnY-kZ_n7kjtxzbkfpgNhCizwNkarri4yFZIJDZyNIJTzOy1ftJPnHT8dcsrSTgKGgySuMi9wAvxxAQiuc5p_v2jzOBEw245LZmGfCGKMwHxUAjR-Sr6zUxV1GMQn5iyjG1RJ10a9hV5Aea2Pht8chKT0u6vM4-'
  },
  {
    id: 'kyoto-tea-set',
    name: 'Kyoto Tea Set',
    category: 'Ritual',
    price: 120,
    description: 'Handcrafted for moments of stillness. A set that honors the ritual of the pour.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwSAigSXgZ0Q0Wk_gAFHyJ-qxeeOgwl576Z6cV8xcWaekSIjIZxS2K44uG3S-rvsGIkigP9GgTEUdKghHemZq2HCA3ThKdQIGzgakZ0zR3mQO0nN3fJDtUmQrdYXho3rVPDbI5YegG9yTGjOUOvfCA7lH8d3PMGizditJpk-BuMynVJJUZW5GZqhSD8OeDyF1PmqZR6bVaduZFnaGZs09IfZZWX6NTulwHiNkx-Gl8gNaqRJlFWW5iZ9yLGUbWUlQCY8j_lbaK5Fsv'
  }
];
