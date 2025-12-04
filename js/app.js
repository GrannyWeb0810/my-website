// 校享送校园外卖系统 - 前端应用

// 应用状态管理
const AppState = {
    // 当前用户信息
    currentUser: null,
    // 当前选中的商户
    currentMerchant: null,
    // 购物车商品
    cartItems: [],
    // 所有订单
    orders: [],
    // 所有商户
    merchants: [],
    // 所有菜品
    dishes: [],
    // 所有骑手
    riders: [],
    // 当前页面
    currentPage: 'home',
    // 当前选中的订单状态
    currentOrderStatus: 'all',
    // 当前选中的菜品分类
    currentDishCategory: 'all'
};

// DOM元素
const elements = {
    // 导航相关
    navHome: document.getElementById('nav-home'),
    navRestaurants: document.getElementById('nav-restaurants'),
    navOrders: document.getElementById('nav-orders'),
    navCart: document.getElementById('nav-cart'),
    navUserDropdown: document.getElementById('nav-user-dropdown'),
    navLogin: document.getElementById('nav-login'),
    userName: document.getElementById('user-name'),
    cartCount: document.getElementById('cart-count'),
    
    // 页面区域
    homeSection: document.getElementById('home-section'),
    restaurantsSection: document.getElementById('restaurants-section'),
    dishesSection: document.getElementById('dishes-section'),
    cartSection: document.getElementById('cart-section'),
    ordersSection: document.getElementById('orders-section'),
    profileSection: document.getElementById('profile-section'),
    merchantSection: document.getElementById('merchant-section'),
    riderSection: document.getElementById('rider-section'),
    
    // 其他元素
    restaurantsList: document.getElementById('restaurants-list'),
    dishesList: document.getElementById('dishes-list'),
    cartItems: document.getElementById('cart-items'),
    emptyCart: document.getElementById('empty-cart'),
    ordersList: document.getElementById('orders-list'),
    emptyOrders: document.getElementById('empty-orders'),
    subtotal: document.getElementById('subtotal'),
    total: document.getElementById('total'),
    deliveryFee: document.getElementById('delivery-fee'),
    pickupPoint: document.getElementById('pickup-point'),
    
    // 表单
    loginForm: document.getElementById('login-form'),
    registerForm: document.getElementById('register-form'),
    authForm: document.getElementById('auth-form'),
    profileForm: document.getElementById('profile-form'),
    addDishForm: document.getElementById('add-dish-form'),
    reviewForm: document.getElementById('review-form'),
    complaintForm: document.getElementById('complaint-form')
};

// 初始化应用
function initApp() {
    // 初始化模拟数据
    initMockData();
    
    // 绑定事件监听器
    bindEventListeners();
    
    // 检查本地存储的用户信息
    checkLocalUser();
    
    // 显示首页
    showPage('home');
    
    // 更新UI
    updateUI();
}

// 初始化模拟数据
function initMockData() {
    // 模拟商户数据
    AppState.merchants = [
        {
            id: 1,
            merchantNo: 'M001',
            merchantName: '第一食堂一楼',
            contactPhone: '13800138001',
            businessStatus: 1,
            rating: 4.5,
            deliveryTime: '15-25分钟',
            description: '提供各种中式快餐和地方特色菜'
        },
        {
            id: 2,
            merchantNo: 'M002',
            merchantName: '第二食堂二楼',
            contactPhone: '13800138002',
            businessStatus: 1,
            rating: 4.3,
            deliveryTime: '20-30分钟',
            description: '主营面食、饺子等北方特色美食'
        },
        {
            id: 3,
            merchantNo: 'M003',
            merchantName: '清真食堂',
            contactPhone: '13800138003',
            businessStatus: 1,
            rating: 4.7,
            deliveryTime: '15-20分钟',
            description: '提供清真美食，口味正宗'
        }
    ];
    
    // 模拟菜品数据
    AppState.dishes = [
        // 第一食堂菜品
        {
            id: 1,
            merchantId: 1,
            dishName: '红烧肉',
            category: '菜品',
            price: 18.00,
            stock: 20,
            dishStatus: 1,
            description: '肥瘦相间，入口即化，甜而不腻',
            image: 'https://picsum.photos/seed/hongshaorou/300/200.jpg'
        },
        {
            id: 2,
            merchantId: 1,
            dishName: '宫保鸡丁',
            category: '菜品',
            price: 16.00,
            stock: 15,
            dishStatus: 1,
            description: '鸡肉嫩滑，花生香脆，麻辣鲜香',
            image: 'https://picsum.photos/seed/gongbaojiding/300/200.jpg'
        },
        {
            id: 3,
            merchantId: 1,
            dishName: '西红柿鸡蛋',
            category: '菜品',
            price: 12.00,
            stock: 25,
            dishStatus: 1,
            description: '家常菜，营养丰富，酸甜可口',
            image: 'https://picsum.photos/seed/xihongshijidan/300/200.jpg'
        },
        {
            id: 4,
            merchantId: 1,
            dishName: '白米饭',
            category: '主食',
            price: 2.00,
            stock: 100,
            dishStatus: 1,
            description: '优质大米，香糯可口',
            image: 'https://picsum.photos/seed/rice/300/200.jpg'
        },
        {
            id: 5,
            merchantId: 1,
            dishName: '紫菜蛋花汤',
            category: '汤品',
            price: 6.00,
            stock: 30,
            dishStatus: 1,
            description: '清淡爽口，营养丰富',
            image: 'https://picsum.photos/seed/caitang/300/200.jpg'
        },
        
        // 第二食堂菜品
        {
            id: 6,
            merchantId: 2,
            dishName: '牛肉面',
            category: '主食',
            price: 15.00,
            stock: 20,
            dishStatus: 1,
            description: '汤清面劲，牛肉鲜美',
            image: 'https://picsum.photos/seed/niuroumian/300/200.jpg'
        },
        {
            id: 7,
            merchantId: 2,
            dishName: '猪肉饺子',
            category: '主食',
            price: 12.00,
            stock: 30,
            dishStatus: 1,
            description: '皮薄馅多，鲜美可口',
            image: 'https://picsum.photos/seed/jiaozi/300/200.jpg'
        },
        {
            id: 8,
            merchantId: 2,
            dishName: '炸酱面',
            category: '主食',
            price: 14.00,
            stock: 25,
            dishStatus: 1,
            description: '酱香浓郁，面条劲道',
            image: 'https://picsum.photos/seed/zhajiangmian/300/200.jpg'
        },
        
        // 清真食堂菜品
        {
            id: 9,
            merchantId: 3,
            dishName: '大盘鸡',
            category: '菜品',
            price: 32.00,
            stock: 10,
            dishStatus: 1,
            description: '鸡肉鲜嫩，土豆软糯，香辣可口',
            image: 'https://picsum.photos/seed/dapanji/300/200.jpg'
        },
        {
            id: 10,
            merchantId: 3,
            dishName: '羊肉串',
            category: '小吃',
            price: 4.00,
            stock: 50,
            dishStatus: 1,
            description: '外焦里嫩，香气四溢',
            image: 'https://picsum.photos/seed/yangrouchuan/300/200.jpg'
        },
        {
            id: 11,
            merchantId: 3,
            dishName: '手抓饭',
            category: '主食',
            price: 18.00,
            stock: 20,
            dishStatus: 1,
            description: '米饭软糯，羊肉鲜美',
            image: 'https://picsum.photos/seed/shouzhuafan/300/200.jpg'
        }
    ];
    
    // 模拟骑手数据
    AppState.riders = [
        {
            id: 1,
            userId: 5,
            riderNo: 'R001',
            riderStatus: 1, // 1-在线 0-离线
            balance: 128.50,
            phone: '13800138005'
        },
        {
            id: 2,
            userId: 6,
            riderNo: 'R002',
            riderStatus: 1,
            balance: 95.30,
            phone: '13800138006'
        }
    ];
    
    // 模拟订单数据
    AppState.orders = [
        {
            id: 1,
            orderNo: 'ORD20231203001',
            userId: 1,
            merchantId: 1,
            riderId: 1,
            totalAmount: 38.00,
            orderStatus: 4, // 0-待支付 1-待接单 2-待取餐 3-配送中 4-已送达 5-已取消
            pickupPoint: '1号宿舍楼下',
            payTime: '2023-12-03 11:30:00',
            deliveryTime: '2023-12-03 12:05:00',
            createTime: '2023-12-03 11:25:00',
            items: [
                { dishId: 1, dishName: '红烧肉', price: 18.00, quantity: 1 },
                { dishId: 4, dishName: '白米饭', price: 2.00, quantity: 1 },
                { dishId: 5, dishName: '紫菜蛋花汤', price: 6.00, quantity: 1 }
            ],
            review: {
                score: 5,
                content: '餐品很美味，配送速度快，非常满意！'
            }
        },
        {
            id: 2,
            orderNo: 'ORD20231203002',
            userId: 1,
            merchantId: 2,
            riderId: 2,
            totalAmount: 29.00,
            orderStatus: 3, // 配送中
            pickupPoint: '图书馆取餐点',
            payTime: '2023-12-03 12:10:00',
            deliveryTime: null,
            createTime: '2023-12-03 12:05:00',
            items: [
                { dishId: 6, dishName: '牛肉面', price: 15.00, quantity: 1 },
                { dishId: 7, dishName: '猪肉饺子', price: 12.00, quantity: 1 }
            ],
            review: null
        }
    ];
}

