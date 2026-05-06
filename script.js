const products = {
    'dog_1': { name: '經典針織毛衣', price: 'NT$ 1,280', img: 'assets/dog_1.png', desc: '選用頂級羊毛混紡材質，親膚透氣且保暖。經典的麻花編織設計，展現優雅的英倫風格。' },
    'dog_2': { name: '機能型防水雨衣', price: 'NT$ 1,480', img: 'assets/dog_2.png', desc: '採用高密度防水面料，搭配反光條設計，確保雨天散步的安全與舒適。輕便易收納，是梅雨季節的必備單品。' },
    'dog_3': { name: '優雅領結西裝組', price: 'NT$ 1,980', img: 'assets/dog_3.png', desc: '專為正式場合設計，柔軟的西裝布料搭配精緻的小領結，讓您的愛犬瞬間成為全場焦點。' },
    'dog_4': { name: '雲朵舒眠居家服', price: 'NT$ 880', img: 'assets/dog_4.png', desc: '超細纖維刷毛材質，觸感如雲朵般柔軟。彈性剪裁，讓狗狗在睡覺或在家放鬆時都能感到極致舒適。' },
    'cat_1': { name: '時尚迷你小帽', price: 'NT$ 580', img: 'assets/cat_1.png', desc: '精緻的手工編織小帽，輕巧無負擔。適合拍照攝影或參加寵物聚會，增添無限萌度。' },
    'cat_2': { name: '夏季碎花連身裙', price: 'NT$ 980', img: 'assets/cat_2.png', desc: '輕盈的雪紡材質搭配甜美的碎花圖案，腰部鬆緊設計，適合活潑愛動的小貓。' },
    'cat_3': { name: '北歐風保暖連帽衫', price: 'NT$ 1,180', img: 'assets/cat_3.png', desc: '厚實的棉質內刷毛，保暖效果極佳。北歐風格幾何圖案設計，時尚又不失溫馨。' },
    'cat_4': { name: '奢華珍珠領結項圈', price: 'NT$ 780', img: 'assets/cat_4.png', desc: '選用高品質仿真珍珠，搭配絲滑緞面領結。可調節設計，適合各種頸圍的毛孩。' },
    'acc_1': { name: '時尚寵物墨鏡', price: 'NT$ 450', img: 'assets/acc_1.png', desc: 'UV400 防護鏡片，保護寵物眼睛免受陽光傷害。彈性束帶設計，穩固不易掉落。' },
    'acc_2': { name: '派對亮粉生日帽', price: 'NT$ 380', img: 'assets/acc_2.png', desc: '閃閃發光的亮粉設計，搭配蓬鬆的裝飾球。讓慶生會的照片更加出色奪目。' },
    'acc_3': { name: '夏日涼感領巾', price: 'NT$ 520', img: 'assets/acc_3.png', desc: '專利涼感面料，只需浸水擰乾即可維持長效清涼，預防寵物中暑。' },
    'leash_1': { name: '手工真皮牽繩', price: 'NT$ 1,580', img: 'assets/leash_1.png', desc: '採用頂級植鞣皮革，隨著使用時間會呈現迷人的光澤。手工縫製，堅韌耐拉。' },
    'leash_2': { name: '夜間反光安全胸背帶', price: 'NT$ 1,280', img: 'assets/leash_2.png', desc: '3M 反光材料大面積覆蓋，提升夜間能見度。Y型減壓設計，保護氣管不壓迫。' },
    'leash_3': { name: '人體工學自動伸縮牽繩', price: 'NT$ 980', img: 'assets/leash_3.png', desc: '5公尺長度自由切換，防纏繞設計。手把符合人體工學，握感舒適不費力。' },
    'seasonal_1': { name: '聖誕狂歡套裝', price: 'NT$ 1,880', img: 'assets/seasonal_1.png', desc: '包含了聖誕帽與紅綠配色披肩，柔軟的絨毛材質，充滿濃厚的節慶氣氛。' },
    'seasonal_2': { name: '萬聖節搞怪服', price: 'NT$ 1,680', img: 'assets/seasonal_2.png', desc: '趣味的南瓜造型或小惡魔翅膀（隨機發貨），讓毛孩在不給糖就搗蛋的夜晚帥氣登場。' }
};

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const product = products[id];

    if (product) {
        document.getElementById('p-name').innerText = product.name;
        document.getElementById('p-price').innerText = product.price;
        document.getElementById('p-img').src = product.img;
        document.getElementById('p-desc').innerText = product.desc;
        document.title = `${product.name} | Pawshion`;
    } else {
        // Handle error or redirect
        if (document.getElementById('product-detail-container')) {
             document.getElementById('product-detail-container').innerHTML = '<h2>產品未找到</h2><a href="index.html">返回首頁</a>';
        }
    }
});
