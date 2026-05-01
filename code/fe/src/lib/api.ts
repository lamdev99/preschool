const API_URL = process.env.API_URL || 'http://localhost:8000';
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

// Mock Data for Local Testing
const MOCK_THEMES = [
  { id: '1', slug: 'con-vat', title_vn: 'Con vật', title_en: 'Animals', thumbnail: '/assets/images/animals/cat.svg' },
  { id: '2', slug: 'trai-cay', title_vn: 'Trái cây', title_en: 'Fruits', thumbnail: '/assets/images/fruits/apple.svg' },
  { id: '3', slug: 'gia-dinh', title_vn: 'Gia đình', title_en: 'Family', thumbnail: '/assets/images/family/mom.svg' },
  { id: '4', slug: 'ngon-ngu', title_vn: 'Ngôn ngữ', title_en: 'Language', thumbnail: '/assets/images/language/a.svg' },
];

const MOCK_ITEMS: Record<string, any[]> = {
  'con-vat': [
    { id: 'a1', name_vn: 'Mèo', image_url: '/assets/images/animals/cat.svg' },
    { id: 'a2', name_vn: 'Chó', image_url: '/assets/images/animals/dog.svg' },
    { id: 'a3', name_vn: 'Gấu', image_url: '/assets/images/animals/bear.svg' },
    { id: 'a4', name_vn: 'Thỏ', image_url: '/assets/images/animals/rabbit.svg' },
    { id: 'a5', name_vn: 'Cáo', image_url: '/assets/images/animals/fox.svg' },
    { id: 'a6', name_vn: 'Sư tử', image_url: '/assets/images/animals/lion.svg' },
  ],
  'trai-cay': [
    { id: 'f1', name_vn: 'Táo', image_url: '/assets/images/fruits/apple.svg' },
    { id: 'f2', name_vn: 'Chuối', image_url: '/assets/images/fruits/banana.svg' },
    { id: 'f3', name_vn: 'Cam', image_url: '/assets/images/fruits/orange.svg' },
    { id: 'f4', name_vn: 'Nho', image_url: '/assets/images/fruits/grape.svg' },
    { id: 'f5', name_vn: 'Dưa hấu', image_url: '/assets/images/fruits/watermelon.svg' },
    { id: 'f6', name_vn: 'Dâu tây', image_url: '/assets/images/fruits/strawberry.svg' },
  ],
  'gia-dinh': [
    { id: 'g1', name_vn: 'Bố', image_url: '/assets/images/family/dad.svg' },
    { id: 'g2', name_vn: 'Mẹ', image_url: '/assets/images/family/mom.svg' },
    { id: 'g3', name_vn: 'Bé', image_url: '/assets/images/family/child.svg' },
    { id: 'g4', name_vn: 'Ông', image_url: '/assets/images/family/grandpa.svg' },
    { id: 'g5', name_vn: 'Bà', image_url: '/assets/images/family/grandma.svg' },
    { id: 'g6', name_vn: 'Em bé', image_url: '/assets/images/family/baby.svg' },
  ],
  'ngon-ngu': [
    { id: 'l1', name_vn: 'Chữ A', image_url: '/assets/images/language/a.svg' },
    { id: 'l2', name_vn: 'Chữ B', image_url: '/assets/images/language/b.svg' },
    { id: 'l3', name_vn: 'Chữ C', image_url: '/assets/images/language/c.svg' },
    { id: 'l4', name_vn: 'Chữ D', image_url: '/assets/images/language/d.svg' },
    { id: 'l5', name_vn: 'Chữ E', image_url: '/assets/images/language/e.svg' },
    { id: 'l6', name_vn: 'Chữ F', image_url: '/assets/images/language/f.svg' },
  ],
};

export async function fetchThemes() {
  if (USE_MOCK) return MOCK_THEMES;
  const res = await fetch(`${API_URL}/api/themes`);
  if (!res.ok) throw new Error('Failed to fetch themes');
  return res.json();
}

export async function fetchItems(themeId: string) {
  if (USE_MOCK) {
    // If themeId is a UUID from DB, we might not find it in keys, so we check slug match too
    const theme = MOCK_THEMES.find(t => t.id === themeId || t.slug === themeId);
    const slug = theme ? theme.slug : themeId;
    return MOCK_ITEMS[slug] || MOCK_ITEMS['con-vat'];
  }
  const res = await fetch(`${API_URL}/api/items?theme_id=${themeId}`);
  if (!res.ok) throw new Error('Failed to fetch items');
  return res.json();
}

export async function saveGameSession(data: {
  user_name: string;
  game_type: string;
  theme_id: string;
  score: number;
  duration: number;
}) {
  if (USE_MOCK) {
    console.log('Mock save session:', data);
    return { success: true };
  }
  const res = await fetch(`${API_URL}/api/sessions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to save session');
  return res.json();
}

export async function fetchSessions() {
  if (USE_MOCK) return [];
  const res = await fetch(`${API_URL}/api/sessions`);
  if (!res.ok) throw new Error('Failed to fetch sessions');
  return res.json();
}
