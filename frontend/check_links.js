
import https from 'https';

const urls = [
    "https://shopblissfulbeauty.com/cdn/shop/files/DSC09327.jpg?v=1757433558",
    "https://shopblissfulbeauty.com/cdn/shop/files/16_4baada09-1de9-4a47-afe0-e1f671b3dd43.jpg?v=1738904197",
    "https://shopblissfulbeauty.com/cdn/shop/files/24_bf5459f5-d450-4ed1-8eaa-c2562452826c.jpg?v=1738904114",
    "https://shopblissfulbeauty.com/cdn/shop/files/8_09622dbd-e353-46a3-8adc-11e0676b8d11.jpg?v=1738904131",
    "https://shopblissfulbeauty.com/cdn/shop/files/44.png?v=1744177341",
    "https://shopblissfulbeauty.com/cdn/shop/files/17_4b34f309-ec5c-4872-9c5a-cfec44253df0.jpg?v=1738904166",
    "https://shopblissfulbeauty.com/cdn/shop/files/11_1e20a413-604b-4947-82ab-b2505096eed9.jpg?v=1738904100",
    "https://shopblissfulbeauty.com/cdn/shop/files/36.png?v=1759140557",
    "https://shopblissfulbeauty.com/cdn/shop/files/TeenageSkincareBundle_d423fd86-fc68-4829-ae67-7e90a22441d2.png?v=1738904140",
    "https://shopblissfulbeauty.com/cdn/shop/files/barrier_916b7f93-3a24-4a0c-9084-bc58e8e70dc5.png?v=1738904187",
    "https://shopblissfulbeauty.com/cdn/shop/files/Bright_GlowingSkinBundle_23678226-5747-413a-a24c-36ceefcdcec5.png?v=1738904154",
    "https://shopblissfulbeauty.com/cdn/shop/files/AM_skincare_Oily_skin.jpg?v=1748250888",
    "https://shopblissfulbeauty.com/cdn/shop/files/AMskincaredrysensitiveskin_9dd5e3dc-38a1-4a96-8fb5-7ae945e3a65a.jpg?v=1738904170",
    "https://shopblissfulbeauty.com/cdn/shop/files/Hydrated_and_Plump_Skin_Bundle_9a140e0a-39ac-428a-bc24-c66bc2d2fb63.jpg?v=1738904151",
    "https://shopblissfulbeauty.com/cdn/shop/files/AntiAgingBundle.png",
    "https://shopblissfulbeauty.com/cdn/shop/files/22_54443bb2-261d-441a-9cde-6f0d2bf64ad5.jpg?v=1738904108",
    "https://shopblissfulbeauty.com/cdn/shop/files/DSC04942_3a73af53-27ee-4329-980e-d377c9719fd7.jpg?v=1738904184",
    "https://shopblissfulbeauty.com/cdn/shop/files/DSC04802_3aa831e0-77a6-4f10-9d59-0861fa4f4c83.jpg?v=1738904160",
    "https://shopblissfulbeauty.com/cdn/shop/files/1_8c0aca4d-6d91-457f-990a-6755f3f9fc17.jpg?v=1738904190",
    "https://shopblissfulbeauty.com/cdn/shop/files/26.png?v=1736225073"
];

const checkUrl = (url) => {
    return new Promise((resolve) => {
        const options = {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                'Referer': 'http://localhost:5173/',
                'Origin': 'http://localhost:5173'
            }
        };

        https.get(url, options, (res) => {
            resolve({ url, status: res.statusCode });
        }).on('error', (e) => {
            resolve({ url, status: 'Error: ' + e.message });
        });
    });
};

(async () => {
    console.log('Checking URLs...');
    const results = await Promise.all(urls.map(checkUrl));
    results.forEach(r => {
        console.log(`${r.status}: ${r.url}`);
    });
})();