// 绑定事件监听器
function bindEventListeners() {
    // 导航事件
    elements.navHome.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('home');
    });
    
    elements.navRestaurants.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('restaurants');
    });
    
    elements.navOrders.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('orders');
    });
    
    elements.navCart.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('cart');
    });
    
    // 首页按钮事件
    document.getElementById('order-now-btn').addEventListener('click', (e) => {
        e.preventDefault();
        showPage('restaurants');
    });
    
    document.getElementById('become-rider-btn').addEventListener('click', (e) => {
        e.preventDefault();
        if (!AppState.currentUser) {
            showModal('loginModal');
        } else {
            alert('您已登录，请在个人中心申请成为骑手');
        }
    });
    
    // 返回食堂列表按钮
    document.getElementById('back-to-restaurants').addEventListener('click', (e) => {
        e.preventDefault();
        showPage('restaurants');
    });
    
    // 购物车相关事件
    document.getElementById('go-to-restaurants').addEventListener('click', (e) => {
        e.preventDefault();
        showPage('restaurants');
    });
    
    document.getElementById('checkout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        checkout();
    });
    
    // 订单页面相关事件
    document.getElementById('go-order').addEventListener('click', (e) => {
        e.preventDefault();
        showPage('restaurants');
    });
    
    // 模态框表单事件
    elements.loginForm.addEventListener('submit', handleLogin);
    elements.registerForm.addEventListener('submit', handleRegister);
    elements.authForm.addEventListener('submit', handleAuth);
    elements.profileForm.addEventListener('submit', handleProfileUpdate);
    elements.addDishForm.addEventListener('submit', handleAddDish);
    elements.reviewForm.addEventListener('submit', handleReview);
    elements.complaintForm.addEventListener('submit', handleComplaint);
    
    // 登录注册切换
    document.getElementById('show-register-form').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('register-form').style.display = 'block';
        document.getElementById('loginModalTitle').textContent = '注册';
    });
    
    document.getElementById('show-login-form').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('register-form').style.display = 'none';
        document.getElementById('login-form').style.display = 'block';
        document.getElementById('loginModalTitle').textContent = '登录';
    });
    
    // 获取验证码按钮
    document.getElementById('get-code-btn').addEventListener('click', (e) => {
        e.preventDefault();
        const phone = document.getElementById('register-phone').value;
        if (phone) {
            // 模拟发送验证码
            alert(`验证码已发送至 ${phone}`);
            // 倒计时60秒
            let countdown = 60;
            const btn = e.target;
            btn.disabled = true;
            const timer = setInterval(() => {
                btn.textContent = `${countdown}秒后重试`;
                countdown--;
                if (countdown < 0) {
                    clearInterval(timer);
                    btn.textContent = '获取验证码';
                    btn.disabled = false;
                }
            }, 1000);
        } else {
            alert('请输入手机号');
        }
    });
    
    // 菜品分类标签
    document.querySelectorAll('#dish-categories .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // 移除所有active类
            document.querySelectorAll('#dish-categories .nav-link').forEach(l => l.classList.remove('active'));
            // 添加active类到当前标签
            e.target.classList.add('active');
            // 更新当前分类
            AppState.currentDishCategory = e.target.getAttribute('data-category');
            // 重新渲染菜品列表
            renderDishes();
        });
    });
    
    // 订单状态标签
    document.querySelectorAll('#order-tabs .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // 移除所有active类
            document.querySelectorAll('#order-tabs .nav-link').forEach(l => l.classList.remove('active'));
            // 添加active类到当前标签
            e.target.classList.add('active');
            // 更新当前状态
            AppState.currentOrderStatus = e.target.getAttribute('data-status');
            // 重新渲染订单列表
            renderOrders();
        });
    });
    
    // 商户订单状态标签
    document.querySelectorAll('#merchant-order-tabs .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // 移除所有active类
            document.querySelectorAll('#merchant-order-tabs .nav-link').forEach(l => l.classList.remove('active'));
            // 添加active类到当前标签
            e.target.classList.add('active');
            // 更新当前状态
            const status = e.target.getAttribute('data-status');
            // 重新渲染商户订单列表
            renderMerchantOrders(status);
        });
    });
    
    // 骑手订单状态标签
    document.querySelectorAll('#rider-order-tabs .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            // 移除所有active类
            document.querySelectorAll('#rider-order-tabs .nav-link').forEach(l => l.classList.remove('active'));
            // 添加active类到当前标签
            e.target.classList.add('active');
            // 更新当前状态
            const status = e.target.getAttribute('data-status');
            // 重新渲染骑手订单列表
            renderRiderOrders(status);
        });
    });
    
    // 搜索和筛选
    document.getElementById('search-btn').addEventListener('click', (e) => {
        e.preventDefault();
        const keyword = document.getElementById('search-input').value;
        const category = document.getElementById('category-filter').value;
        searchRestaurants(keyword, category);
    });
    
    // 评分星星
    document.querySelectorAll('#rating-stars i').forEach(star => {
        star.addEventListener('click', (e) => {
            const rating = parseInt(e.target.getAttribute('data-rating'));
            // 更新星星显示
            document.querySelectorAll('#rating-stars i').forEach((s, index) => {
                if (index < rating) {
                    s.classList.remove('bi-star');
                    s.classList.add('bi-star-fill');
                } else {
                    s.classList.remove('bi-star-fill');
                    s.classList.add('bi-star');
                }
            });
            // 保存评分值
            document.getElementById('review-form').setAttribute('data-rating', rating);
        });
    });
    
    // 用户下拉菜单
    document.getElementById('nav-profile').addEventListener('click', (e) => {
        e.preventDefault();
        showPage('profile');
    });
    
    document.getElementById('nav-merchant').addEventListener('click', (e) => {
        e.preventDefault();
        if (AppState.currentUser && AppState.currentUser.userType === 3) {
            showPage('merchant');
        } else {
            alert('您不是商户用户，无权访问商户中心');
        }
    });
    
    document.getElementById('nav-rider').addEventListener('click', (e) => {
        e.preventDefault();
        if (AppState.currentUser && AppState.currentUser.userType === 4) {
            showPage('rider');
        } else {
            alert('您不是骑手用户，无权访问骑手中心');
        }
    });
    
    document.getElementById('nav-logout').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
    
    // 商户相关事件
    document.getElementById('toggle-business-status').addEventListener('click', (e) => {
        e.preventDefault();
        toggleBusinessStatus();
    });
    
    // 骑手相关事件
    document.getElementById('toggle-rider-status').addEventListener('click', (e) => {
        e.preventDefault();
        toggleRiderStatus();
    });
}

