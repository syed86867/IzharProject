-- 50 sample medicines for Madrush
-- Run in Supabase SQL Editor
-- Same formula repeated for recommendation testing (formula match = similar medicines)

INSERT INTO public.medicines (name, formula, price, icon, status, pharmacy_name, current_stock, uploaded_by_username) VALUES
-- Formula PAR500 (Paracetamol-based) - 6 medicines, same formula for recommendations
('Panadol', 'PAR500', 45, '💊', 'approved', 'City Medicine Store', 200, 'citymedicinestore'),
('Calpol', 'PAR500', 55, '💊', 'approved', 'Bilal Pharmacy', 150, 'bilalpharmacy'),
('Dispirin', 'PAR500', 35, '💊', 'approved', 'City Medicine Store', 180, 'citymedicinestore'),
('Tylenol', 'PAR500', 120, '💊', 'approved', 'Bilal Pharmacy', 90, 'bilalpharmacy'),
('Pamol', 'PAR500', 40, '💊', 'approved', 'City Medicine Store', 220, 'citymedicinestore'),
('Paracetamol', 'PAR500', 30, '💊', 'approved', 'Bilal Pharmacy', 300, 'bilalpharmacy'),

-- Formula IBU400 (Ibuprofen-based) - 5 medicines
('Brufen', 'IBU400', 85, '💊', 'approved', 'Bilal Pharmacy', 120, 'bilalpharmacy'),
('Advil', 'IBU400', 150, '💊', 'approved', 'City Medicine Store', 80, 'citymedicinestore'),
('Nurofen', 'IBU400', 95, '💊', 'approved', 'Bilal Pharmacy', 100, 'bilalpharmacy'),
('Motrin', 'IBU400', 110, '💊', 'approved', 'City Medicine Store', 70, 'citymedicinestore'),
('Ibuprofen', 'IBU400', 60, '💊', 'approved', 'Bilal Pharmacy', 200, 'bilalpharmacy'),

-- Formula AMX500 (Amoxicillin-based) - 4 medicines
('Amoxil', 'AMX500', 180, '💊', 'approved', 'City Medicine Store', 60, 'citymedicinestore'),
('Moxikind', 'AMX500', 120, '💊', 'approved', 'Bilal Pharmacy', 85, 'bilalpharmacy'),
('Amoxicillin', 'AMX500', 90, '💊', 'approved', 'City Medicine Store', 100, 'citymedicinestore'),
('Novamox', 'AMX500', 150, '💊', 'approved', 'Bilal Pharmacy', 75, 'bilalpharmacy'),

-- Formula AZT250 (Azithromycin-based) - 4 medicines
('Azitma', 'AZT250', 300, '💊', 'approved', 'Bilal Pharmacy', 50, 'bilalpharmacy'),
('Zithromax', 'AZT250', 450, '💊', 'approved', 'City Medicine Store', 40, 'citymedicinestore'),
('Azithromycin', 'AZT250', 220, '💊', 'approved', 'Bilal Pharmacy', 65, 'bilalpharmacy'),
('Azomax', 'AZT250', 280, '💊', 'approved', 'City Medicine Store', 55, 'citymedicinestore'),

-- Formula OMZ20 (Omeprazole-based) - 3 medicines
('Omez', 'OMZ20', 75, '💊', 'approved', 'Bilal Pharmacy', 130, 'bilalpharmacy'),
('Omeprazole', 'OMZ20', 50, '💊', 'approved', 'City Medicine Store', 160, 'citymedicinestore'),
('Losec', 'OMZ20', 200, '💊', 'approved', 'Bilal Pharmacy', 45, 'bilalpharmacy'),

-- Formula CET10 (Cetirizine-based) - 4 medicines
('Zyrtec', 'CET10', 120, '💊', 'approved', 'City Medicine Store', 95, 'citymedicinestore'),
('Alerid', 'CET10', 85, '💊', 'approved', 'Bilal Pharmacy', 110, 'bilalpharmacy'),
('Cetirizine', 'CET10', 60, '💊', 'approved', 'City Medicine Store', 140, 'citymedicinestore'),
('Alerzet', 'CET10', 70, '💊', 'approved', 'Bilal Pharmacy', 125, 'bilalpharmacy'),

