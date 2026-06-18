<template>
	<view class="page">
		<scroll-view class="security-scroll" scroll-y>
			<!-- 账号安全中心 -->
			<view class="security-item" @click="handleItem('账号安全中心')">
				<text class="security-item-text">账号安全中心</text>
				<text class="security-item-arrow">›</text>
			</view>

			<!-- 实名认证 -->
			<view class="security-item" @click="handleItem('实名认证')">
				<text class="security-item-text">实名认证</text>
				<text class="security-item-arrow">›</text>
			</view>

			<!-- 授权管理 -->
			<view class="security-item" @click="handleItem('授权管理')">
				<text class="security-item-text">授权管理</text>
				<text class="security-item-arrow">›</text>
			</view>

			<!-- 空间隐私设置 -->
			<view class="security-item" @click="handleItem('空间隐私设置')">
				<text class="security-item-text">空间隐私设置</text>
				<text class="security-item-arrow">›</text>
			</view>

			<!-- 黑名单管理 -->
			<view class="security-item" @click="handleItem('黑名单管理')">
				<text class="security-item-text">黑名单管理</text>
				<text class="security-item-arrow">›</text>
			</view>

			<!-- 登录设备管理 -->
			<view class="security-item security-item-divider-top" @click="handleItem('登录设备管理')">
				<text class="security-item-text">登录设备管理</text>
				<text class="security-item-arrow">›</text>
			</view>

			<!-- 未成年人保护计划 -->
			<view class="security-item security-item-divider-top" @click="handleItem('未成年人保护计划')">
				<text class="security-item-text">未成年人保护计划</text>
				<text class="security-item-arrow">›</text>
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

.security-scroll {
	width: 100%;
	height: 100%;
}

.security-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
	background-color: #FFFFFF;
	border-bottom: 1rpx solid #F0F0F0;
}

.security-item:last-child {
	border-bottom: none;
}

.security-item-divider-top {
	margin-top: 16rpx;
}

.security-item-text {
	font-size: 30rpx;
	color: #212121;
}

.security-item-arrow {
	font-size: 32rpx;
	color: #CCCCCC;
}

.bottom-space {
	height: 40rpx;
}
</style>
