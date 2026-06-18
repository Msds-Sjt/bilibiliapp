<template>
	<view class="page">
		<!-- 自定义导航栏 -->
		<view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-content">
				<view class="nav-back" @click="goBack">
					<text class="nav-back-icon">‹</text>
				</view>
				<text class="nav-title">未成年人守护</text>
			</view>
		</view>

		<view class="content" :style="{ marginTop: (statusBarHeight + 44) + 'px' }">
			<!-- 未成年人模式 -->
			<view class="list-item">
				<view class="item-left">
					<view class="item-icon-wrap">
						<view class="item-icon item-icon-umbrella"></view>
					</view>
					<view class="item-info">
						<text class="item-title">未成年人模式</text>
						<text class="item-desc">精选适龄内容，护航健康成长</text>
					</view>
				</view>
				<view class="item-right">
					<text class="item-status">未开启</text>
					<text class="item-arrow">›</text>
				</view>
			</view>

			<!-- 亲子平台 -->
			<view class="list-item">
				<view class="item-left">
					<view class="item-icon-wrap">
						<view class="item-icon item-icon-plant"></view>
					</view>
					<view class="item-info">
						<text class="item-title">亲子平台</text>
						<text class="item-desc">绑定孩子账号，远程监督管理</text>
					</view>
				</view>
				<view class="item-right">
					<text class="item-status">未开启</text>
					<text class="item-arrow">›</text>
				</view>
			</view>

			<!-- 课堂模式 -->
			<view class="list-item">
				<view class="item-left">
					<view class="item-icon-wrap">
						<view class="item-icon item-icon-class"></view>
					</view>
					<view class="item-info">
						<text class="item-title">课堂模式</text>
						<text class="item-desc">优质视频课程，在线直播学习</text>
					</view>
				</view>
				<view class="item-right">
					<text class="item-status">未开启</text>
					<text class="item-arrow">›</text>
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
			}
		}
	}
</script>

<style lang="scss" scoped>
	.page {
		min-height: 100vh;
		background: #FFFFFF;
	}

	.nav-bar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		background: #FFFFFF;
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
		color: #333;
	}

	.nav-title {
		flex: 1;
		text-align: center;
		font-size: 34rpx;
		font-weight: 600;
		color: #333;
	}

	.content {
		background: #FFFFFF;
	}

	.list-item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 32rpx 24rpx;
		border-bottom: 1rpx solid #F5F5F5;
	}

	.item-left {
		display: flex;
		align-items: center;
		flex: 1;
	}

	.item-icon-wrap {
		width: 64rpx;
		height: 64rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 20rpx;
		flex-shrink: 0;
	}

	.item-icon {
		width: 48rpx;
		height: 48rpx;
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center;
	}

	/* 雨伞图标 - 未成年人模式 */
	.item-icon-umbrella {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-7"/><path d="M4 12a8 8 0 0 1 16 0"/><path d="M12 2a8 8 0 0 1 8 8"/><path d="M12 2a8 8 0 0 0-8 8"/></svg>');
	}

	/* 植物图标 - 亲子平台 */
	.item-icon-plant {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12c-2-4-6-6-6-6s2 4 6 6z"/><path d="M12 12c2-4 6-6 6-6s-2 4-6 6z"/></svg>');
	}

	/* 课堂图标 - 课堂模式 */
	.item-icon-class {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23333333" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 8h4"/><path d="M7 11h6"/></svg>');
	}

	.item-info {
		display: flex;
		flex-direction: column;
	}

	.item-title {
		font-size: 30rpx;
		color: #333;
		margin-bottom: 8rpx;
	}

	.item-desc {
		font-size: 24rpx;
		color: #999;
	}

	.item-right {
		display: flex;
		align-items: center;
	}

	.item-status {
		font-size: 26rpx;
		color: #999;
		margin-right: 8rpx;
	}

	.item-arrow {
		font-size: 36rpx;
		color: #CCC;
	}
</style>
