<template>
	<view class="page" :class="{ 'dark-mode': isDarkMode }">
		<!-- 自定义顶部导航栏 -->
		<view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-bar">
				<view class="search-box" @click="toggleSearch">
					<text class="search-icon"></text>
					<text class="search-text">无畏契约</text>
					<view class="search-btn">搜索</view>
				</view>
			</view>
			<!-- 顶部导航文字行 -->
			<view class="nav-link-row">
				<text class="nav-link" @click="handleNavLink('我的订单')">我的订单</text>
				<text class="nav-link" @click="handleNavLink('购物车')">购物车</text>
				<text class="nav-link" @click="handleNavLink('优惠券')">优惠券</text>
				<text class="nav-link" @click="handleNavLink('商品收藏')">商品收藏</text>
				<text class="nav-link" @click="handleNavLink('清仓返场')">清仓返场</text>
				<text class="nav-link" @click="handleNavLink('个人中心')">个人中心</text>
				<text class="nav-link" @click="handleNavLink('华为商城')">平台资质</text>
			</view>
		</view>

		<!-- 搜索页面 -->
		<view v-if="isSearching" class="search-page-overlay" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="search-top-bar">
				<text class="search-back-arrow" @click="exitSearch">‹</text>
				<view class="search-bar-input">
					<text class="search-bar-icon"></text>
					<input 
						class="search-bar-field" 
						type="text" 
						placeholder="搜索手办、周边、盲盒等" 
						v-model="searchKeyword" 
						@input="onSearchInput" 
						@confirm="doSearch"
					/>
				</view>
				<text class="search-bar-btn" @click="doSearch">搜索</text>
			</view>
			<scroll-view class="search-result-content" scroll-y>
				<view class="search-result-tips" v-if="!searchKeyword">
					<text class="tips-text">搜索发现</text>
					<view class="hot-tags">
						<view class="hot-tag" v-for="(tag, index) in hotTags" :key="index" @click="selectHotSearch(tag)">{{ tag }}</view>
					</view>
				</view>
				<view class="result-list" v-else>
					<view class="result-item" v-for="item in searchResults" :key="item.id" @click="goProductDetail(item)">
						<image class="result-cover" :src="item.cover" mode="aspectFill"></image>
						<view class="result-info">
							<text class="result-title">{{ item.title }}</text>
							<text class="result-price">¥{{ item.price }}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 主内容区域 -->
		<scroll-view 
			v-else
			class="mall-scroll" 
			scroll-y 
			:style="{ top: headerHeight + 'px' }"
			:refresher-enabled="true"
			:refresher-triggered="isRefreshing"
			@refresherrefresh="onRefresh"
		>
			<!-- 分类入口 - 横向滑动 -->
			<view class="category-section">
				<view class="category-scroll">
					<view class="category-scroll-inner">
						<view class="category-item" v-for="(category, index) in categories" :key="index" @click="handleCategory(category)">
							<image class="category-icon" :src="category.icon" mode="aspectFit" lazy-load />
							<text class="category-name">{{ category.name }}</text>
						</view>
					</view>
				</view>
				<view class="category-item category-more" @click="showMoreCategories">
					<image class="category-icon" src="/static/category/more.svg" mode="aspectFit" lazy-load />
					<text class="category-name">分类</text>
				</view>
			</view>

			<!-- IP推荐卡片 - 同好圈等 -->
			<view class="ip-section">
				<view class="ip-card" v-for="(ip, index) in ipCards" :key="index" @click="handleIP(ip)">
					<image class="ip-cover" :src="ip.cover" mode="widthFix"></image>
				</view>
			</view>

			<!-- 新人券包横幅 -->
			<view class="coupon-banner" @click="handleCouponClick">
				<text class="coupon-price">¥25</text>
				<view class="coupon-info">
					<text class="coupon-title">新人券包</text>
					<text class="coupon-subtitle">新人包邮1元起</text>
				</view>
				<view class="coupon-btn">去使用</view>
			</view>

			<!-- 商品列表 -->
			<view class="product-section">
				<view class="product-card" v-for="(product, index) in products" :key="index" @click="goProductDetail(product)">
					<view class="product-cover-wrap">
						<image class="product-cover" :src="product.cover" mode="aspectFill"></image>
						<view v-if="product.tag" class="product-tag">{{ product.tag }}</view>
						<view v-if="product.soldBadge" class="product-sold-badge">{{ product.soldBadge }}</view>
					</view>
					<view class="product-info">
						<text class="product-title">{{ product.title }}</text>
						<view class="product-bottom">
							<view class="product-price-row">
								<text v-if="product.price" class="product-price">¥{{ product.price }}</text>
								<text v-if="product.priceSuffix" class="product-price-suffix">{{ product.priceSuffix }}</text>
							</view>
							<text v-if="product.soldText" class="product-sold-text">{{ product.soldText }}</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 加载更多提示 -->
			<view class="load-more">
				<text class="load-more-text">— 已加载全部商品 —</text>
			</view>
		</scroll-view>

		<view class="floating-plus" @click="handleFloatingPlus">
			<text class="floating-plus-text">+</text>
		</view>
		<custom-tab-bar />
	</view>
