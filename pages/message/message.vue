<template>
	<view class="page" :class="{ 'dark-mode': isDarkMode }">
		<!-- 顶部导航 -->
		<view class="header">
			<view class="header-back" @click="goBack">
				<text class="back-icon">‹</text>
			</view>
			<text class="header-title">消息</text>
			<view class="header-actions">
				<text class="header-icon">📦</text>
				<text class="header-icon">⋮</text>
			</view>
		</view>

		<!-- 消息列表 -->
		<view class="message-list">
			<view class="message-item" @click="handleMessage('reply')">
				<view class="message-icon-wrap reply-bg">
					<text class="message-icon"></text>
				</view>
				<text class="message-text">收到回复</text>
			</view>
			<view class="message-item" @click="handleMessage('like')">
				<view class="message-icon-wrap like-bg">
					<text class="message-icon">👍</text>
				</view>
				<text class="message-text">收到喜欢</text>
			</view>
			<view class="message-item" @click="handleMessage('follow')">
				<view class="message-icon-wrap follow-bg">
					<text class="message-icon">👤</text>
				</view>
				<text class="message-text">新增粉丝</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isDarkMode: false
		}
	},
	onLoad() {
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode
		})
	},
	onShow() {
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
	},
	methods: {
		goBack() {
			uni.navigateBack()
		},
		handleMessage(type) {
			const titles = {
				reply: '收到回复',
				like: '收到喜欢',
				follow: '新增粉丝'
			}
			uni.showToast({ title: titles[type], icon: 'none' })
		}
	}
}
</script>

<style scoped>
.page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

/* 顶部导航 */
.header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 88rpx;
	padding: 0 24rpx;
	background-color: #FFFFFF;
	border-bottom: 1rpx solid #E5E5E5;
}

.header-back {
	width: 60rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.back-icon {
	font-size: 48rpx;
	color: #333;
	font-weight: 300;
}

.header-title {
	font-size: 36rpx;
	color: #222;
	font-weight: bold;
}

.header-actions {
	display: flex;
	align-items: center;
	gap: 24rpx;
}

.header-icon {
	font-size: 40rpx;
	color: #666;
}

/* 消息列表 */
.message-list {
	display: flex;
	justify-content: space-around;
	padding: 60rpx 0;
	background-color: #FFFFFF;
	margin-top: 20rpx;
}

.message-item {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.message-icon-wrap {
	width: 120rpx;
	height: 120rpx;
	border-radius: 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 16rpx;
}

.reply-bg {
	background-color: #E8F5E9;
}

.like-bg {
	background-color: #FCE4EC;
}

.follow-bg {
	background-color: #E3F2FD;
}

.message-icon {
	font-size: 56rpx;
}

.message-text {
	font-size: 28rpx;
	color: #666;
}

/* ===== 夜间模式样式 ===== */
.page.dark-mode {
	background-color: #1a1a1a !important;
	transition: background-color 0.3s ease;
}

.page.dark-mode .header {
	background-color: #2a2a2a;
	border-bottom-color: #3a3a3a;
}

.page.dark-mode .back-icon {
	color: #e0e0e0;
}

.page.dark-mode .header-title {
	color: #f5f5f5;
}

.page.dark-mode .header-icon {
	color: #b0b0b0;
}

.page.dark-mode .message-list {
	background-color: #2a2a2a;
}

.page.dark-mode .message-text {
	color: #e0e0e0;
}

.page.dark-mode .reply-bg {
	background-color: #2d4a2d;
}

.page.dark-mode .like-bg {
	background-color: #4a2d3d;
}

.page.dark-mode .follow-bg {
	background-color: #2d3a4a;
}
</style>