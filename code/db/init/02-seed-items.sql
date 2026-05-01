-- 2.1. Đảm bảo các chủ đề tồn tại và lấy ID
INSERT INTO Themes (slug, title_vn, title_en, thumbnail) VALUES
('con-vat', 'Con vật', 'Animals', '/assets/images/animals/cat.svg'),
('gia-dinh', 'Gia đình', 'Family', '/assets/images/family/mom.svg'),
('trai-cay', 'Trái cây', 'Fruits', '/assets/images/fruits/apple.svg'),
('ngon-ngu', 'Ngôn ngữ', 'Language', '/assets/images/language/a.svg')
ON CONFLICT (slug) DO UPDATE SET 
    title_vn = EXCLUDED.title_vn,
    title_en = EXCLUDED.title_en,
    thumbnail = EXCLUDED.thumbnail;

-- 2.2. Xóa dữ liệu cũ trong bảng Items để tránh trùng lặp khi seed lại (Tùy chọn)
-- DELETE FROM Items;

-- 2.3. Chèn dữ liệu cho chủ đề Con vật
INSERT INTO Items (theme_id, name_vn, name_en, image_url)
SELECT id, 'Mèo', 'Cat', '/assets/images/animals/cat.svg' FROM Themes WHERE slug = 'con-vat' UNION ALL
SELECT id, 'Chó', 'Dog', '/assets/images/animals/dog.svg' FROM Themes WHERE slug = 'con-vat' UNION ALL
SELECT id, 'Gấu', 'Bear', '/assets/images/animals/bear.svg' FROM Themes WHERE slug = 'con-vat' UNION ALL
SELECT id, 'Thỏ', 'Rabbit', '/assets/images/animals/rabbit.svg' FROM Themes WHERE slug = 'con-vat' UNION ALL
SELECT id, 'Cáo', 'Fox', '/assets/images/animals/fox.svg' FROM Themes WHERE slug = 'con-vat' UNION ALL
SELECT id, 'Sư tử', 'Lion', '/assets/images/animals/lion.svg' FROM Themes WHERE slug = 'con-vat';

-- 2.4. Chèn dữ liệu cho chủ đề Trái cây
INSERT INTO Items (theme_id, name_vn, name_en, image_url)
SELECT id, 'Táo', 'Apple', '/assets/images/fruits/apple.svg' FROM Themes WHERE slug = 'trai-cay' UNION ALL
SELECT id, 'Chuối', 'Banana', '/assets/images/fruits/banana.svg' FROM Themes WHERE slug = 'trai-cay' UNION ALL
SELECT id, 'Cam', 'Orange', '/assets/images/fruits/orange.svg' FROM Themes WHERE slug = 'trai-cay' UNION ALL
SELECT id, 'Nho', 'Grape', '/assets/images/fruits/grape.svg' FROM Themes WHERE slug = 'trai-cay' UNION ALL
SELECT id, 'Dưa hấu', 'Watermelon', '/assets/images/fruits/watermelon.svg' FROM Themes WHERE slug = 'trai-cay' UNION ALL
SELECT id, 'Dâu tây', 'Strawberry', '/assets/images/fruits/strawberry.svg' FROM Themes WHERE slug = 'trai-cay';

-- 2.5. Chèn dữ liệu cho chủ đề Gia đình
INSERT INTO Items (theme_id, name_vn, name_en, image_url)
SELECT id, 'Bố', 'Dad', '/assets/images/family/dad.svg' FROM Themes WHERE slug = 'gia-dinh' UNION ALL
SELECT id, 'Mẹ', 'Mom', '/assets/images/family/mom.svg' FROM Themes WHERE slug = 'gia-dinh' UNION ALL
SELECT id, 'Bé', 'Child', '/assets/images/family/child.svg' FROM Themes WHERE slug = 'gia-dinh' UNION ALL
SELECT id, 'Ông', 'Grandpa', '/assets/images/family/grandpa.svg' FROM Themes WHERE slug = 'gia-dinh' UNION ALL
SELECT id, 'Bà', 'Grandma', '/assets/images/family/grandma.svg' FROM Themes WHERE slug = 'gia-dinh' UNION ALL
SELECT id, 'Em bé', 'Baby', '/assets/images/family/baby.svg' FROM Themes WHERE slug = 'gia-dinh';

-- 2.6. Chèn dữ liệu cho chủ đề Ngôn ngữ
INSERT INTO Items (theme_id, name_vn, name_en, image_url)
SELECT id, 'Chữ A', 'Letter A', '/assets/images/language/a.svg' FROM Themes WHERE slug = 'ngon-ngu' UNION ALL
SELECT id, 'Chữ B', 'Letter B', '/assets/images/language/b.svg' FROM Themes WHERE slug = 'ngon-ngu' UNION ALL
SELECT id, 'Chữ C', 'Letter C', '/assets/images/language/c.svg' FROM Themes WHERE slug = 'ngon-ngu' UNION ALL
SELECT id, 'Chữ D', 'Letter D', '/assets/images/language/d.svg' FROM Themes WHERE slug = 'ngon-ngu' UNION ALL
SELECT id, 'Chữ E', 'Letter E', '/assets/images/language/e.svg' FROM Themes WHERE slug = 'ngon-ngu' UNION ALL
SELECT id, 'Chữ F', 'Letter F', '/assets/images/language/f.svg' FROM Themes WHERE slug = 'ngon-ngu';