// 检查本地存储的用户信息
function checkLocalUser() {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
        AppState.currentUser = JSON.parse(userJson);
    }
    
    const cartJson = localStorage.getItem('cartItems');
    if (cartJson) {
        AppState.cartItems = JSON.parse(cartJson);
    }
}

// 保存用户信息到本地存储
function saveUserToLocal() {
    if (AppState.currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(AppState.currentUser));
    } else {
        localStorage.removeItem('currentUser');
    }
}

// 保存购物车到本地存储
function saveCartToLocal() {
    localStorage.setItem('cartItems', JSON.stringify(AppState.cartItems));
}

// 显示页面
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示指定页面
    document.getElementById(`${pageId}-section`).classList.add('active');
    
    // 更新当前页面
    AppState.currentPage = pageId;
    
    // 根据页面执行相应操作
    switch (pageId) {
        case 'home':
            // 首页不需要特殊处理
            break;
        case 'restaurants':
            renderRestaurants();
            break;
        case 'dishes':
            renderDishes();
            break;
        case 'cart':
            renderCart();
            break;
        case 'orders':
            renderOrders();
            break;
        case 'profile':
            renderProfile();
            break;
        case 'merchant':
            if (AppState.currentUser && AppState.currentUser.userType === 3) {
                renderMerchant();
            } else {
                showPage('home');
                alert('您不是商户用户，无权访问商户中心');
            }
            break;
        case 'rider':
            if (AppState.currentUser && AppState.currentUser.userType === 4) {
                renderRider();
            } else {
                showPage('home');
                alert('您不是骑手用户，无权访问骑手中心');
            }
            break;
    }
}

// 更新UI
function updateUI() {
    // 更新用户信息显示
    if (AppState.currentUser) {
        elements.navUserDropdown.style.display = 'block';
        elements.navLogin.style.display = 'none';
        elements.userName.textContent = AppState.currentUser.name;
    } else {
        elements.navUserDropdown.style.display = 'none';
        elements.navLogin.style.display = 'block';
    }
    
    // 更新购物车数量
    elements.cartCount.textContent = AppState.cartItems.reduce((total, item) => total + item.quantity, 0);
}

// 处理登录
function handleLogin(e) {
    e.preventDefault();
    
    const phone = document.getElementById('login-phone').value;
    const password = document.getElementById('login-password').value;
    
    // 模拟登录验证
    if (phone === '13800138001' && password === '123456') {
        AppState.currentUser = {
            id: 1,
            userNo: 'S20230001',
            phone: '13800138001',
            name: '张三',
            userType: 1, // 1-学生 2-教职工 3-商户 4-骑手
            authStatus: 1 // 0-未认证 1-已认证
        };
        
        saveUserToLocal();
        updateUI();
        
        // 关闭模态框
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        
        // 如果未认证，显示认证模态框
        if (AppState.currentUser.authStatus === 0) {
            showModal('authModal');
        }
        
        alert('登录成功！');
    } else if (phone === '13800138003' && password === '123456') {
        // 商户登录
        AppState.currentUser = {
            id: 3,
            userNo: 'M20230001',
            phone: '13800138003',
            name: '李四',
            userType: 3, // 商户
            authStatus: 1
        };
        
        saveUserToLocal();
        updateUI();
        
        // 关闭模态框
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        
        alert('商户登录成功！');
    } else if (phone === '13800138005' && password === '123456') {
        // 骑手登录
        AppState.currentUser = {
            id: 5,
            userNo: 'R20230001',
            phone: '13800138005',
            name: '王五',
            userType: 4, // 骑手
            authStatus: 1
        };
        
        saveUserToLocal();
        updateUI();
        
        // 关闭模态框
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        
        alert('骑手登录成功！');
    } else {
        alert('手机号或密码错误，请重试');
    }
}

// 处理注册
function handleRegister(e) {
    e.preventDefault();
    
    const phone = document.getElementById('register-phone').value;
    const code = document.getElementById('register-code').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    const name = document.getElementById('register-name').value;
    const userType = parseInt(document.getElementById('register-user-type').value);
    
    // 验证密码
    if (password !== confirmPassword) {
        alert('两次输入的密码不一致');
        return;
    }
    
    // 模拟注册成功
    AppState.currentUser = {
        id: Date.now(),
        userNo: `U${Date.now()}`,
        phone: phone,
        name: name,
        userType: userType,
        authStatus: 0 // 未认证
    };
    
    saveUserToLocal();
    updateUI();
    
    // 关闭登录模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
    modal.hide();
    
    // 显示认证模态框
    showModal('authModal');
    
    alert('注册成功！请完成校园身份认证');
}

// 处理校园身份认证
function handleAuth(e) {
    e.preventDefault();
    
    const userNo = document.getElementById('auth-user-no').value;
    const password = document.getElementById('auth-password').value;
    
    // 模拟认证成功
    AppState.currentUser.authStatus = 1;
    saveUserToLocal();
    updateUI();
    
    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
    modal.hide();
    
    alert('校园身份认证成功！');
}

// 处理个人信息更新
function handleProfileUpdate(e) {
    e.preventDefault();
    
    const name = document.getElementById('profile-name-input').value;
    const phone = document.getElementById('profile-phone-input').value;
    const userType = parseInt(document.getElementById('profile-user-type-input').value);
    
    // 更新用户信息
    AppState.currentUser.name = name;
    AppState.currentUser.phone = phone;
    AppState.currentUser.userType = userType;
    
    saveUserToLocal();
    updateUI();
    
    alert('个人信息更新成功！');
}

// 处理添加菜品
function handleAddDish(e) {
    e.preventDefault();
    
    const dishName = document.getElementById('dish-name').value;
    const category = document.getElementById('dish-category').value;
    const price = parseFloat(document.getElementById('dish-price').value);
    const stock = parseInt(document.getElementById('dish-stock').value);
    const description = document.getElementById('dish-description').value;
    
    // 创建新菜品
    const newDish = {
        id: Date.now(),
        merchantId: AppState.currentUser.id, // 假设商户ID与用户ID相同
        dishName: dishName,
        category: category,
        price: price,
        stock: stock,
        dishStatus: 1, // 上架
        description: description,
        image: `https://picsum.photos/seed/${dishName}/300/200.jpg`
    };
    
    // 添加到菜品列表
    AppState.dishes.push(newDish);
    
    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('addDishModal'));
    modal.hide();
    
    // 重置表单
    e.target.reset();
    
    // 刷新商户页面
    if (AppState.currentPage === 'merchant') {
        renderMerchant();
    }
    
    alert('菜品添加成功！');
}

