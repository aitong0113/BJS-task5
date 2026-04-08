// ========================================
// 第五週作業：電商資料處理系統
// ========================================

// ========== 提供的資料結構 ==========

// 產品資料
const products = [
  { id: 'prod-1', title: '經典白T', category: '衣服', origin_price: 500, price: 399, images: 'https://example.com/t1.jpg' },
  { id: 'prod-2', title: '牛仔褲', category: '褲子', origin_price: 1200, price: 899, images: 'https://example.com/p1.jpg' },
  { id: 'prod-3', title: '帆布鞋', category: '鞋子', origin_price: 1800, price: 1299, images: 'https://example.com/s1.jpg' },
  { id: 'prod-4', title: '棒球帽', category: '配件', origin_price: 350, price: 299, images: 'https://example.com/h1.jpg' },
  { id: 'prod-5', title: '運動外套', category: '衣服', origin_price: 2000, price: 1599, images: 'https://example.com/j1.jpg' }
];

// 購物車資料
const carts = [
  { id: 'cart-1', product: products[0], quantity: 2 },
  { id: 'cart-2', product: products[2], quantity: 1 },
  { id: 'cart-3', product: products[4], quantity: 1 }
];

// 訂單資料
const orders = [
  {
    id: 'order-1',
    createdAt: 1704067200, // Unix timestamp
    paid: false,
    total: 2097,
    user: { name: '王小明', tel: '0912345678', email: 'ming@example.com', address: '台北市信義區', payment: 'ATM' },
    products: [
      { ...products[0], quantity: 2 },
      { ...products[2], quantity: 1 }
    ]
  },
  {
    id: 'order-2',
    createdAt: 1704153600,
    paid: true,
    total: 899,
    user: { name: '李小華', tel: '0923456789', email: 'hua@example.com', address: '台中市西區', payment: 'Credit Card' },
    products: [
      { ...products[1], quantity: 1 }
    ]
  }
];

// ========================================
// 任務一：產品查詢模組 (基礎)
// ========================================

/**
 * 1. 根據 ID 查詢產品
 * @param {Array} products - 產品陣列
 * @param {string} productId - 產品 ID
 * @returns {Object|null} - 回傳產品物件，找不到回傳 null
 */
function getProductById(products, productId) {
  // 請實作此函式
  // 一個 ID = 只會對應一筆資料，所以回傳一個物件 ➡️ 用 find() 方法
  return products.find(product => product.id === productId) || null; // 如果找不到，回傳 null
}

/**
 * 2. 根據分類篩選產品
 * @param {Array} products - 產品陣列
 * @param {string} category - 分類名稱
 * @returns {Array} - 回傳符合分類的產品陣列，若 category 為 '全部' 則回傳全部產品
 */
function getProductsByCategory(products, category) {
  // 請實作此函式
  if (category === '全部') {
    return products; // 回傳全部產品
  }else{
    return products.filter(product => product.category === category); // 回傳符合分類的產品陣列
  }
}

/**
 * 3. 計算產品折扣率
 * @param {Object} product - 產品物件
 * @returns {string} - 回傳折扣百分比，例如 '8折' 或 '79折'
 * 計算方式：Math.round((price / origin_price) * 100) / 10
 */
function getDiscountRate(product) {
  // 請實作此函式
  const discount = Math.round((product.price / product.origin_price) * 100) / 10;
  //round() 方法會將數字四捨五入到最接近的整數，然後再除以 10 就可以得到折扣率的數字部分
  return `${discount}折`;
}

/**
 * 4. 取得所有產品分類（不重複）
 * @param {Array} products - 產品陣列
 * @returns {Array} - 回傳分類陣列，例如 ['衣服', '褲子', '鞋子', '配件']
 */
function getAllCategories(products) {
  // 請實作此函式
  const cateagories = products.map(product => product.category); 
  // 先用 map() 取出所有產品的 category
  return [...new Set(cateagories)]; // 用 Set 去除重複的分類，然後再轉回陣列
  // Set 是一種資料結構，裡面的值都是唯一的，當你把陣列轉成 Set 時，重複的值會被自動去除，最後再用展開運算子 ... 把 Set 轉回陣列就可以得到不重複的分類陣列
}

