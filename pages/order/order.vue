<template>
	<view class="page">
		<!-- 顶部导航栏 -->
		<view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<text class="back-icon" @click="goBack">‹</text>
			<view class="search-box">
				<text class="search-icon"></text>
				<input class="search-input" placeholder="搜索我的订单" />
			</view>
			<view class="cart-icon"></view>
		</view>

		<!-- 订单分类标签 -->
		<scroll-view class="tabs-scroll" scroll-x :style="{ top: statusBarHeight + 88 + 'px' }">
			<view class="tabs">
				<view v-for="(tab, index) in tabs" :key="index" class="tab-item" :class="{ active: currentTab === index }" @click="switchTab(index)">
					{{ tab.name }}
				</view>
			</view>
		</scroll-view>

		<!-- 内容区域 -->
		<scroll-view class="content-scroll" scroll-y :style="{ top: statusBarHeight + 88 + 80 + 'px' }">
			<!-- 空状态 -->
			<view class="empty-state">
				<image class="empty-image" src="https://picsum.photos/200/200?random=empty" mode="aspectFill"></image>
				<text class="empty-text">暂无订单信息</text>
			</view>

			<!-- 订单列表（隐藏，仅作占位） -->
			<view class="order-list" style="display: none;">
				<view class="order-item" v-for="item in 3" :key="item">
					<view class="order-header">
						<text class="shop-name">哔哩哔哩会员购</text>
						<text class="order-status">待付款</text>
					</view>
					<view class="order-content">
						<image class="product-image" src="https://picsum.photos/100/100?random=1" mode="aspectFill"></image>
						<view class="product-info">
							<text class="product-title">商品标题</text>
							<text class="product-spec">规格</text>
							<view class="product-bottom">
								<text class="product-price">¥99</text>
								<text class="product-count">x1</text>
							</view>
						</view>
					</view>
					<view class="order-footer">
						<text class="order-total">共1件商品 实付：¥99</text>
						<view class="order-actions">
							<view class="action-btn">取消订单</view>
							<view class="action-btn primary">去付款</view>
						</view>
					</view>
				</view>
			</view>

			<!-- 推荐商品 -->
			<view class="recommend-section">
				<text class="section-title">你可能还喜欢</text>
				<view class="product-grid">
					<view class="product-card" v-for="item in recommendProducts" :key="item.id">
						<image class="product-cover" :src="item.cover" mode="aspectFill"></image>
						<text class="product-name">{{ item.title }}</text>
						<text class="product-price">{{ item.price }}</text>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 返回顶部按钮 -->
		<view class="back-top" :style="{ bottom: statusBarHeight + 40 + 'px' }" @click="scrollToTop">
			↑
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			statusBarHeight: 0,
			currentTab: 0,
			tabs: [
				{ name: '全部' },
				{ name: '待支付' },
				{ name: '待开补款' },
				{ name: '待收货' },
				{ name: '评价' },
				{ name: '退换/售后' }
			],
			recommendProducts: [
				{ id: 1, title: '无畏契约 瓦罗兰特 小夜灯', price: '¥59.00', cover: 'https://picsum.photos/200/200?random=1' },
				{ id: 2, title: '惊喜赏 10元抽无畏巡回推荐', price: '¥10.00/抽', cover: 'https://picsum.photos/200/200?random=2' },
				{ id: 3, title: '奶龙可爱毛绒玩具', price: '¥39.00', cover: 'https://picsum.photos/200/200?random=3' },
				{ id: 4, title: '企鹅公仔', price: '¥29.00', cover: 'https://picsum.photos/200/200?random=4' }
			]
		}
	},
	onLoad() {
		const systemInfo = uni.getSystemInfoSync();
		this.statusBarHeight = systemInfo.statusBarHeight;
	},
	methods: {
		goBack() {
			uni.navigateBack();
		},
		switchTab(index) {
			this.currentTab = index;
		},
		scrollToTop() {
			// 滚动到顶部
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background-color: #F5F5F5;
	min-height: 100vh;
}

.nav-bar {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 100;
	background: linear-gradient(135deg, #B066F7 0%, #FF85F0 100%);
	display: flex;
	align-items: center;
	padding: 12rpx 24rpx;
	height: 88rpx;
	box-sizing: border-box;
}

.back-icon {
	font-size: 48rpx;
	color: #FFFFFF;
	padding-right: 16rpx;
	line-height: 1;
	font-weight: 300;
	flex-shrink: 0;
}

.search-box {
	flex: 1;
	display: flex;
	align-items: center;
	background-color: #FFFFFF;
	border-radius: 40rpx;
	padding: 10rpx 20rpx;
	margin-right: 16rpx;
}

.search-icon {
	width: 28rpx;
	height: 28rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23999"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>') no-repeat center;
	background-size: contain;
	margin-right: 12rpx;
	flex-shrink: 0;
}

.search-input {
	flex: 1;
	font-size: 26rpx;
	color: #333;
	height: 40rpx;
}

.cart-icon {
	width: 40rpx;
	height: 40rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FFFFFF" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><circle cx="9" cy="19" r="1" fill="%23FFFFFF" stroke="none"/><circle cx="18" cy="19" r="1" fill="%23FFFFFF" stroke="none"/></svg>') no-repeat center;
	background-size: contain;
	flex-shrink: 0;
}

.tabs-scroll {
	position: fixed;
	left: 0;
	right: 0;
	z-index: 99;
	background-color: #FFFFFF;
}

.tabs {
	display: flex;
	align-items: center;
	padding: 0 16rpx;
	height: 80rpx;
}

.tab-item {
	flex-shrink: 0;
	padding: 0 28rpx;
	font-size: 28rpx;
	color: #333;
	height: 80rpx;
	line-height: 80rpx;
	position: relative;
}

.tab-item.active {
	color: #FB7299;
	font-weight: bold;
}

.tab-item.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 40rpx;
	height: 6rpx;
	background: linear-gradient(90deg, #FB7299, #FF85F0);
	border-radius: 3rpx;
}

.content-scroll {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	overflow-y: auto;
}

.empty-state {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 120rpx 0;
}

.empty-image {
	width: 240rpx;
	height: 240rpx;
	border-radius: 50%;
	margin-bottom: 24rpx;
}

.empty-text {
	font-size: 28rpx;
	color: #999;
}

.order-list {
	padding: 16rpx;
}

.order-item {
	background-color: #FFFFFF;
	border-radius: 12rpx;
	padding: 20rpx;
	margin-bottom: 16rpx;
}

.order-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-bottom: 16rpx;
	border-bottom: 1rpx solid #F5F5F5;
	margin-bottom: 16rpx;
}

.shop-name {
	font-size: 26rpx;
	color: #333;
	font-weight: bold;
}

.order-status {
	font-size: 26rpx;
	color: #FB7299;
}

.order-content {
	display: flex;
	gap: 16rpx;
}

.product-image {
	width: 160rpx;
	height: 160rpx;
	border-radius: 8rpx;
	flex-shrink: 0;
}

.product-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.product-title {
	font-size: 26rpx;
	color: #333;
	line-height: 1.4;
}

.product-spec {
	font-size: 22rpx;
	color: #999;
	margin-top: 8rpx;
}

.product-bottom {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.product-price {
	font-size: 32rpx;
	color: #FB7299;
	font-weight: bold;
}

.product-count {
	font-size: 24rpx;
	color: #999;
}

.order-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 16rpx;
	margin-top: 16rpx;
	border-top: 1rpx solid #F5F5F5;
}

.order-total {
	font-size: 24rpx;
	color: #333;
}

.order-actions {
	display: flex;
	gap: 12rpx;
}

.action-btn {
	font-size: 24rpx;
	color: #333;
	background-color: #F5F5F5;
	padding: 8rpx 24rpx;
	border-radius: 20rpx;
}

.action-btn.primary {
	background: linear-gradient(135deg, #FB7299, #FF85F0);
	color: #FFFFFF;
}

.recommend-section {
	background-color: #FFFFFF;
	margin-top: 16rpx;
	padding: 24rpx;
}

.section-title {
	font-size: 28rpx;
	color: #333;
	font-weight: bold;
	display: block;
	margin-bottom: 20rpx;
}

.product-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
}

.product-card {
	width: calc(50% - 8rpx);
	background-color: #F5F5F5;
	border-radius: 12rpx;
	overflow: hidden;
}

.product-cover {
	width: 100%;
	height: 300rpx;
}

.product-name {
	font-size: 24rpx;
	color: #333;
	padding: 12rpx 12rpx 8rpx;
	display: block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.product-price {
	font-size: 28rpx;
	color: #FB7299;
	font-weight: bold;
	padding: 0 12rpx 12rpx;
	display: block;
}

.back-top {
	position: fixed;
	right: 24rpx;
	width: 80rpx;
	height: 80rpx;
	background-color: #FFFFFF;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 32rpx;
	color: #999;
	box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.1);
	z-index: 50;
}
</style>