// 处理评价
function handleReview(e) {
    e.preventDefault();
    
    const orderId = document.getElementById('review-order-id').value;
    const rating = parseInt(document.getElementById('review-form').getAttribute('data-rating') || 5);
    const content = document.getElementById('review-content').value;
    
    // 查找订单
    const order = AppState.orders.find(o => o.id == orderId);
    if (order) {
        // 添加评价
        order.review = {
            score: rating,
            content: content
        };
        
        // 关闭模态框
        const modal = bootstrap.Modal.getInstance(document.getElementById('reviewModal'));
        modal.hide();
        
        // 重置表单
        e.target.reset();
        document.getElementById('review-form').removeAttribute('data-rating');
        
        // 重置星星显示
        document.querySelectorAll('#rating-stars i').forEach(s => {
            s.classList.remove('bi-star-fill');
            s.classList.add('bi-star');
        });
        
        // 刷新订单页面
        if (AppState.currentPage === 'orders') {
            renderOrders();
        }
        
        alert('评价提交成功！');
    }
}

// 处理投诉
function handleComplaint(e) {
    e.preventDefault();
    
    const orderId = document.getElementById('complaint-order-id').value;
    const type = document.getElementById('complaint-type').value;
    const content = document.getElementById('complaint-content').value;
    
    // 创建投诉
    const complaint = {
        id: Date.now(),
        orderId: parseInt(orderId),
        userId: AppState.currentUser.id,
        complaintType: type,
        content: content,
        handleStatus: 0, // 0-待处理 1-处理中 2-已处理
        createTime: new Date().toISOString()
    };
    
    // 添加到投诉列表（这里简化处理，实际应该有单独的投诉列表）
    if (!AppState.complaints) {
        AppState.complaints = [];
    }
    AppState.complaints.push(complaint);
    
    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('complaintModal'));
    modal.hide();
    
    // 重置表单
    e.target.reset();
    
    alert('投诉提交成功！我们将在12小时内处理您的投诉');
}

// 渲染食堂列表
function renderRestaurants() {
    elements.restaurantsList.innerHTML = '';
    
    AppState.merchants.forEach(merchant => {
        const merchantCard = document.createElement('div');
        merchantCard.className = 'col-md-4 mb-4';
        merchantCard.innerHTML = `
            <div class="card restaurant-card" data-merchant-id="${merchant.id}">
                <img src="https://picsum.photos/seed/restaurant${merchant.id}/400/250.jpg" class="card-img-top" alt="${merchant.merchantName}">
                <div class="card-body">
                    <h5 class="card-title">${merchant.merchantName}</h5>
                    <p class="card-text">${merchant.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <span class="text-warning">
                                <i class="bi bi-star-fill"></i> ${merchant.rating}
                            </span>
                            <span class="text-muted ms-2">
                                <i class="bi bi-clock"></i> ${merchant.deliveryTime}
                            </span>
                        </div>
                        <span class="badge ${merchant.businessStatus ? 'bg-success' : 'bg-secondary'}">
                            ${merchant.businessStatus ? '营业中' : '已休息'}
                        </span>
                    </div>
                </div>
            </div>
        `;
        
        // 添加点击事件
        merchantCard.querySelector('.restaurant-card').addEventListener('click', () => {
            AppState.currentMerchant = merchant;
            showPage('dishes');
        });
        
        elements.restaurantsList.appendChild(merchantCard);
    });
}

// 渲染菜品列表
function renderDishes() {
    elements.dishesList.innerHTML = '';
    
    if (!AppState.currentMerchant) {
        return;
    }
    
    // 更新商户名称
    document.getElementById('merchant-name').textContent = AppState.currentMerchant.merchantName;
    
    // 筛选菜品
    let filteredDishes = AppState.dishes.filter(dish => dish.merchantId === AppState.currentMerchant.id);
    
    // 根据分类筛选
    if (AppState.currentDishCategory !== 'all') {
        filteredDishes = filteredDishes.filter(dish => dish.category === AppState.currentDishCategory);
    }
    
    filteredDishes.forEach(dish => {
        const dishCard = document.createElement('div');
        dishCard.className = 'col-md-4 mb-4';
        
        let statusBadge = '';
        if (dish.dishStatus === 0) {
            statusBadge = '<span class="badge bg-secondary">已下架</span>';
        } else if (dish.stock === 0) {
            statusBadge = '<span class="badge bg-danger">已售罄</span>';
        }
        
        dishCard.innerHTML = `
            <div class="card dish-card">
                <img src="${dish.image}" class="card-img-top" alt="${dish.dishName}">
                ${statusBadge}
                <div class="card-body">
                    <h5 class="card-title">${dish.dishName}</h5>
                    <p class="card-text">${dish.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="price">¥${dish.price.toFixed(2)}</span>
                        <span class="stock">库存: ${dish.stock}</span>
                    </div>
                    <button class="btn btn-primary btn-sm mt-2 add-to-cart-btn" data-dish-id="${dish.id}" ${dish.dishStatus === 0 || dish.stock === 0 ? 'disabled' : ''}>
                        加入购物车
                    </button>
                </div>
            </div>
        `;
        
        // 添加到购物车事件
        const addToCartBtn = dishCard.querySelector('.add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => {
                addToCart(dish);
            });
        }
        
        elements.dishesList.appendChild(dishCard);
    });
}

// 渲染购物车
function renderCart() {
    elements.cartItems.innerHTML = '';
    
    if (AppState.cartItems.length === 0) {
        elements.emptyCart.style.display = 'block';
        elements.cartItems.parentElement.style.display = 'none';
    } else {
        elements.emptyCart.style.display = 'none';
        elements.cartItems.parentElement.style.display = 'block';
        
        AppState.cartItems.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.image}" alt="${item.dishName}" class="img-fluid rounded">
                    </div>
                    <div class="col-md-4">
                        <h6>${item.dishName}</h6>
                        <p class="text-muted mb-0">${item.description}</p>
                    </div>
                    <div class="col-md-3">
                        <div class="quantity-control">
                            <button class="btn btn-sm btn-outline-secondary decrease-quantity" data-item-id="${item.id}">-</button>
                            <span class="mx-2">${item.quantity}</span>
                            <button class="btn btn-sm btn-outline-secondary increase-quantity" data-item-id="${item.id}">+</button>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <span class="price">¥${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <div class="col-md-1">
                        <button class="btn btn-sm btn-outline-danger remove-item" data-item-id="${item.id}">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            
            // 添加数量控制事件
            cartItem.querySelector('.decrease-quantity').addEventListener('click', () => {
                updateCartItemQuantity(item.id, item.quantity - 1);
            });
            
            cartItem.querySelector('.increase-quantity').addEventListener('click', () => {
                updateCartItemQuantity(item.id, item.quantity + 1);
            });
            
            // 添加删除事件
            cartItem.querySelector('.remove-item').addEventListener('click', () => {
                removeCartItem(item.id);
            });
            
            elements.cartItems.appendChild(cartItem);
        });
    }
    
    // 更新总价
    updateCartTotal();
}

// 更新购物车总价
function updateCartTotal() {
    const subtotal = AppState.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = AppState.cartItems.length > 0 ? 2.00 : 0.00;
    const total = subtotal + deliveryFee;
    
    elements.subtotal.textContent = `¥${subtotal.toFixed(2)}`;
    elements.deliveryFee.textContent = `¥${deliveryFee.toFixed(2)}`;
    elements.total.textContent = `¥${total.toFixed(2)}`;
}