// ========================================
// 任務二：購物車計算模組 (中階)
// ========================================

/**
 * 1. 計算購物車原價總金額
 * @param {Array} carts - 購物車陣列
 * @returns {number} - 回傳數字（原價 × 數量 的總和） 
 * //計算總和用 reduce() 方法，原價用 product.origin_price，數量用 quantity
 */
function calculateCartOriginalTotal(carts) {
  // 請實作此函式 
 return carts.reduce((total, cart) => total + cart.product.origin_price * cart.quantity, 0);
 //從初始值 0 開始，對 carts 陣列中的每個 cart 項目進行累加，累加的值是 cart.product.origin_price 乘以 cart.quantity，最後回傳總金額
}

/**
 * 2. 計算購物車售價總金額
 * @param {Array} carts - 購物車陣列
 * @returns {number} - 回傳數字（售價 × 數量 的總和）
 */
function calculateCartTotal(carts) {
  // 請實作此函式
  return carts.reduce((total, cart) => total + cart.product.price * cart.quantity, 0);
}

/**
 * 3. 計算總共省下多少錢
 * @param {Array} carts - 購物車陣列
 * @returns {number} - 回傳原價總金額 - 售價總金額
 */
function calculateSavings(carts) {
  // 請實作此函式
  return calculateCartOriginalTotal(carts) - calculateCartTotal(carts);
  //直接呼叫前面兩個函式來計算原價總金額和售價總金額，然後相減得到省下的金額
}

/**
 * 4. 計算購物車商品總數量
 * @param {Array} carts - 購物車陣列
 * @returns {number} - 回傳所有商品的 quantity 總和
 */
function calculateCartItemCount(carts) {
  // 請實作此函式
  return carts.reduce((total, cart) => total + cart.quantity, 0);
  //從初始值 0 開始，對 carts 陣列中的每個 cart 項目進行累加，累加的值是 cart.quantity，最後回傳商品總數量
}

/**
 * 5. 檢查產品是否已在購物車中 ➡️ 檢查是否存在 用 some() 方法
 * @param {Array} carts - 購物車陣列
 * @param {string} productId - 產品 ID
 * @returns {boolean} - 回傳 true 或 false
 */
function isProductInCart(carts, productId) {
  // 請實作此函式
  return carts.some(cart => cart.product.id === productId);
  //使用 some() 方法來檢查 carts 陣列中是否有任何一個 cart 項目的 product.id 等於傳入的 productId，如果有找到符合條件的項目，some() 就會回傳 true，否則回傳 false
}

// ========================================
// 任務三：購物車操作模組 (進階)
// ========================================

/**
 * 1. 新增商品到購物車
 * @param {Array} carts - 購物車陣列
 * @param {Object} product - 產品物件
 * @param {number} quantity - 數量
 * @returns {Array} - 回傳新的購物車陣列（不要修改原陣列）
 * 如果產品已存在，合併數量；如果不存在，新增一筆
 */
function addToCart(carts, product, quantity) {
  // 請實作此函式
  // 1️⃣ 先找 → find
  const existingCart = carts.find(cart => cart.product.id === product.id);
  // 2️⃣ 再決定 → map 或 新增
  if (existingCart){
    return carts.map(cart => { // 用 map() 方法來創建一個新的陣列，對 carts 陣列中的每個 cart 項目進行處理
      if (cart.product.id === product.id) { // 如果卡片裡產品id＝傳入的id，表示是已存在的產品，就要更新數量
        return { ...cart, quantity: cart.quantity + quantity }; // 合併數量
      }
      return cart; // 其他項目保持不變
    });
  } else { // 如果產品不存在，新增一筆
    return [...carts, { product, quantity }];// 用展開運算子 ... 把原本的 carts 陣列展開，然後再加上一個新的物件 { product, quantity }，這樣就可以不修改原陣列，得到一個新的購物車陣列，包含了新增的產品和數量
  }
}

