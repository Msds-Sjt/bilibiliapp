<template>
	<view class="page">
		<view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-content">
				<view class="nav-back" @click="goBack">
					<text class="nav-back-icon">‹</text>
				</view>
				<text class="nav-title">视频播放</text>
			</view>
		</view>

		<view class="video-container" :style="{ marginTop: (statusBarHeight + 44) + 'px' }">
			<video
				v-if="videoUrl"
				id="myVideo"
				:src="videoUrl"
				style="width: 100%; height: 220px;"
				:controls="true"
				:autoplay="true"
				:show-center-play-btn="true"
				:show-fullscreen-btn="true"
				object-fit="contain"
				@error="onError"
			></video>
			<view v-if="videoError" class="video-error">
				<text class="error-text">视频加载失败</text>
				<text class="error-url">{{ videoUrl }}</text>
			</view>
			<view v-if="!videoUrl" class="video-loading">
				<text class="loading-text">加载中...</text>
			</view>
		</view>

		<view class="video-info">
			<text class="info-title">{{ videoTitle }}</text>
			<view class="info-meta">
				<text class="meta-text">{{ videoViews }}播放</text>
				<text class="meta-text">{{ videoDanmaku }}弹幕</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			statusBarHeight: 0,
			videoUrl: '',
			videoTitle: '',
			videoViews: '',
			videoDanmaku: '',
			videoError: false
		}
	},
	onLoad(options) {
		const sys = uni.getSystemInfoSync()
		this.statusBarHeight = sys.statusBarHeight || 20

		if (options.url) {
			this.videoUrl = decodeURIComponent(options.url)
			console.log('视频URL:', this.videoUrl)
		}
		if (options.title) {
			this.videoTitle = decodeURIComponent(options.title)
		}
		if (options.views) {
			this.videoViews = decodeURIComponent(options.views)
		}
		if (options.danmaku) {
			this.videoDanmaku = decodeURIComponent(options.danmaku)
		}
	},
	methods: {
		goBack() {
			uni.navigateBack()
		},
		onError(e) {
			console.error('视频错误:', e)
			this.videoError = true
		}
	}
}
</script>

<style>
.page {
	min-height: 100vh;
	background: #000;
}

.nav-bar {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 100;
	background: rgba(0, 0, 0, 0.5);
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
	color: #fff;
}

.nav-title {
	font-size: 32rpx;
	color: #fff;
	margin-left: 20rpx;
}

.video-container {
	width: 100%;
	background: #000;
	position: relative;
}

.video-error {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	text-align: center;
}

.error-text {
	font-size: 32rpx;
	color: #fff;
	display: block;
	margin-bottom: 10rpx;
}

.error-url {
	font-size: 20rpx;
	color: #999;
	word-break: break-all;
}

.video-info {
	padding: 24rpx;
	background: #fff;
}

.info-title {
	font-size: 30rpx;
	color: #333;
	line-height: 1.5;
	display: block;
	margin-bottom: 16rpx;
}

.info-meta {
	display: flex;
}

.meta-text {
	font-size: 24rpx;
	color: #999;
	margin-right: 24rpx;
}
</style>