-- Formula MET500 (Metformin-based) - 3 medicines
('Glucophage', 'MET500', 95, '💊', 'approved', 'Bilal Pharmacy', 80, 'bilalpharmacy'),
('Metformin', 'MET500', 45, '💊', 'approved', 'City Medicine Store', 120, 'citymedicinestore'),
('Glycomet', 'MET500', 65, '💊', 'approved', 'Bilal Pharmacy', 90, 'bilalpharmacy'),

-- Formula ATV10 (Atorvastatin-based) - 3 medicines
('Lipitor', 'ATV10', 350, '💊', 'approved', 'City Medicine Store', 55, 'citymedicinestore'),
('Atorva', 'ATV10', 180, '💊', 'approved', 'Bilal Pharmacy', 70, 'bilalpharmacy'),
('Atorvastatin', 'ATV10', 120, '💊', 'approved', 'City Medicine Store', 85, 'citymedicinestore'),

-- Formula AML5 (Amlodipine-based) - 3 medicines
('Norvasc', 'AML5', 150, '💊', 'approved', 'Bilal Pharmacy', 60, 'bilalpharmacy'),
('Amlodipine', 'AML5', 55, '💊', 'approved', 'City Medicine Store', 100, 'citymedicinestore'),
('Amlovas', 'AML5', 75, '💊', 'approved', 'Bilal Pharmacy', 80, 'bilalpharmacy'),

-- Formula LOS50 (Losartan-based) - 3 medicines
('Cozaar', 'LOS50', 180, '💊', 'approved', 'City Medicine Store', 50, 'citymedicinestore'),
('Losar', 'LOS50', 95, '💊', 'approved', 'Bilal Pharmacy', 75, 'bilalpharmacy'),
('Losartan', 'LOS50', 65, '💊', 'approved', 'City Medicine Store', 90, 'citymedicinestore'),

-- Formula RAN150 (Ranitidine-based) - 3 medicines
('Zantac', 'RAN150', 85, '💊', 'approved', 'Bilal Pharmacy', 95, 'bilalpharmacy'),
('Rantac', 'RAN150', 55, '💊', 'approved', 'City Medicine Store', 110, 'citymedicinestore'),
('Ranitidine', 'RAN150', 40, '💊', 'approved', 'Bilal Pharmacy', 130, 'bilalpharmacy'),

-- Formula VIT-C (Vitamin C) - 3 medicines
('Redoxon', 'VIT-C', 120, '💊', 'approved', 'City Medicine Store', 200, 'citymedicinestore'),
('Celin', 'VIT-C', 80, '💊', 'approved', 'Bilal Pharmacy', 180, 'bilalpharmacy'),
('Vitamin C', 'VIT-C', 50, '💊', 'approved', 'City Medicine Store', 250, 'citymedicinestore'),

-- Formula CAL-D (Calcium + Vitamin D) - 2 medicines
('Calcium D3', 'CAL-D', 150, '💊', 'approved', 'Bilal Pharmacy', 70, 'bilalpharmacy'),
('Osteocare', 'CAL-D', 220, '💊', 'approved', 'City Medicine Store', 55, 'citymedicinestore'),

-- Formula OMP20 (Pantoprazole - different from Omeprazole)
('Pantop', 'OMP20', 90, '💊', 'approved', 'Bilal Pharmacy', 85, 'bilalpharmacy'),
('Pantoprazole', 'OMP20', 65, '💊', 'approved', 'City Medicine Store', 95, 'citymedicinestore'),

-- Formula LOR10 (Loratadine)
('Clarityne', 'LOR10', 95, '💊', 'approved', 'City Medicine Store', 88, 'citymedicinestore'),
('Loratadine', 'LOR10', 55, '💊', 'approved', 'Bilal Pharmacy', 105, 'bilalpharmacy');