/**
 * 2. 更新購物車商品數量
 * @param {Array} carts - 購物車陣列
 * @param {string} cartId - 購物車項目 ID
 * @param {number} newQuantity - 新數量
 * @returns {Array} - 回傳新的購物車陣列，如果 newQuantity <= 0，移除該商品
 */
function updateCartItemQuantity(carts, cartId, newQuantity) {
  // 請實作此函式
  if(newQuantity <= 0){
    return carts.filter(cart => cart.id !== cartId); // 用 filter() 方法來創建一個新的陣列，過濾掉 cart.id 等於傳入的 cartId 的項目，這樣就可以移除該商品
  }else{
    return carts.map(cart => { // 用 map() 方法來創建一個新的陣列，對 carts 陣列中的每個 cart 項目進行處理
      if(cart.id === cartId){ // 如果卡片裡的 id＝傳入的 cartId，表示是要更新數量的商品，就要更新數量
        return { ...cart, quantity: newQuantity }; // 用展開運算子 ... 把原本的 cart 物件展開，然後再更新 quantity 屬性的值為 newQuantity，這樣就可以得到一個新的購物車陣列，包含了更新數量的商品
      }
      return cart; // 其他項目保持不變
    });
  }
}

/**
 * 3. 從購物車移除商品
 * @param {Array} carts - 購物車陣列
 * @param {string} cartId - 購物車項目 ID
 * @returns {Array} - 回傳移除後的新購物車陣列
 */
function removeFromCart(carts, cartId) {
  // 請實作此函式
  return carts.filter(cart => cart.id !== cartId); // 用 filter() 方法來創建一個新的陣列，過濾掉 cart.id 等於傳入的 cartId 的項目，這樣就可以移除該商品
}

/**
 * 4. 清空購物車
 * @returns {Array} - 回傳空陣列
 */
function clearCart() {
  // 請實作此函式
  return []; // 回傳一個空陣列，表示清空購物車
}

// ========================================
// 任務四：訂單統計模組 (挑戰)
// ========================================

/**
 * 1. 計算訂單總營收
 * @param {Array} orders - 訂單陣列
 * @returns {number} - 只計算已付款 (paid: true) 的訂單
 */
function calculateTotalRevenue(orders) {
  // 請實作此函式
  return orders.reduce((total, orders) => {
    if (orders.paid){
      return total + orders.total; // 從初始值 0 開始，對 orders 陣列中的每個 order 項目進行累加，如果 order 的 paid 屬性為 true，就把 order 的 total 屬性加到 total 上，最後回傳總營收
    }
    return total; // 如果 order 的 paid 屬性為 false，則不加到 total 上，直接回傳 total
  }, 0);
}


/**
 * 2. 篩選訂單狀態
 * @param {Array} orders - 訂單陣列
 * @param {boolean} isPaid - true 回傳已付款訂單，false 回傳未付款訂單
 * @returns {Array} - 回傳篩選後的訂單陣列
 */
function filterOrdersByStatus(orders, isPaid) {
  // 請實作此函式
  return orders.filter(order => order.paid === isPaid);
  // 用 filter() 方法來創建一個新的陣列，只留下「paid 跟 isPaid 一樣的」訂單，過濾掉 order.paid 不等於傳入的 isPaid 的項目，這樣就可以得到篩選後的訂單陣列（filter 裡面寫的是「我要的」不是「不要的」）
}


/**
 * 3. 產生訂單統計報表
 * @param {Array} orders - 訂單陣列
 * @returns {Object} - 回傳格式：
 * {
 *   totalOrders: 2,
 *   paidOrders: 1,
 *   unpaidOrders: 1,
 *   totalRevenue: 899,
 *   averageOrderValue: 1498  // 所有訂單平均金額
 * }
 * 
 
1️⃣ 總訂單數：const totalOrders = orders.length;
2️⃣ 已付款數：const paidOrders = orders.filter(order => order.paid).length;
3️⃣ 未付款數：const unpaidOrders = orders.filter(order => !order.paid).length;

4️⃣ 營收（只算 paid）
const totalRevenue = orders
  .filter(order => order.paid)
  .reduce((sum, order) => sum + order.total, 0);

5️⃣ 平均金額（全部訂單）
const averageOrderValue =
  orders.reduce((sum, order) => sum + order.total, 0) / totalOrders;

最後組成物件
return {
  totalOrders,
  paidOrders,
  unpaidOrders,
  totalRevenue,
  averageOrderValue
};

 */
