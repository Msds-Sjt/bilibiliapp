<template>
	<view class="page">
		<!-- 自定义导航栏 -->
		<view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-content">
				<view class="nav-back" @click="goBack">
					<text class="nav-back-icon">‹</text>
				</view>
				<text class="nav-title">我的收藏馆</text>
				<view class="nav-setting" @click="handleSetting">
					<text class="nav-setting-text">设置</text>
				</view>
			</view>
		</view>

		<!-- 内容区域 -->
		<view class="content" :style="{ marginTop: (statusBarHeight + 44) + 'px' }">
			<!-- 空状态 -->
			<view class="empty-state">
				<view class="empty-avatar">
					<image class="empty-avatar-img" src="/static/bilibililogo.png" mode="aspectFit" />
				</view>
				<text class="empty-text">还没有装扮喔，快去商城看看吧～</text>
				<view class="empty-btn" @click="goShop">
					<text class="empty-btn-text">去装扮商城</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				statusBarHeight: 0
			}
		},
		onLoad() {
			const systemInfo = uni.getSystemInfoSync()
			this.statusBarHeight = systemInfo.statusBarHeight
		},
		methods: {
			goBack() {
				uni.navigateBack()
			},
			handleSetting() {
				uni.showToast({ title: '设置', icon: 'none' })
			},
			goShop() {
				uni.showToast({ title: '去装扮商城', icon: 'none' })
			}
		}
	}
</script>

<style lang="scss" scoped>
	.page {
		min-height: 100vh;
		background: #0a1628;
		position: relative;
		overflow: hidden;
	}

	/* 星空背景 */
	.page::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.8), transparent),
			radial-gradient(1px 1px at 40% 70%, rgba(255,255,255,0.6), transparent),
			radial-gradient(1px 1px at 60% 20%, rgba(255,255,255,0.7), transparent),
			radial-gradient(1px 1px at 80% 50%, rgba(255,255,255,0.5), transparent),
			radial-gradient(1px 1px at 10% 80%, rgba(255,255,255,0.6), transparent),
			radial-gradient(1px 1px at 70% 90%, rgba(255,255,255,0.4), transparent),
			radial-gradient(1px 1px at 90% 10%, rgba(255,255,255,0.7), transparent),
			radial-gradient(1px 1px at 50% 50%, rgba(255,255,255,0.5), transparent),
			radial-gradient(1px 1px at 30% 60%, rgba(255,255,255,0.6), transparent),
			radial-gradient(1px 1px at 85% 75%, rgba(255,255,255,0.4), transparent);
		background-size: 100% 100%;
		z-index: 0;
	}

	/* 导航栏 */
	.nav-bar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		background: transparent;
	}

	.nav-content {
		display: flex;
		align-items: center;
		height: 44px;
		padding: 0 16rpx;
	}

	.nav-back {
		width: 60rpx;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.nav-back-icon {
		font-size: 44rpx;
		color: #FFFFFF;
	}

	.nav-title {
		flex: 1;
		text-align: center;
		font-size: 34rpx;
		font-weight: 600;
		color: #FFFFFF;
	}

	.nav-setting {
		width: 120rpx;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.nav-setting-text {
		font-size: 28rpx;
		color: #FFFFFF;
	}

	/* 内容区域 */
	.content {
		min-height: calc(100vh);
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		z-index: 1;
	}

	/* 空状态 */
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 0 48rpx;
	}

	.empty-avatar {
		width: 200rpx;
		height: 200rpx;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.1);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 32rpx;
		overflow: hidden;
	}

	.empty-avatar-img {
		width: 160rpx;
		height: 160rpx;
	}

	.empty-text {
		font-size: 28rpx;
		color: rgba(255, 255, 255, 0.6);
		text-align: center;
		margin-bottom: 48rpx;
	}

	.empty-btn {
		background: #FB7299;
		border-radius: 40rpx;
		padding: 20rpx 64rpx;
	}

	.empty-btn-text {
		font-size: 30rpx;
		color: #FFFFFF;
	}
</style>