<template>
	<view class="tab-bar-wrap" :class="{ 'dark-mode': isDarkMode }">
		<view class="tab-bar-inner">
			<view
				v-for="(item, idx) in tabList"
				:key="idx"
				class="tab-item"
				@click="switchTab(idx, item.path)"
			>
				<image class="tab-icon" :src="current === idx ? item.activeIcon : item.icon" mode="aspectFit" />
				<text class="tab-text" :class="{ active: current === idx }">{{ item.text }}</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	name: 'CustomTabBar',
	data() {
		return {
			current: 0,
			isDarkMode: false,
			tabList: [
				{
					text: '首页',
					path: '/pages/index/index',
					icon: '/static/tab/home.png',
					activeIcon: '/static/tab/home.png'
				},
				{
					text: '关注',
					path: '/pages/dynamic/dynamic',
					icon: '/static/tab/dynamic.png',
					activeIcon: '/static/tab/dynamic.png'
				},
				{
					text: '会员购',
					path: '/pages/mall/mall',
					icon: '/static/tab/mall.png',
					activeIcon: '/static/tab/mall.png'
				},
				{
					text: '我的',
					path: '/pages/my/my',
					icon: '/static/tab/my.png',
					activeIcon: '/static/tab/my.png'
				}
			]
		}
	},
	created() {
		const pages = getCurrentPages()
		if (pages.length) {
			const currentPath = '/' + pages[pages.length - 1].route
			const idx = this.tabList.findIndex(item => item.path === currentPath)
			if (idx > -1) this.current = idx
		}
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode
		})
	},
	onShow() {
		// 每次显示时更新夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
	},
	methods: {
		switchTab(idx, path) {
			if (this.current === idx) return
			uni.switchTab({ url: path })
		}
	}
}
</script>

<style lang="scss" scoped>
.tab-bar-wrap {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	z-index: 1050;
	padding-bottom: env(safe-area-inset-bottom);
	background-color: #FFFFFF;
	border-top: 1rpx solid #ECECEC;
}

.tab-bar-inner {
	display: flex;
	align-items: center;
	justify-content: space-around;
	height: 100rpx;
	padding: 0 8rpx;
}

.tab-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-end;
	height: 100%;
	padding-bottom: 8rpx;
	position: relative;
}

.tab-badge-wrap {
	position: absolute;
	top: -52rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 80rpx;
	height: 80rpx;
	background: linear-gradient(180deg, #B064F6 0%, #C27CFF 100%);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 10rpx;
	box-sizing: border-box;
}

.tab-badge-img {
	width: 100%;
	height: 100%;
}

.tab-icon {
	width: 48rpx;
	height: 48rpx;
	margin-bottom: 2rpx;
	margin-top: 4rpx;
}

.tab-text {
	font-size: 20rpx;
	line-height: 1.2;
	color: #999999;
}

.tab-text.active {
	color: #FB7299;
	font-weight: 500;
}

/* 夜间模式 */
.tab-bar-wrap.dark-mode {
	background-color: #2a2a2a;
	border-top-color: #3a3a3a;
	transition: all 0.3s ease;
}

.tab-bar-wrap.dark-mode .tab-text {
	color: #888888;
}

.tab-bar-wrap.dark-mode .tab-text.active {
	color: #FB7299;
}
</style>