function generateOrderReport(orders) {
  // 請實作此函式
  const totalOrders = orders.length;
  const paidOrders = orders.filter(order => order.paid).length;
  const unpaidOrders = orders.filter(order => !order.paid).length;
  const totalRevenue = orders
    .filter(order => order.paid)
    .reduce((sum, order) => sum + order.total, 0);
  const averageOrderValue =
    orders.reduce((sum, order) => sum + order.total, 0) / totalOrders;
    
  return {
    totalOrders,
    paidOrders,
    unpaidOrders,
    totalRevenue,
    averageOrderValue
  };
}

/**
 * 4. 依付款方式統計
 * @param {Array} orders - 訂單陣列
 * @returns {Object} - 回傳格式：
 * {
 *   'ATM': [order1],
 *   'Credit Card': [order2]
 * }
 * 
  把 orders 依「付款方式」分組 
  reduce = 把「很多東西」→ 變成「一個結果」，是累積器，可以加總、組陣列、陣列變物件、分組

 */
function groupOrdersByPayment(orders) {
  // 請實作此函式
  return orders.reduce((arr, order) => {
    const payment = order.user.payment; // 先取出訂單的付款方式
    if (!arr[payment]) { // 如果累積器裡還沒有這個付款方式的屬性，就先創建一個空陣列
      arr[payment] = [];
    }
    arr[payment].push(order); // 把訂單加入對應付款方式的陣列裡
    return arr; // 回傳累積器，讓下一次迭代繼續使用
  }, {});
}

// ========================================
// 測試區域（可自行修改測試）
// ========================================

// 任務一測試
console.log('=== 任務一測試 ===');
console.log('getProductById:', getProductById(products, 'prod-1'));
console.log('getProductsByCategory:', getProductsByCategory(products, '衣服'));
console.log('getDiscountRate:', getDiscountRate(products[0]));
console.log('getAllCategories:', getAllCategories(products));

// 任務二測試
console.log('\n=== 任務二測試 ===');
console.log('calculateCartOriginalTotal:', calculateCartOriginalTotal(carts));
console.log('calculateCartTotal:', calculateCartTotal(carts));
console.log('calculateSavings:', calculateSavings(carts));
console.log('calculateCartItemCount:', calculateCartItemCount(carts));
console.log('isProductInCart:', isProductInCart(carts, 'prod-1'));

// 任務三測試
console.log('\n=== 任務三測試 ===');
console.log('addToCart:', addToCart(carts, products[1], 2));
console.log('updateCartItemQuantity:', updateCartItemQuantity(carts, 'cart-1', 5));
console.log('removeFromCart:', removeFromCart(carts, 'cart-1'));
console.log('clearCart:', clearCart());

// 任務四測試
console.log('\n=== 任務四測試 ===');
console.log('calculateTotalRevenue:', calculateTotalRevenue(orders));
console.log('filterOrdersByStatus:', filterOrdersByStatus(orders, true));
console.log('generateOrderReport:', generateOrderReport(orders));
console.log('groupOrdersByPayment:', groupOrdersByPayment(orders));

// ========================================
// 匯出函式供測試使用
// ========================================
module.exports = {
  getProductById,
  getProductsByCategory,
  getDiscountRate,
  getAllCategories,
  calculateCartOriginalTotal,
  calculateCartTotal,
  calculateSavings,
  calculateCartItemCount,
  isProductInCart,
  addToCart,
  updateCartItemQuantity,
  removeFromCart,
  clearCart,
  calculateTotalRevenue,
  filterOrdersByStatus,
  generateOrderReport,
  groupOrdersByPayment
};