// 添加到购物车
function addToCart(dish) {
    // 检查是否已在购物车中
    const existingItem = AppState.cartItems.find(item => item.id === dish.id);
    
    if (existingItem) {
        // 增加数量
        updateCartItemQuantity(dish.id, existingItem.quantity + 1);
    } else {
        // 添加新项目
        AppState.cartItems.push({
            id: dish.id,
            dishId: dish.id,
            dishName: dish.dishName,
            description: dish.description,
            price: dish.price,
            quantity: 1,
            image: dish.image,
            merchantId: dish.merchantId
        });
        
        saveCartToLocal();
        updateUI();
        
        // 如果在购物车页面，刷新购物车
        if (AppState.currentPage === 'cart') {
            renderCart();
        }
        
        alert(`${dish.dishName} 已添加到购物车`);
    }
}

// 更新购物车项目数量
function updateCartItemQuantity(itemId, newQuantity) {
    const item = AppState.cartItems.find(item => item.id === itemId);
    
    if (item) {
        if (newQuantity <= 0) {
            removeCartItem(itemId);
        } else {
            item.quantity = newQuantity;
            saveCartToLocal();
            updateUI();
            
            // 如果在购物车页面，刷新购物车
            if (AppState.currentPage === 'cart') {
                renderCart();
            }
        }
    }
}

// 移除购物车项目
function removeCartItem(itemId) {
    AppState.cartItems = AppState.cartItems.filter(item => item.id !== itemId);
    saveCartToLocal();
    updateUI();
    
    // 如果在购物车页面，刷新购物车
    if (AppState.currentPage === 'cart') {
        renderCart();
    }
}

// 结账
function checkout() {
    if (AppState.cartItems.length === 0) {
        alert('购物车是空的，请先添加商品');
        return;
    }
    
    const pickupPoint = elements.pickupPoint.value;
    if (!pickupPoint) {
        alert('请选择取餐点');
        return;
    }
    
    if (!AppState.currentUser) {
        showModal('loginModal');
        return;
    }
    
    if (AppState.currentUser.authStatus === 0) {
        showModal('authModal');
        return;
    }
    
    // 计算总价
    const subtotal = AppState.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const deliveryFee = 2.00;
    const totalAmount = subtotal + deliveryFee;
    
    // 创建订单
    const newOrder = {
        id: Date.now(),
        orderNo: `ORD${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(Date.now()).slice(-3)}`,
        userId: AppState.currentUser.id,
        merchantId: AppState.cartItems[0].merchantId, // 假设所有商品来自同一商户
        riderId: null, // 待分配
        totalAmount: totalAmount,
        orderStatus: 0, // 0-待支付
        pickupPoint: pickupPoint,
        payTime: null,
        deliveryTime: null,
        createTime: new Date().toISOString(),
        items: AppState.cartItems.map(item => ({
            dishId: item.dishId,
            dishName: item.dishName,
            price: item.price,
            quantity: item.quantity
        })),
        review: null
    };
    
    // 模拟支付成功
    newOrder.orderStatus = 1; // 1-待接单
    newOrder.payTime = new Date().toISOString();
    
    // 添加到订单列表
    AppState.orders.push(newOrder);
    
    // 清空购物车
    AppState.cartItems = [];
    saveCartToLocal();
    updateUI();
    
    // 跳转到订单页面
    showPage('orders');
    
    alert('订单提交成功！商户正在处理您的订单');
}

