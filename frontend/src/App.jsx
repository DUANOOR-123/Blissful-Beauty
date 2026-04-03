import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import ShopCategory from './pages/ShopCategory';
import ProductDetail from './pages/ProductDetail';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import MainLayout from './components/MainLayout';
import BundleDetail from './pages/BundleDetail';
import ScrollToTop from './components/ScrollToTop';
import About from './pages/About';
import Contact from './pages/Contact';

import ShopAll from './pages/ShopAll';

/**
 * App Component
 * 
 * Sets up the main routing for the application.
 * - / : Signup Page (Default entry per existing flow)
 * - /login : Login Page
 * - /home : Storefront Homepage (Wrapped in MainLayout)
 * 
 * Note: Add more routes under MainLayout as pages are converted.
 */
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Auth Routes (Standalone) */}
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes (Standalone) */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* content Routes (Wrapped in Layout) */}
        <Route element={<MainLayout />}>
          <Route path="/home" element={<Home />} />


          {/* Category Routes - Reusing ShopCategory */}
          {/* ShopAll - Using Static Component */}
          <Route path="/shopall" element={<ShopAll />} />

          <Route path="/serums" element={<ShopCategory category="Serum" />} />
          <Route path="/toners" element={<ShopCategory category="Toner" />} />
          <Route path="/mosturisers" element={<ShopCategory category="Moisturiser" />} />
          <Route path="/cleansers" element={<ShopCategory category="Cleanser" />} />
          <Route path="/sunscreens" element={<ShopCategory category="Sunscreen" />} />
          <Route path="/bundles" element={<ShopCategory category="Bundle" />} />
          <Route path="/cart" element={<Cart />} />

          {/* Product & Bundle Routes (Mapped to BundleDetail for Consistency) */}

          {/* 1. Acne Fighting Bundle */}
          <Route path="/acnefightingbundle" element={<BundleDetail
            title="Acne Fighting Bundle"
            price="4,000"
            salePrice="3,400"
            description="The ultimate bundle to fight acne and clear your skin. Includes focused treatments for active breakouts."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/TeenageSkincareBundle_d423fd86-fc68-4829-ae67-7e90a22441d2.png?v=1738904140"]}
          />} />

          {/* 2. Acne Serum */}
          <Route path="/acneserum" element={<BundleDetail
            title="Acne Serum"
            price="2,200"
            salePrice={null}
            description="Tackle stubborn acne, clear blackheads, and refine your pores with our powerful Acne Serum. Created with 1.5% Salicylic Acid, Glycolic Acid, and Niacinamide."
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/16_4baada09-1de9-4a47-afe0-e1f671b3dd43.jpg?v=1738904197",
              "https://shopblissfulbeauty.com/cdn/shop/files/12_45d33b18-1d6b-4a82-8874-9831d481cf58.png?v=1738904197",
              "https://shopblissfulbeauty.com/cdn/shop/files/13_0e064ecf-16cf-4115-b582-5f2d078d1289.png?v=1738904197",
              "https://shopblissfulbeauty.com/cdn/shop/files/15_f164d236-3564-4118-b717-5e58441a86d6.png?v=1738904197"
            ]}
          />} />

          {/* 3. AM Oily Bundle */}
          <Route path="/amoilybundle" element={<BundleDetail
            title="AM Skincare Bundle (Oily)"
            price="11050.00"
            salePrice="6460.00"
            description="Complete AM Skincare routine for oily skin."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/AM_skincare_Oily_skin.jpg?v=1748250888"]}
          />} />

          {/* 4. AM Dry/Sensitive Bundle */}
          <Route path="/amdrysensitiveskinbundle" element={<BundleDetail
            title="AM Skincare Bundle (Dry & Sensitive)"
            price="11000.00"
            salePrice="9350.00"
            description="Specialized AM care for dry and sensitive skin."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/AMskincaredrysensitiveskin_9dd5e3dc-38a1-4a96-8fb5-7ae945e3a65a.jpg?v=1738904170"]}
          />} />

          {/* 5. Anti Aging Bundle */}
          <Route path="/antiagingbundle" element={<BundleDetail
            title="Anti Aging Bundle"
            price="4900.00"
            salePrice="4165.00"
            description="Fight signs of aging with our curated bundle."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/AntiAgingBundle.png"]}
          />} />

          {/* 6. Barrier Repair Bundle */}
          <Route path="/barrierrepairbundle" element={<BundleDetail
            title="Barrier Repair Bundle"
            price="7250.00"
            salePrice="6162.50"
            description="The ultimate Barrier Repair Bundle to restore your skin's natural health and glow."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/barrier_916b7f93-3a24-4a0c-9084-bc58e8e70dc5.png?v=1738904187"]}
          />} />

          {/* 7. Bright Skin Bundle */}
          <Route path="/brightskinbundle" element={<BundleDetail
            title="Bright and Glowing Skin Bundle"
            price="4000.00"
            salePrice="3400.00"
            description="Achieve radiant skin with our Bright and Glowing Skin Bundle."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/Bright_GlowingSkinBundle_23678226-5747-413a-a24c-36ceefcdcec5.png?v=1738904154"]}
          />} />





          {/* 10. Glass Skin Bundle */}
          <Route path="/glassskinbundle" element={<BundleDetail
            title="Glass Skin Bundle"
            price="8,000.00"
            salePrice="6,800.00"
            description="Achieve the coveted Glass Skin look with our specially curated bundle for radiant, glowing skin. Perfect for achieving a luminous, translucent finish."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/Bright_GlowingSkinBundle_23678226-5747-413a-a24c-36ceefcdcec5.png?v=1738904154"]}
          />} />



          {/* 12. Hydrated and Plump Skin Bundle */}
          <Route path="/hydrateskinbundle" element={<BundleDetail
            title="Hydrated and Plump Skin Bundle"
            price="7,600.00"
            salePrice="6,460.00"
            description="Get that plump, hydrated look instantly."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/Hydrated_and_Plump_Skin_Bundle_9a140e0a-39ac-428a-bc24-c66bc2d2fb63.jpg?v=1738904151"]}
          />} />

          {/* 13. Hydrating Cleanser */}
          <Route path="/hydratingcleanser" element={<BundleDetail
            title="Hydrating Cleanser"
            price="1550.00"
            salePrice="1550.00"
            description="Cleanse without stripping moisture."
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/11_1e20a413-604b-4947-82ab-b2505096eed9.jpg?v=1738904100",
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC04507_54834572-2cff-4a80-9233-4ffffe08551c.jpg?v=1738904100"
            ]}
          />} />

          {/* 14. Melt Away Cleansing Oil */}
          <Route path="/meltawaycleansingoil" element={<BundleDetail
            title="Melt Away Cleansing Oil"
            price="2650.00"
            salePrice="2650.00"
            description="Melt away makeup and impurities."
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/36.png?v=1759140557",
              "https://shopblissfulbeauty.com/cdn/shop/files/38_b8856340-6e42-456c-bb84-62b2fa4ad9ae.png?v=1759140557"
            ]}
          />} />

          {/* 15. Multi Peptide Serum */}
          <Route path="/multipeptideserum" element={<BundleDetail
            title="Multi Peptide Centella Serum"
            price="2450.00"
            salePrice="2450.00"
            description="Advanced peptide formula for skin rejuvenation."
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/8_09622dbd-e353-46a3-8adc-11e0676b8d11.jpg?v=1738904131",
              "https://shopblissfulbeauty.com/cdn/shop/files/7_97e56dea-8024-4d9b-bb83-6809a3c588e3.jpg?v=1738904131"
            ]}
          />} />

          {/* 16. Teenage Skincare Bundle */}
          <Route path="/teenageskincarebundle" element={<BundleDetail
            title="Teenage Skincare Bundle"
            price="4550.00"
            salePrice="3867.50"
            description="Gentle yet effective skincare for teens."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/TeenageSkincareBundle_d423fd86-fc68-4829-ae67-7e90a22441d2.png?v=1738904140"]}
          />} />

          {/* 17. Thermal Spring Water */}
          <Route path="/thermalspringwater" element={<BundleDetail
            title="Thermal Spring Water Spray"
            price="1850.00"
            salePrice="1850.00"
            description="Refreshing and soothing antioxidant water."
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC04942_3a73af53-27ee-4329-980e-d377c9719fd7.jpg?v=1738904184",
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC04943_99b13499-ba54-4577-8e58-267c0abd8895.jpg?v=1738904184"
            ]}
          />} />

          {/* 18. Tinted Sunscreen */}
          <Route path="/tintedsunscreen" element={<BundleDetail
            title="Tinted Sunscreen"
            price="1850.00"
            salePrice="1850.00"
            description="Protect and perfect with our Tinted Sunscreen."
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC04802_3aa831e0-77a6-4f10-9d59-0861fa4f4c83.jpg?v=1738904160",
              "https://shopblissfulbeauty.com/cdn/shop/files/12_063b00dc-76c6-44f8-9fe5-757aaf062bf8.jpg?v=1738904160"
            ]}
          />} />

          {/* 19. Water Cream */}
          <Route path="/watercream" element={<BundleDetail
            title="Water Cream"
            price="1450.00"
            salePrice="1450.00"
            description="Lightweight hydration without the grease."
            images={["https://shopblissfulbeauty.com/cdn/shop/files/1_8c0aca4d-6d91-457f-990a-6755f3f9fc17.jpg?v=1738904190"]}
          />} />

          {/* Product Detail */}
          <Route path="/product/:id" element={<ProductDetail />} />

          {/* Static Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />


          <Route path="/aha-bha-toner" element={<BundleDetail
            title="Glow Toner (AHA/BHA Toner)"
            price="1,950.00"
            salePrice={null}
            images={["https://shopblissfulbeauty.com/cdn/shop/files/44.png?v=1744177341", "https://shopblissfulbeauty.com/cdn/shop/files/39.png?v=1744177341"]}
            description="Exfoliating toner for clearer, brighter skin. Reveals a radiant glow."
          />} />
          <Route path="/barrierrepaircleanser" element={<BundleDetail
            title="Barrier Repair Cleanser"
            price="1,750.00"
            salePrice={null}
            images={["https://shopblissfulbeauty.com/cdn/shop/files/17_4b34f309-ec5c-4872-9c5a-cfec44253df0.jpg?v=1738904166"]}
            description="Gentle cleanser that protects and restores the skin barrier."
          />} />
          <Route path="/barrierrepairmosturiser" element={<BundleDetail
            title="Barrier Repair Moisturiser"
            price="1,200.00"
            salePrice={null}
            images={["https://shopblissfulbeauty.com/cdn/shop/files/22_54443bb2-261d-441a-9cde-6f0d2bf64ad5.jpg?v=1738904108"]}
            description="Deeply hydrating moisturiser for dry and damaged skin."
          />} />
          <Route path="/vitamincserum" element={<BundleDetail
            title="Vitamin C Serum"
            price="2,200"
            salePrice={null}
            images={["https://shopblissfulbeauty.com/cdn/shop/files/26.png?v=1736225073"]}
            description="Powerful antioxidant serum for brightening and evening skin tone. Enriched with Vitamin E and Ferulic Acid."
          />} />

          {/* NEWLY ADDED ROUTES */}
          <Route path="/brighteningserum" element={<BundleDetail
            title="Brightening Serum - Vitamin C"
            price="2,200"
            salePrice={null}
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/24_bf5459f5-d450-4ed1-8eaa-c2562452826c.jpg?v=1738904114",
              "https://shopblissfulbeauty.com/cdn/shop/files/25_712de78f-0567-4b57-a28e-00e7c38e6fc7.jpg?v=1738904114"
            ]}
            description="15% Vitamin C Brightening Serum. This powerful antioxidant serum fights free radicals, reduces inflammation, and evens out your complexion."
          />} />
          <Route path="/complexioncorrectingserum" element={<BundleDetail
            title="Complexion Correcting Serum"
            price="2,200"
            salePrice={null}
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC09327.jpg?v=1757433558",
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC09560.jpg?v=1757433558"
            ]}
            description="Corrects uneven complexion and dark spots. Reveals a brighter, more uniform skin tone."
          />} />
          <Route path="/hyalaunoricacid" element={<BundleDetail
            title="Hyaluronic Acid"
            price="2,200"
            salePrice={null}
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/30_15049672-d38e-40e2-85b7-909bedda7fea.jpg?v=1738904121",
              "https://shopblissfulbeauty.com/cdn/shop/files/31_b7e2e3a7-f9d1-48b8-b581-54500dbe3f26.jpg?v=1738904121"
            ]}
            description="Intense hydration with Hyaluronic Acid. Deeply moisturises skin for a plump and healthy look."
          />} />

          <Route path="/brighteningfacewash" element={<BundleDetail
            title="Brightening Facewash"
            price="1,550.00"
            salePrice={null}
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/11_1e20a413-604b-4947-82ab-b2505096eed9.jpg?v=1738904100",
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC04507_54834572-2cff-4a80-9233-4ffffe08551c.jpg?v=1738904100"
            ]}
            description="Reveal a brighter, more even complexion with our Brightening Facewash. Gently cleanses while targeting dark spots and dullness."
          />} />

          {/* Glow Toner */}
          <Route path="/glowtoner" element={<BundleDetail
            title="Glow Toner (AHA/BHA Toner)"
            price="1,950.00"
            salePrice={null}
            images={["https://shopblissfulbeauty.com/cdn/shop/files/44.png?v=1744177341", "https://shopblissfulbeauty.com/cdn/shop/files/39.png?v=1744177341"]}
            description="Brightening toner for a radiant, glowing complexion. Reveals smoother, clearer skin."
          />} />

          {/* Depigmentation Serum */}
          <Route path="/depigmentationserum" element={<BundleDetail
            title="Depigmentation Serum"
            price="2,200"
            salePrice={null}
            images={[
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC09327.jpg?v=1757433558",
              "https://shopblissfulbeauty.com/cdn/shop/files/DSC09560.jpg?v=1757433558"
            ]}
            description="Powerful serum to target dark spots and hyperpigmentation. Fast absorbing and non-sticky formula designed to even out skin tone."
          />} />

          {/* Skin Concern Routes - Map to ShopCategory with appropriate keyword */}
          <Route path="/dehydration-dryness" element={<ShopCategory concern="Dehydration & Dryness" />} />
          <Route path="/dullness-uneventone" element={<ShopCategory concern="Dullness & Uneven Tone" />} />
          <Route path="/breakouts-acne" element={<ShopCategory concern="Breakouts & Acne" />} />
          <Route path="/texture-pores" element={<ShopCategory concern="Texture, Pores & Oily Skin" />} />
          <Route path="/darkspot-discoloration" element={<ShopCategory concern="Dark Spots & Discoloration" />} />
          <Route path="/healthy-aging" element={<ShopCategory concern="Healthy Aging" />} />
          <Route path="/makeup-removing" element={<ShopCategory concern="Makeup Removing & Deep Cleaning" />} />
          <Route path="/sun-protection" element={<ShopCategory concern="Sun Protection" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
