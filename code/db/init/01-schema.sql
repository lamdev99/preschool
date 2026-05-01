-- 1.1. Bảng Themes (Danh mục chủ đề)
CREATE TABLE IF NOT EXISTS Themes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    title_vn VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    thumbnail TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 1.2. Bảng Items (Dữ liệu chi tiết)
CREATE TABLE IF NOT EXISTS Items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    theme_id UUID REFERENCES Themes(id) ON DELETE CASCADE,
    name_vn VARCHAR(255) NOT NULL,
    name_en VARCHAR(255) NOT NULL,
    image_url TEXT,
    audio_vn_url TEXT,
    audio_en_url TEXT,
    sound_effect_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 1.3. Bảng GameSessions (Kết quả lượt chơi)
CREATE TABLE IF NOT EXISTS GameSessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_name VARCHAR(255) NOT NULL,
    game_type VARCHAR(50) NOT NULL, -- 'memory_match' hoặc 'drag_drop'
    theme_id UUID REFERENCES Themes(id),
    score INTEGER DEFAULT 0,
    duration INTEGER DEFAULT 0, -- tính bằng giây
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Data for Themes
INSERT INTO Themes (slug, title_vn, title_en, thumbnail) VALUES
('con-vat', 'Con vật', 'Animals', '/assets/images/themes/animals.webp'),
('gia-dinh', 'Gia đình', 'Family', '/assets/images/themes/family.webp'),
('trai-cay', 'Trái cây', 'Fruits', '/assets/images/themes/fruits.webp')
ON CONFLICT (slug) DO NOTHING;