// 渲染订单列表
function renderOrders() {
    elements.ordersList.innerHTML = '';
    
    // 筛选用户订单
    let userOrders = AppState.orders.filter(order => order.userId === AppState.currentUser.id);
    
    // 根据状态筛选
    if (AppState.currentOrderStatus !== 'all') {
        const statusMap = {
            '待支付': 0,
            '待接单': 1,
            '待取餐': 2,
            '配送中': 3,
            '已送达': 4,
            '已取消': 5
        };
        userOrders = userOrders.filter(order => order.orderStatus === statusMap[AppState.currentOrderStatus]);
    }
    
    if (userOrders.length === 0) {
        elements.emptyOrders.style.display = 'block';
    } else {
        elements.emptyOrders.style.display = 'none';
        
        userOrders.forEach(order => {
            const orderCard = document.createElement('div');
            orderCard.className = 'card order-card mb-4';
            
            const statusMap = {
                0: { text: '待支付', class: 'bg-warning' },
                1: { text: '待接单', class: 'bg-info' },
                2: { text: '待取餐', class: 'bg-primary' },
                3: { text: '配送中', class: 'bg-info' },
                4: { text: '已送达', class: 'bg-success' },
                5: { text: '已取消', class: 'bg-secondary' }
            };
            
            const status = statusMap[order.orderStatus] || { text: '未知', class: 'bg-secondary' };
            
            // 获取商户名称
            const merchant = AppState.merchants.find(m => m.id === order.merchantId);
            const merchantName = merchant ? merchant.merchantName : '未知商户';
            
            orderCard.innerHTML = `
                <div class="card-header d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-bold">订单号：${order.orderNo}</span>
                        <span class="ms-3 text-muted">${merchantName}</span>
                    </div>
                    <span class="badge ${status.class} order-status">${status.text}</span>
                </div>
                <div class="card-body">
                    <div class="order-items mb-3">
                        ${order.items.map(item => `
                            <div class="order-item">
                                <span>${item.dishName} × ${item.quantity}</span>
                                <span>¥${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <span class="text-muted">取餐点：${order.pickupPoint}</span>
                            <span class="ms-3 text-muted">下单时间：${new Date(order.createTime).toLocaleString()}</span>
                        </div>
                        <div class="d-flex gap-2">
                            <button class="btn btn-sm btn-outline-primary view-order-btn" data-order-id="${order.id}">查看详情</button>
                            ${order.orderStatus === 4 && !order.review ? '<button class="btn btn-sm btn-outline-success review-order-btn" data-order-id="' + order.id + '">评价</button>' : ''}
                            ${order.orderStatus === 4 ? '<button class="btn btn-sm btn-outline-warning complaint-order-btn" data-order-id="' + order.id + '">投诉</button>' : ''}
                        </div>
                    </div>
                </div>
            `;
            
            // 添加查看详情事件
            orderCard.querySelector('.view-order-btn').addEventListener('click', () => {
                showOrderDetail(order.id);
            });
            
            // 添加评价事件
            const reviewBtn = orderCard.querySelector('.review-order-btn');
            if (reviewBtn) {
                reviewBtn.addEventListener('click', () => {
                    document.getElementById('review-order-id').value = order.id;
                    showModal('reviewModal');
                });
            }
            
            // 添加投诉事件
            const complaintBtn = orderCard.querySelector('.complaint-order-btn');
            if (complaintBtn) {
                complaintBtn.addEventListener('click', () => {
                    document.getElementById('complaint-order-id').value = order.id;
                    showModal('complaintModal');
                });
            }
            
            elements.ordersList.appendChild(orderCard);
        });
    }
}

// 显示订单详情
function showOrderDetail(orderId) {
    const order = AppState.orders.find(o => o.id === orderId);
    if (!order) return;
    
    // 获取商户名称
    const merchant = AppState.merchants.find(m => m.id === order.merchantId);
    const merchantName = merchant ? merchant.merchantName : '未知商户';
    
    // 获取骑手信息
    let riderInfo = '';
    if (order.riderId) {
        const rider = AppState.riders.find(r => r.id === order.riderId);
        if (rider) {
            riderInfo = `
                <div class="mb-3">
                    <h6>骑手信息</h6>
                    <p>骑手编号：${rider.riderNo}</p>
                    <p>联系电话：${rider.phone}</p>
                </div>
            `;
        }
    }
    
    // 评价信息
    let reviewInfo = '';
    if (order.review) {
        reviewInfo = `
            <div class="mb-3">
                <h6>订单评价</h6>
                <div class="mb-2">
                    ${Array.from({ length: 5 }, (_, i) => 
                        `<i class="bi bi-star${i < order.review.score ? '-fill' : ''} text-warning"></i>`
                    ).join('')}
                </div>
                <p>${order.review.content}</p>
            </div>
        `;
    }
    
    const statusMap = {
        0: '待支付',
        1: '待接单',
        2: '待取餐',
        3: '配送中',
        4: '已送达',
        5: '已取消'
    };
    
    document.getElementById('order-detail-content').innerHTML = `
        <div class="mb-3">
            <h6>订单信息</h6>
            <p>订单号：${order.orderNo}</p>
            <p>商户：${merchantName}</p>
            <p>订单状态：<span class="badge bg-primary">${statusMap[order.orderStatus]}</span></p>
            <p>取餐点：${order.pickupPoint}</p>
            <p>下单时间：${new Date(order.createTime).toLocaleString()}</p>
            ${order.payTime ? `<p>支付时间：${new Date(order.payTime).toLocaleString()}</p>` : ''}
            ${order.deliveryTime ? `<p>送达时间：${new Date(order.deliveryTime).toLocaleString()}</p>` : ''}
        </div>
        
        ${riderInfo}
        
        <div class="mb-3">
            <h6>订单商品</h6>
            <div class="table-responsive">
                <table class="table">
                    <thead>
                        <tr>
                            <th>商品名称</th>
                            <th>单价</th>
                            <th>数量</th>
                            <th>小计</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items.map(item => `
                            <tr>
                                <td>${item.dishName}</td>
                                <td>¥${item.price.toFixed(2)}</td>
                                <td>${item.quantity}</td>
                                <td>¥${(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                    <tfoot>
                        <tr>
                            <th colspan="3">商品总价</th>
                            <th>¥${(order.totalAmount - 2).toFixed(2)}</th>
                        </tr>
                        <tr>
                            <th colspan="3">配送费</th>
                            <th>¥2.00</th>
                        </tr>
                        <tr>
                            <th colspan="3">总计</th>
                            <th>¥${order.totalAmount.toFixed(2)}</th>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
        
        ${reviewInfo}
    `;
    
    showModal('orderDetailModal');
}

// 渲染个人中心
function renderProfile() {
    if (!AppState.currentUser) return;
    
    // 填充用户信息
    document.getElementById('profile-name').textContent = AppState.currentUser.name;
    document.getElementById('profile-user-type').textContent = ['学生', '教职工', '商户', '骑手'][AppState.currentUser.userType - 1];
    document.getElementById('profile-phone').textContent = AppState.currentUser.phone;
    document.getElementById('profile-auth-status').textContent = AppState.currentUser.authStatus === 1 ? '已认证' : '未认证';
    document.getElementById('profile-auth-status').className = `badge ${AppState.currentUser.authStatus === 1 ? 'bg-success' : 'bg-warning'}`;
    
    // 填充表单
    document.getElementById('profile-name-input').value = AppState.currentUser.name;
    document.getElementById('profile-phone-input').value = AppState.currentUser.phone;
    document.getElementById('profile-user-type-input').value = AppState.currentUser.userType;
}

// 渲染商户中心
function renderMerchant() {
    if (!AppState.currentUser || AppState.currentUser.userType !== 3) return;
    
    // 假设商户ID与用户ID相同
    const merchantId = AppState.currentUser.id;
    
    // 获取商户信息
    let merchant = AppState.merchants.find(m => m.id === merchantId);
    if (!merchant) {
        // 如果没有找到，创建一个默认商户
        merchant = {
            id: merchantId,
            merchantNo: `M${merchantId}`,
            merchantName: '我的食堂档口',
            contactPhone: AppState.currentUser.phone,
            businessStatus: 1
        };
        AppState.merchants.push(merchant);
    }
    
    // 更新商户信息显示
    document.getElementById('merchant-info-name').textContent = merchant.merchantName;
    document.getElementById('merchant-info-phone').textContent = merchant.contactPhone;
    document.getElementById('merchant-status').textContent = merchant.businessStatus ? '营业中' : '已休息';
    document.getElementById('merchant-status').className = `badge ${merchant.businessStatus ? 'bg-success' : 'bg-secondary'}`;
    
    // 渲染菜品列表
    renderMerchantDishes(merchantId);
    
    // 渲染订单列表
    renderMerchantOrders('待接单');
}

// 渲染商户菜品列表
function renderMerchantDishes(merchantId) {
    const merchantDishesList = document.getElementById('merchant-dishes-list');
    merchantDishesList.innerHTML = '';
    
    const dishes = AppState.dishes.filter(dish => dish.merchantId === merchantId);
    
    if (dishes.length === 0) {
        merchantDishesList.innerHTML = '<tr><td colspan="6" class="text-center">暂无菜品</td></tr>';
    } else {
        dishes.forEach(dish => {
            const row = document.createElement('tr');
            
            let statusText = '';
            let statusClass = '';
            if (dish.dishStatus === 0) {
                statusText = '已下架';
                statusClass = 'bg-secondary';
            } else if (dish.stock === 0) {
                statusText = '已售罄';
                statusClass = 'bg-danger';
            } else {
                statusText = '上架中';
                statusClass = 'bg-success';
            }
            
            row.innerHTML = `
                <td>${dish.dishName}</td>
                <td>${dish.category}</td>
                <td>¥${dish.price.toFixed(2)}</td>
                <td>${dish.stock}</td>
                <td><span class="badge ${statusClass}">${statusText}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary edit-dish-btn" data-dish-id="${dish.id}">编辑</button>
                    <button class="btn btn-sm ${dish.dishStatus === 1 ? 'btn-outline-warning' : 'btn-outline-success'} toggle-dish-status-btn" data-dish-id="${dish.id}">
                        ${dish.dishStatus === 1 ? '下架' : '上架'}
                    </button>
                </td>
            `;
            
            // 添加编辑事件
            row.querySelector('.edit-dish-btn').addEventListener('click', () => {
                editDish(dish.id);
            });
            
            // 添加切换状态事件
            row.querySelector('.toggle-dish-status-btn').addEventListener('click', () => {
                toggleDishStatus(dish.id);
            });
            
            merchantDishesList.appendChild(row);
        });
    }
}

// 渲染商户订单列表
function renderMerchantOrders(status) {
    const merchantOrdersList = document.getElementById('merchant-orders-list');
    merchantOrdersList.innerHTML = '';
    
    // 假设商户ID与用户ID相同
    const merchantId = AppState.currentUser.id;
    
    // 筛选商户订单
    let orders = AppState.orders.filter(order => order.merchantId === merchantId);
    
    // 根据状态筛选
    const statusMap = {
        '待接单': 1,
        '待取餐': 2,
        '配送中': 3,
        '已完成': 4
    };
    
    if (status !== '待接单') {
        orders = orders.filter(order => order.orderStatus === statusMap[status]);
    } else {
        orders = orders.filter(order => order.orderStatus === 1);
    }
    
    if (orders.length === 0) {
        merchantOrdersList.innerHTML = '<div class="text-center py-4 text-muted">暂无订单</div>';
    } else {
        orders.forEach(order => {
            const orderCard = document.createElement('div');
            orderCard.className = 'card mb-3';
            
            // 获取用户信息
            let userName = '未知用户';
            // 这里简化处理，实际应该有用户表
            if (order.userId === 1) {
                userName = '张三';
            }
            
            orderCard.innerHTML = `
                <div class="card-header d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-bold">订单号：${order.orderNo}</span>
                        <span class="ms-3">用户：${userName}</span>
                    </div>
                    <span class="badge bg-primary">${status}</span>
                </div>
                <div class="card-body">
                    <div class="mb-2">
                        <strong>商品：</strong>
                        ${order.items.map(item => `${item.dishName} × ${item.quantity}`).join('，')}
                    </div>
                    <div class="mb-2">
                        <strong>总价：</strong>¥${order.totalAmount.toFixed(2)}
                    </div>
                    <div class="mb-2">
                        <strong>取餐点：</strong>${order.pickupPoint}
                    </div>
                    <div class="mb-2">
                        <strong>下单时间：</strong>${new Date(order.createTime).toLocaleString()}
                    </div>
                    <div class="d-flex gap-2">
                        ${status === '待接单' ? `<button class="btn btn-sm btn-success accept-order-btn" data-order-id="${order.id}">接单</button>` : ''}
                        ${status === '待接单' ? `<button class="btn btn-sm btn-danger reject-order-btn" data-order-id="${order.id}">拒单</button>` : ''}
                    </div>
                </div>
            `;
            
            // 添加接单事件
            const acceptBtn = orderCard.querySelector('.accept-order-btn');
            if (acceptBtn) {
                acceptBtn.addEventListener('click', () => {
                    acceptOrder(order.id);
                });
            }
            
            // 添加拒单事件
            const rejectBtn = orderCard.querySelector('.reject-order-btn');
            if (rejectBtn) {
                rejectBtn.addEventListener('click', () => {
                    rejectOrder(order.id);
                });
            }
            
            merchantOrdersList.appendChild(orderCard);
        });
    }
}

// 渲染骑手中心
function renderRider() {
    if (!AppState.currentUser || AppState.currentUser.userType !== 4) return;
    
    // 假设骑手ID与用户ID相同
    const riderId = AppState.currentUser.id;
    
    // 获取骑手信息
    let rider = AppState.riders.find(r => r.id === riderId);
    if (!rider) {
        // 如果没有找到，创建一个默认骑手
        rider = {
            id: riderId,
            userId: riderId,
            riderNo: `R${riderId}`,
            riderStatus: 1,
            balance: 0,
            phone: AppState.currentUser.phone
        };
        AppState.riders.push(rider);
    }
    
    // 更新骑手信息显示
    document.getElementById('rider-no').textContent = rider.riderNo;
    document.getElementById('rider-phone').textContent = rider.phone;
    document.getElementById('rider-status').textContent = rider.riderStatus ? '在线' : '离线';
    document.getElementById('rider-status').className = `badge ${rider.riderStatus ? 'bg-success' : 'bg-secondary'}`;
    document.getElementById('rider-balance').textContent = `¥${rider.balance.toFixed(2)}`;
    
    // 渲染可接订单
    renderAvailableOrders();
    
    // 渲染骑手订单
    renderRiderOrders('待取餐');
}

// 渲染可接订单
function renderAvailableOrders() {
    const availableOrdersList = document.getElementById('available-orders-list');
    availableOrdersList.innerHTML = '';
    
    // 筛选待接单订单
    const availableOrders = AppState.orders.filter(order => order.orderStatus === 1);
    
    if (availableOrders.length === 0) {
        document.getElementById('no-available-orders').style.display = 'block';
        availableOrdersList.style.display = 'none';
    } else {
        document.getElementById('no-available-orders').style.display = 'none';
        availableOrdersList.style.display = 'block';
        
        availableOrders.forEach(order => {
            // 获取商户信息
            const merchant = AppState.merchants.find(m => m.id === order.merchantId);
            const merchantName = merchant ? merchant.merchantName : '未知商户';
            
            const orderCard = document.createElement('div');
            orderCard.className = 'card mb-3';
            
            orderCard.innerHTML = `
                <div class="card-header d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-bold">订单号：${order.orderNo}</span>
                        <span class="ms-3">${merchantName}</span>
                    </div>
                    <span class="badge bg-primary">待接单</span>
                </div>
                <div class="card-body">
                    <div class="mb-2">
                        <strong>商品：</strong>
                        ${order.items.map(item => `${item.dishName} × ${item.quantity}`).join('，')}
                    </div>
                    <div class="mb-2">
                        <strong>配送费：</strong>¥2.00
                    </div>
                    <div class="mb-2">
                        <strong>取餐点：</strong>${order.pickupPoint}
                    </div>
                    <div class="d-flex gap-2">
                        <button class="btn btn-sm btn-success accept-order-btn" data-order-id="${order.id}">接单</button>
                    </div>
                </div>
            `;
            
            // 添加接单事件
            orderCard.querySelector('.accept-order-btn').addEventListener('click', () => {
                riderAcceptOrder(order.id);
            });
            
            availableOrdersList.appendChild(orderCard);
        });
    }
}

// 渲染骑手订单列表
function renderRiderOrders(status) {
    const riderOrdersList = document.getElementById('rider-orders-list');
    riderOrdersList.innerHTML = '';
    
    // 假设骑手ID与用户ID相同
    const riderId = AppState.currentUser.id;
    
    // 筛选骑手订单
    let orders = AppState.orders.filter(order => order.riderId === riderId);
    
    // 根据状态筛选
    const statusMap = {
        '待取餐': 2,
        '配送中': 3,
        '已送达': 4
    };
    
    if (status !== '待取餐') {
        orders = orders.filter(order => order.orderStatus === statusMap[status]);
    } else {
        orders = orders.filter(order => order.orderStatus === 2);
    }
    
    if (orders.length === 0) {
        riderOrdersList.innerHTML = '<div class="text-center py-4 text-muted">暂无订单</div>';
    } else {
        orders.forEach(order => {
            // 获取商户信息
            const merchant = AppState.merchants.find(m => m.id === order.merchantId);
            const merchantName = merchant ? merchant.merchantName : '未知商户';
            
            const orderCard = document.createElement('div');
            orderCard.className = 'card mb-3';
            
            orderCard.innerHTML = `
                <div class="card-header d-flex justify-content-between align-items-center">
                    <div>
                        <span class="fw-bold">订单号：${order.orderNo}</span>
                        <span class="ms-3">${merchantName}</span>
                    </div>
                    <span class="badge bg-primary">${status}</span>
                </div>
                <div class="card-body">
                    <div class="mb-2">
                        <strong>商品：</strong>
                        ${order.items.map(item => `${item.dishName} × ${item.quantity}`).join('，')}
                    </div>
                    <div class="mb-2">
                        <strong>取餐点：</strong>${order.pickupPoint}
                    </div>
                    <div class="d-flex gap-2">
                        ${status === '待取餐' ? `<button class="btn btn-sm btn-success pickup-order-btn" data-order-id="${order.id}">确认取餐</button>` : ''}
                        ${status === '配送中' ? `<button class="btn btn-sm btn-success deliver-order-btn" data-order-id="${order.id}">确认送达</button>` : ''}
                    </div>
                </div>
            `;
            
            // 添加确认取餐事件
            const pickupBtn = orderCard.querySelector('.pickup-order-btn');
            if (pickupBtn) {
                pickupBtn.addEventListener('click', () => {
                    pickupOrder(order.id);
                });
            }
            
            // 添加确认送达事件
            const deliverBtn = orderCard.querySelector('.deliver-order-btn');
            if (deliverBtn) {
                deliverBtn.addEventListener('click', () => {
                    deliverOrder(order.id);
                });
            }
            
            riderOrdersList.appendChild(orderCard);
        });
    }
}

// 商户接单
function acceptOrder(orderId) {
    const order = AppState.orders.find(o => o.id === orderId);
    if (order) {
        order.orderStatus = 2; // 待取餐
        
        // 模拟分配骑手
        const availableRiders = AppState.riders.filter(r => r.riderStatus === 1);
        if (availableRiders.length > 0) {
            order.riderId = availableRiders[0].id;
        }
        
        // 刷新商户订单列表
        renderMerchantOrders('待接单');
        
        alert('接单成功！订单已分配给骑手');
    }
}

// 商户拒单
function rejectOrder(orderId) {
    const order = AppState.orders.find(o => o.id === orderId);
    if (order) {
        order.orderStatus = 5; // 已取消
        
        // 刷新商户订单列表
        renderMerchantOrders('待接单');
        
        alert('订单已拒绝');
    }
}

// 骑手接单
function riderAcceptOrder(orderId) {
    const order = AppState.orders.find(o => o.id === orderId);
    if (order) {
        // 假设骑手ID与用户ID相同
        order.riderId = AppState.currentUser.id;
        order.orderStatus = 2; // 待取餐
        
        // 刷新骑手页面
        renderRider();
        
        alert('接单成功！请尽快到店取餐');
    }
}

// 确认取餐
function pickupOrder(orderId) {
    const order = AppState.orders.find(o => o.id === orderId);
    if (order) {
        order.orderStatus = 3; // 配送中
        
        // 刷新骑手页面
        renderRider();
        
        alert('取餐成功！请尽快配送');
    }
}

// 确认送达
function deliverOrder(orderId) {
    const order = AppState.orders.find(o => o.id === orderId);
    if (order) {
        order.orderStatus = 4; // 已送达
        order.deliveryTime = new Date().toISOString();
        
        // 更新骑手余额
        const rider = AppState.riders.find(r => r.id === AppState.currentUser.id);
        if (rider) {
            rider.balance += 2.00; // 配送费
        }
        
        // 刷新骑手页面
        renderRider();
        
        alert('配送成功！已获得配送费¥2.00');
    }
}

// 切换营业状态
function toggleBusinessStatus() {
    // 假设商户ID与用户ID相同
    const merchantId = AppState.currentUser.id;
    const merchant = AppState.merchants.find(m => m.id === merchantId);
    
    if (merchant) {
        merchant.businessStatus = merchant.businessStatus ? 0 : 1;
        
        // 更新显示
        document.getElementById('merchant-status').textContent = merchant.businessStatus ? '营业中' : '已休息';
        document.getElementById('merchant-status').className = `badge ${merchant.businessStatus ? 'bg-success' : 'bg-secondary'}`;
        
        alert(`已切换为${merchant.businessStatus ? '营业中' : '已休息'}状态`);
    }
}

// 切换骑手状态
function toggleRiderStatus() {
    // 假设骑手ID与用户ID相同
    const riderId = AppState.currentUser.id;
    const rider = AppState.riders.find(r => r.id === riderId);
    
    if (rider) {
        rider.riderStatus = rider.riderStatus ? 0 : 1;
        
        // 更新显示
        document.getElementById('rider-status').textContent = rider.riderStatus ? '在线' : '离线';
        document.getElementById('rider-status').className = `badge ${rider.riderStatus ? 'bg-success' : 'bg-secondary'}`;
        
        // 刷新骑手页面
        renderRider();
        
        alert(`已切换为${rider.riderStatus ? '在线' : '离线'}状态`);
    }
}

// 编辑菜品
function editDish(dishId) {
    const dish = AppState.dishes.find(d => d.id === dishId);
    if (dish) {
        // 填充表单
        document.getElementById('dish-name').value = dish.dishName;
        document.getElementById('dish-category').value = dish.category;
        document.getElementById('dish-price').value = dish.price;
        document.getElementById('dish-stock').value = dish.stock;
        document.getElementById('dish-description').value = dish.description || '';
        
        // 修改表单提交事件为更新
        const form = document.getElementById('add-dish-form');
        form.removeEventListener('submit', handleAddDish);
        form.addEventListener('submit', function updateDish(e) {
            e.preventDefault();
            
            // 更新菜品信息
            dish.dishName = document.getElementById('dish-name').value;
            dish.category = document.getElementById('dish-category').value;
            dish.price = parseFloat(document.getElementById('dish-price').value);
            dish.stock = parseInt(document.getElementById('dish-stock').value);
            dish.description = document.getElementById('dish-description').value;
            
            // 关闭模态框
            const modal = bootstrap.Modal.getInstance(document.getElementById('addDishModal'));
            modal.hide();
            
            // 重置表单
            e.target.reset();
            
            // 恢复原始提交事件
            form.removeEventListener('submit', updateDish);
            form.addEventListener('submit', handleAddDish);
            
            // 刷新商户页面
            renderMerchant();
            
            alert('菜品更新成功！');
        });
        
        // 显示模态框
        showModal('addDishModal');
    }
}

// 切换菜品状态
function toggleDishStatus(dishId) {
    const dish = AppState.dishes.find(d => d.id === dishId);
    if (dish) {
        dish.dishStatus = dish.dishStatus === 1 ? 0 : 1;
        
        // 刷新商户页面
        renderMerchant();
        
        alert(`菜品已${dish.dishStatus === 1 ? '上架' : '下架'}`);
    }
}

// 搜索食堂
function searchRestaurants(keyword, category) {
    let filteredMerchants = AppState.merchants;
    
    // 根据关键词搜索
    if (keyword) {
        filteredMerchants = filteredMerchants.filter(merchant => 
            merchant.merchantName.includes(keyword) || 
            merchant.description.includes(keyword)
        );
    }
    
    // 根据分类筛选（这里简化处理，实际应该根据菜品分类筛选商户）
    if (category) {
        // 这里简化处理，实际应该查询商户是否有对应分类的菜品
    }
    
    // 重新渲染食堂列表
    elements.restaurantsList.innerHTML = '';
    
    filteredMerchants.forEach(merchant => {
        const merchantCard = document.createElement('div');
        merchantCard.className = 'col-md-4 mb-4';
        merchantCard.innerHTML = `
            <div class="card restaurant-card" data-merchant-id="${merchant.id}">
                <img src="https://picsum.photos/seed/restaurant${merchant.id}/400/250.jpg" class="card-img-top" alt="${merchant.merchantName}">
                <div class="card-body">
                    <h5 class="card-title">${merchant.merchantName}</h5>
                    <p class="card-text">${merchant.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <span class="text-warning">
                                <i class="bi bi-star-fill"></i> ${merchant.rating}
                            </span>
                            <span class="text-muted ms-2">
                                <i class="bi bi-clock"></i> ${merchant.deliveryTime}
                            </span>
                        </div>
                        <span class="badge ${merchant.businessStatus ? 'bg-success' : 'bg-secondary'}">
                            ${merchant.businessStatus ? '营业中' : '已休息'}
                        </span>
                    </div>
                </div>
            </div>
        `;
        
        // 添加点击事件
        merchantCard.querySelector('.restaurant-card').addEventListener('click', () => {
            AppState.currentMerchant = merchant;
            showPage('dishes');
        });
        
        elements.restaurantsList.appendChild(merchantCard);
    });
}

// 显示模态框
function showModal(modalId) {
    const modal = new bootstrap.Modal(document.getElementById(modalId));
    modal.show();
}

// 退出登录
function logout() {
    AppState.currentUser = null;
    saveUserToLocal();
    updateUI();
    showPage('home');
    alert('已退出登录');
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', initApp);