</template>

<script>
import CustomTabBar from '@/components/custom-tab-bar/custom-tab-bar.vue'

export default {
	components: { CustomTabBar },
	data() {
		return {
			statusBarHeight: 0,
			headerHeight: 0,
			isRefreshing: false,
			isSearching: false,
			isDarkMode: false,
			searchKeyword: '',
			searchResults: [],
			
			// 快捷入口数据
			quickActions: [
				{ name: '我的订单', iconClass: 'icon-order', url: '' },
				{ name: '购物车', iconClass: 'icon-cart', url: '' },
				{ name: '优惠券', iconClass: 'icon-coupon', url: '' },
				{ name: '商品收藏', iconClass: 'icon-fav', url: '' },
				{ name: '商品足迹', iconClass: 'icon-history', url: '' },
				{ name: '个人中心', iconClass: 'icon-user', url: '' }
			],
			
			// 分类数据
			categories: [
				{ name: '手办雕像', icon: '/static/wangyeneirong/15.jpg', url: '' },
				{ name: '盲盒', icon: '/static/wangyeneirong/16.jpg', url: '' },
				{ name: '漫展演出', icon: '/static/wangyeneirong/17.jpg', url: '' },
				{ name: '惊喜赏', icon: '/static/wangyeneirong/18.jpg', url: '' },
				{ name: '吃谷机', icon: '/static/wangyeneirong/19.jpg', url: '' },
				{ name: '3C数码', icon: '/static/wangyeneirong/20.jpg', url: '' },
				{ name: '品牌馆', icon: '/static/wangyeneirong/21.jpg', url: '' },
				{ name: '景品', icon: '/static/wangyeneirong/22.jpg', url: '' },
				{ name: '谷子', icon: '/static/wangyeneirong/23.jpg', url: '' },
				{ name: 'Q版手办', icon: '/static/wangyeneirong/24.jpg', url: '' },
				{ name: '漫画', icon: '/static/wangyeneirong/25.jpg', url: '' }
			],
			
			// IP卡片数据
			ipCards: [
				{ title: '同好圈', subtitle: '闲谷置换', cover: '/static/wangyeneirong/11.jpg', url: '' },
				{ title: '无畏契约', subtitle: '惊喜折扣', cover: '/static/wangyeneirong/12.jpg', url: '' },
				{ title: '迪士尼', subtitle: '85件新品', cover: '/static/wangyeneirong/13.jpg', url: '' },
				{ title: 'LABUBU', subtitle: '2件新品', cover: '/static/wangyeneirong/14.jpg', url: '' }
			],
			
			// 商品列表（B站会员购真实商品）
			products: [
				{ id: 1, title: '白色米奇联名头戴式耳机', cover: '/static/wangyeneirong/1.jpg', price: '128', priceSuffix: '', soldText: '3.9万人想要', soldBadge: '独家特典', tag: '手办雕像', favorited: false },
				{ id: 2, title: 'iPhone 17 Pro Max', cover: '/static/wangyeneirong/4.jpg', price: '7999', priceSuffix: '', soldText: '3.1万人想要', soldBadge: '热卖爆品', tag: '日漫手办', favorited: false },
				{ id: 3, title: 'MelGeek MADE68 V2 ULTRA 键盘', cover: '/static/wangyeneirong/2.jpg', price: '699', priceSuffix: '', soldText: '2764人想要', soldBadge: '独家首发', tag: '模型', favorited: false },
				{ id: 4, title: 'POP MART LABUBU 毛绒挂件', cover: '/static/wangyeneirong/3.jpg', price: '328', priceSuffix: '', soldText: '4985人想要', soldBadge: '礼盒装', tag: 'Q版手办', favorited: false },
				{ id: 5, title: 'CHERRY 宝可梦百变怪主题联名键盘', cover: '/static/wangyeneirong/5.jpg', price: '148', priceSuffix: '', soldText: '9412人想要', soldBadge: '设定集', tag: '3C数码', favorited: false },
				{ id: 6, title: 'Pingu 企鹅毛绒玩偶', cover: '/static/wangyeneirong/6.jpg', price: '129', priceSuffix: '', soldText: '1.1万人想要', soldBadge: '景品', tag: '毛绒玩偶', favorited: false },
				{ id: 7, title: '红黑机械键盘鼠标套装', cover: '/static/wangyeneirong/7.jpg', price: '75', priceSuffix: '', soldText: '1914人想要', soldBadge: '周边', tag: '3C数码', favorited: false },
				{ id: 8, title: '迪士尼联名包包', cover: '/static/wangyeneirong/8.jpg', price: '59', priceSuffix: '', soldText: '3.7万人想要', soldBadge: '新品', tag: '谷子', favorited: false },
				{ id: 9, title: '罗技GPW3代无线鼠标', cover: '/static/wangyeneirong/9.jpg', price: '499', priceSuffix: '', soldText: '2.3万人想要', soldBadge: '热卖爆品', tag: '3C数码', favorited: false },
				{ id: 10, title: '漫威系列蜘蛛侠蓝牙音箱', cover: '/static/wangyeneirong/10.jpg', price: '199', priceSuffix: '', soldText: '1.5万人想要', soldBadge: '新品', tag: '3C数码', favorited: false }
			],
			
			// 搜索热词
			hotTags: [
				'初音未来',
				'天官赐福',
				'鬼灭之刃',
				'原神周边',
				'蔚蓝档案',
				'Fate系列',
				'TAITO景品',
				'泡泡玛特'
			]
		}
	},
	
	onShow() {
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true';
	},
	
	onLoad() {
		const systemInfo = uni.getSystemInfoSync();
		this.statusBarHeight = systemInfo.statusBarHeight;
		this.headerHeight = systemInfo.statusBarHeight + 88;
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true';
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode;
		});
	},
	
	methods: {
		// 下拉刷新
		onRefresh() {
			this.isRefreshing = true;
			setTimeout(() => {
				this.isRefreshing = false;
				uni.showToast({ title: '刷新成功', icon: 'none' });
			}, 800);
		},
		
		// 搜索相关
		toggleSearch() {
			this.isSearching = true;
		},
		
		exitSearch() {
			this.isSearching = false;
			this.searchKeyword = '';
			this.searchResults = [];
		},
		
		onSearchInput() {
			if (!this.searchKeyword.trim()) {
				this.searchResults = [];
				return;
			}
			this.doSearch();
		},
		
		doSearch() {
			if (!this.searchKeyword.trim()) {
				return;
			}
			// 模拟搜索结果
			this.searchResults = this.products.filter(p => 
				p.title.includes(this.searchKeyword)
			);
			if (this.searchResults.length === 0) {
				this.searchResults = this.products.slice(0, 2);
			}
		},
		
		selectHotSearch(keyword) {
			this.searchKeyword = keyword;
			this.doSearch();
		},
		
		// 消息按钮
		handleMessage() {
			uni.showToast({ title: '消息中心', icon: 'none' });
		},
		
		// 快捷入口点击
		handleAction(action) {
			uni.showToast({ title: `${action.name}`, icon: 'none' });
		},

		// 顶部导航链接点击
		handleNavLink(name) {
			uni.showToast({ title: name, icon: 'none' });
		},

		// 分类点击
		handleCategory(category) {
			uni.navigateTo({
				url: `/pages/category/category?name=${encodeURIComponent(category.name)}`
			});
		},
		
		showMoreCategories() {
			uni.navigateTo({
				url: '/pages/category/category'
			});
		},
		
		// IP卡片点击
		handleIP(ip) {
			uni.showToast({ title: `${ip.title}`, icon: 'none' });
		},
		
		// 横幅点击
		handleBannerClick() {
			uni.showToast({ title: '618狂欢节', icon: 'none' });
		},
		
		// 券包点击
		handleCouponClick() {
			uni.showToast({ title: '领取新人券包', icon: 'none' });
		},
		
		// 我的订单点击
		handleMyOrder() {
			uni.navigateTo({ url: '/pages/order/order' });
		},

		handleFloatingPlus() {
			uni.navigateTo({ url: '/pages/publish/publish' });
		},
		
		// 商品详情
		goProductDetail(product) {
			uni.showToast({ title: `查看 ${product.title.slice(0, 10)}...`, icon: 'none' });
		},
		
		// 收藏切换
		toggleFav(product) {
			product.favorited = !product.favorited;
			uni.showToast({ 
				title: product.favorited ? '已收藏' : '已取消收藏', 
				icon: 'none' 
			});
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background: linear-gradient(180deg, #B066F7 0%, #E3C8FF 100%);
	min-height: 100vh;
}

/* 顶部导航栏 */
.header {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 100;
	background: linear-gradient(180deg, #B064F6 0%, #C27CFF 100%);
	box-shadow: 0 8rpx 24rpx rgba(176, 102, 247, 0.12);
}

.nav-bar {
	display: flex;
	align-items: center;
	padding: 12rpx 20rpx 16rpx;
	height: 88rpx;
	box-sizing: border-box;
}

.search-box {
	flex: 1;
	display: flex;
	align-items: center;
	height: 64rpx;
	background: rgba(255, 255, 255, 0.96);
	border: 2rpx solid rgba(255, 255, 255, 0.4);
	border-radius: 40rpx;
	padding: 0 10rpx 0 20rpx;
	box-shadow: inset 0 0 0 1rpx rgba(255, 255, 255, 0.25);
}

.search-icon {
	width: 28rpx;
	height: 28rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23999"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>') no-repeat center;
	background-size: contain;
	margin-right: 12rpx;
	flex-shrink: 0;
}

.search-text {
	font-size: 26rpx;
	color: #7A6B89;
	flex: 1;
}

.search-btn {
	height: 46rpx;
	line-height: 46rpx;
	min-width: 90rpx;
	text-align: center;
	font-size: 24rpx;
	color: #FFFFFF;
	background: linear-gradient(135deg, #E78EFF 0%, #D96CFF 100%);
	padding: 0 20rpx;
	border-radius: 24rpx;
	flex-shrink: 0;
	box-shadow: 0 4rpx 10rpx rgba(217, 108, 255, 0.2);
}

/* 搜索页面样式 */
.search-page-overlay {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	height: 100vh;
	z-index: 200;
	background-color: #FFFFFF;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

.search-top-bar {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 201;
	display: flex;
	align-items: center;
	padding: 0 24rpx;
	height: 88rpx;
	box-sizing: border-box;
	background: #B066F7;
}

.search-back-arrow {
	font-size: 48rpx;
	color: #FFFFFF;
	padding-right: 24rpx;
	line-height: 1;
	font-weight: 300;
	flex-shrink: 0;
}

.search-bar-input {
	flex: 1;
	display: flex;
	align-items: center;
	background-color: rgba(255, 255, 255, 0.25);
	border-radius: 40rpx;
	padding: 12rpx 24rpx;
	height: 64rpx;
}

.search-bar-icon {
	width: 28rpx;
	height: 28rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23ffffff"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>') no-repeat center;
	background-size: contain;
	margin-right: 12rpx;
	flex-shrink: 0;
}

.search-bar-field {
	flex: 1;
	font-size: 28rpx;
	height: 44rpx;
	color: #FFFFFF;
}

.search-bar-field::placeholder {
	color: rgba(255, 255, 255, 0.6);
}

.search-bar-btn {
	font-size: 30rpx;
	color: #FFFFFF;
	padding-left: 24rpx;
	flex-shrink: 0;
}

.search-result-content {
	padding: 24rpx 32rpx;
	padding-top: 112rpx;
}

.search-result-tips {
	margin-bottom: 32rpx;
}

.tips-text {
	font-size: 28rpx;
	color: #333;
	font-weight: bold;
	display: block;
	margin-bottom: 20rpx;
}

.hot-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
}

.hot-tag {
	font-size: 26rpx;
	color: #666;
	background-color: #F5F5F5;
	padding: 12rpx 24rpx;
	border-radius: 30rpx;
}

.result-list {
	display: flex;
	flex-direction: column;
	gap: 24rpx;
}

.result-item {
	display: flex;
	gap: 20rpx;
	background-color: #FFFFFF;
	padding: 20rpx;
	border-radius: 12rpx;
}

.result-cover {
	width: 160rpx;
	height: 160rpx;
	border-radius: 8rpx;
	flex-shrink: 0;
}

.result-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.result-title {
	font-size: 28rpx;
	color: #333;
	line-height: 1.4;
}

.result-price {
	font-size: 32rpx;
	color: #FF6B81;
	font-weight: bold;
}

/* 主内容滚动区域 */
.mall-scroll {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	overflow-y: auto;
	background: linear-gradient(180deg, rgba(203, 138, 255, 0.16) 0%, #F6F1FB 220rpx, #F6F6F8 100%);
}

/* 顶部导航文字行 */
.nav-link-row {
	display: flex;
	justify-content: flex-start;
	padding: 16rpx 24rpx 16rpx;
	overflow-x: auto;
	white-space: nowrap;
	-webkit-overflow-scrolling: touch;
	scrollbar-width: none;
}
.nav-link-row::-webkit-scrollbar {
	display: none;
}

.nav-link {
	font-size: 22rpx;
	color: rgba(255, 255, 255, 0.85);
	letter-spacing: 4rpx;
	margin-right: 28rpx;
	flex-shrink: 0;
}

/* 分类区域 */
.category-section {
	display: flex;
	align-items: center;
	background-color: #FFFFFF;
	margin-top: 0;
	padding: 20rpx 0 20rpx 16rpx;
	overflow: hidden;
}

.category-scroll {
	flex: 1;
	white-space: nowrap;
	overflow-x: auto;
	-webkit-overflow-scrolling: touch;
	scrollbar-width: none;
}
.category-scroll::-webkit-scrollbar {
	display: none;
}

.category-scroll-inner {
	display: inline-flex;
	align-items: center;
	padding-right: 16rpx;
}

.category-item {
	display: flex;
	flex-direction: row;
	align-items: center;
	flex-shrink: 0;
	margin-right: 14rpx;
	background-color: #FFFFFF;
	border-radius: 40rpx;
	padding: 8rpx 16rpx 8rpx 8rpx;
	box-shadow: 0 2rpx 8rpx rgba(23, 22, 38, 0.04);
}

.category-icon {
	width: 44rpx;
	height: 44rpx;
	border-radius: 50%;
	margin-right: 8rpx;
	background-color: #FFFFFF;
	overflow: hidden;
	flex-shrink: 0;
}

.category-name {
	font-size: 22rpx;
	color: #333;
	white-space: nowrap;
}

.icon-sculpture {
	background-image: url('/static/category/sculpture.svg');
}

.icon-figure { background-image: url('/static/category/figure.svg'); }
.icon-box { background-image: url('/static/category/box.svg'); }
.icon-event { background-image: url('/static/category/event.svg'); }
.icon-lottery { background-image: url('/static/category/lottery.svg'); }
.icon-book { background-image: url('/static/category/book.svg'); }
.icon-qfigure { background-image: url('/static/category/qfigure.svg'); }
.icon-comic { background-image: url('/static/category/comic.svg'); }
.icon-art { background-image: url('/static/category/art.svg'); }
.icon-plush { background-image: url('/static/category/plush.svg'); }
.icon-novel { background-image: url('/static/category/novel.svg'); }
.more-icon { background-image: url('/static/category/more.svg'); }

.category-more {
	border-radius: 40rpx;
	padding: 8rpx 16rpx 8rpx 8rpx;
	margin-right: 0;
	padding-right: 16rpx;
	padding-left: 8rpx;
	background: linear-gradient(90deg, rgba(255, 255, 255, 0.2) 0%, #FFFFFF 22%);
}

/* IP推荐区域 */
.ip-section {
	display: flex;
	padding: 16rpx;
	margin-top: 16rpx;
	gap: 16rpx;
	overflow-x: auto;
	scrollbar-width: none;
}
.ip-section::-webkit-scrollbar {
	display: none;
}

.ip-card {
	width: calc(25% - 12rpx);
	background-color: #FFFFFF;
	border-radius: 12rpx;
	overflow: hidden;
	flex-shrink: 0;
}

.ip-cover {
	width: 100%;
	display: block;
}

/* 新人券包横幅 */
.coupon-banner {
	display: flex;
	align-items: center;
	background: linear-gradient(90deg, #8B5CF6, #A78BFA);
	margin: 12rpx 16rpx;
	padding: 24rpx 28rpx;
	border-radius: 16rpx;
}

.coupon-price {
	font-size: 52rpx;
	font-weight: bold;
	color: #FFD700;
	margin-right: 16rpx;
}

.coupon-info {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.coupon-title {
	font-size: 32rpx;
	color: white;
	font-weight: bold;
	letter-spacing: 2rpx;
}

.coupon-subtitle {
	font-size: 22rpx;
	color: rgba(255,255,255,0.85);
	margin-top: 4rpx;
}

.coupon-btn {
	background: #FFFDE7;
	color: #333;
	font-size: 26rpx;
	font-weight: bold;
	padding: 14rpx 32rpx;
	border-radius: 8rpx;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.1);
}

/* 商品列表区域 */
.product-section {
	display: flex;
	flex-wrap: wrap;
	padding: 16rpx;
	gap: 16rpx;
}

.product-card {
	width: calc(50% - 8rpx);
	background-color: #FFFFFF;
	border-radius: 18rpx;
	overflow: hidden;
	box-shadow: 0 4rpx 14rpx rgba(34, 24, 44, 0.08);
}

.product-cover-wrap {
	position: relative;
	width: 100%;
	padding-top: 100%;
	background: linear-gradient(180deg, #F8F0FF 0%, #FFFFFF 100%);
}

.product-cover {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
}

.product-tag {
	position: absolute;
	top: 12rpx;
	left: 12rpx;
	font-size: 20rpx;
	color: #FFFFFF;
	background: linear-gradient(135deg, #FF5EC4, #B56CFF);
	padding: 8rpx 16rpx;
	border-radius: 20rpx;
	box-shadow: 0 3rpx 10rpx rgba(255, 94, 196, 0.14);
	z-index: 2;
}

.product-sold-badge {
	position: absolute;
	top: 12rpx;
	right: 12rpx;
	font-size: 20rpx;
	color: #FFFFFF;
	background: rgba(40, 31, 52, 0.65);
	padding: 8rpx 14rpx;
	border-radius: 18rpx;
	backdrop-filter: blur(6rpx);
	z-index: 2;
}

.product-info {
	padding: 16rpx 16rpx 18rpx;
}

.product-title {
	font-size: 26rpx;
	color: #333;
	line-height: 1.4;
	height: 72rpx;
	overflow: hidden;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
}

.product-bottom {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	margin-top: 14rpx;
}

.product-price-row {
	display: flex;
	align-items: flex-end;
}

.product-price {
	font-size: 36rpx;
	line-height: 1;
	color: #F25BA8;
	font-weight: bold;
}

.product-price-suffix {
	margin-left: 4rpx;
	font-size: 22rpx;
	line-height: 1.1;
	color: #F25BA8;
}

.product-sold-text {
	margin-top: 8rpx;
	font-size: 22rpx;
	color: #A4A0AB;
}

/* 加载更多 */
.load-more {
	text-align: center;
	padding: 40rpx 0 calc(140rpx + env(safe-area-inset-bottom));
}

.load-more-text {
	font-size: 24rpx;
	color: #999;
}

.floating-plus {
	position: fixed;
	left: 50%;
	bottom: calc(100rpx + env(safe-area-inset-bottom) - 48rpx);
	transform: translateX(-50%);
	width: 96rpx;
	height: 96rpx;
	border-radius: 50%;
	background: #FB7299;
	box-shadow: 0 4rpx 16rpx rgba(251, 114, 153, 0.35);
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 1060;
	border: 3px solid #FFFFFF;
}

.floating-plus-text {
	font-size: 56rpx;
	line-height: 1;
	color: #FFFFFF;
	font-weight: 300;
	margin-top: -2rpx;
}

/* ===== 夜间模式样式 ===== */
.page.dark-mode {
	background-color: #1a1a1a !important;
	background: #1a1a1a !important;
	transition: background-color 0.3s ease;
}

.page.dark-mode .header {
	background-color: #2a2a2a !important;
	background: #2a2a2a !important;
}

.page.dark-mode .nav-link-row {
	background-color: #2a2a2a;
}

.page.dark-mode .search-box {
	background-color: #3a3a3a;
	border-color: #4a4a4a;
}

.page.dark-mode .search-text {
	color: #b0b0b0;
}

.page.dark-mode .search-btn {
	background-color: #FB7299;
}

.page.dark-mode .nav-link {
	color: #e0e0e0;
}

.page.dark-mode .search-page-overlay {
	background-color: #1a1a1a;
}

.page.dark-mode .search-top-bar {
	background-color: #2a2a2a;
}

.page.dark-mode .search-bar-input {
	background-color: #3a3a3a;
	border-color: #4a4a4a;
}

.page.dark-mode .search-bar-field {
	color: #f5f5f5;
}

.page.dark-mode .search-bar-field::placeholder {
	color: #888;
}

.page.dark-mode .search-bar-btn {
	color: #FB7299;
}

.page.dark-mode .search-back-arrow {
	color: #e0e0e0;
}

.page.dark-mode .tips-text {
	color: #f5f5f5;
}

.page.dark-mode .hot-tag {
	background-color: #2a2a2a;
	color: #e0e0e0;
}

.page.dark-mode .result-title {
	color: #f5f5f5;
}

.page.dark-mode .result-price {
	color: #FB7299;
}

.page.dark-mode .category-section {
	background-color: #1a1a1a;
}

.page.dark-mode .category-item {
	background-color: #2a2a2a;
}

.page.dark-mode .category-name {
	color: #e0e0e0;
}

.page.dark-mode .ip-section {
	background-color: #1a1a1a;
}

.page.dark-mode .coupon-banner {
	background-color: #2a2a2a;
}

.page.dark-mode .coupon-price {
	color: #FB7299;
}

.page.dark-mode .coupon-title {
	color: #f5f5f5;
}

.page.dark-mode .coupon-subtitle {
	color: #888;
}

.page.dark-mode .coupon-btn {
	background-color: #FB7299;
	color: #fff;
}

.page.dark-mode .product-section {
	background-color: #1a1a1a;
}

.page.dark-mode .product-card {
	background-color: #2a2a2a;
}

.page.dark-mode .product-title {
	color: #e0e0e0;
}

.page.dark-mode .product-price {
	color: #FB7299;
}

.page.dark-mode .product-price-suffix {
	color: #888;
}

.page.dark-mode .product-sold-text {
	color: #888;
}

.page.dark-mode .product-tag {
	background-color: #FB7299;
	color: #fff;
}

.page.dark-mode .product-sold-badge {
	background-color: #ff6b6b;
	color: #fff;
}

.page.dark-mode .load-more-text {
	color: #888;
}

.page.dark-mode .floating-plus {
	background-color: #FB7299;
}

.page.dark-mode .floating-plus-text {
	color: #fff;
}

.page.dark-mode .quick-action-name {
	color: #e0e0e0;
}

.page.dark-mode .section-title {
	color: #f5f5f5;
}

.page.dark-mode .product-desc {
	color: #888;
}
</style>