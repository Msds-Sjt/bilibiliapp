<template>
	<view class="page">
		<scroll-view class="address-scroll" scroll-y>
			<!-- 收货地址管理 -->
			<view class="address-item" @click="handleItem('收货地址管理')">
				<text class="address-item-text">收货地址管理</text>
				<text class="address-item-arrow">›</text>
			</view>

			<!-- 购买人信息 -->
			<view class="address-item" @click="handleItem('购买人信息')">
				<text class="address-item-text">购买人信息</text>
				<text class="address-item-arrow">›</text>
			</view>

			<!-- 底部留白 -->
			<view class="bottom-space"></view>
		</scroll-view>
	</view>
</template>

<script>
export default {
	data() {
		return {}
	},
	methods: {
		handleItem(name) {
			uni.showToast({ title: name, icon: 'none' })
		}
	}
}
</script>

<style scoped>
.page {
	width: 100%;
	height: 100vh;
	background-color: #F5F5F5;
}

.address-scroll {
	width: 100%;
	height: 100%;
}

.address-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
	background-color: #FFFFFF;
	border-bottom: 1rpx solid #F0F0F0;
}

.address-item:last-child {
	border-bottom: none;
}

.address-item-text {
	font-size: 30rpx;
	color: #212121;
}

.address-item-arrow {
	font-size: 32rpx;
	color: #CCCCCC;
}

.bottom-space {
	height: 40rpx;
}
</style>
