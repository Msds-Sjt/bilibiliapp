<template>
	<view class="page" :class="{ 'dark-mode': isDarkMode }">
		<!-- 动态筛选标签 -->
		<view class="dynamic-tabs">
			<view 
				v-for="(tab, index) in tabs" 
				:key="index"
				class="tab-item"
				:class="{ active: currentTab === index }"
				@click="switchTab(index)"
			>
				<text class="tab-text" :class="{ active: currentTab === index }">{{ tab }}</text>
			</view>
		</view>
		
		<!-- 骨架屏 Loading -->
		<view v-if="isLoading" class="skeleton-container">
			<view v-for="i in 3" :key="i" class="skeleton-card">
				<view class="skeleton-header">
					<view class="skeleton-avatar skeleton-animate"></view>
					<view class="skeleton-text-group">
						<view class="skeleton-line skeleton-animate" style="width: 120rpx;"></view>
						<view class="skeleton-line skeleton-animate" style="width: 80rpx;"></view>
					</view>
				</view>
				<view class="skeleton-line skeleton-animate" style="width: 90%;"></view>
				<view class="skeleton-line skeleton-animate" style="width: 60%;"></view>
			</view>
		</view>
		
		<!-- 动态列表 -->
		<view v-else class="dynamic-scroll">
			<view class="dynamic-list">
				<view class="dynamic-item" v-for="item in dynamicList" :key="item.id">
					<!-- UP主信息 -->
					<view class="dynamic-header">
						<view class="up-avatar-wrap" :style="{ background: item.upGradient }">
							<image class="up-avatar" :src="item.upAvatar" mode="aspectFill" lazy-load />
						</view>
						<view class="up-info">
							<view class="up-name-row">
								<text class="up-name">{{ item.upName }}</text>
								<text v-if="item.isLive" class="live-badge">● 直播中</text>
							</view>
							<text class="dynamic-time">{{ item.time }}</text>
						</view>
						<text class="follow-btn" :class="{ followed: item.followed }" @click="toggleFollow(item)">
							{{ item.followed ? '已关注' : '+ 关注' }}
						</text>
					</view>
					
					<!-- 动态内容 -->
					<view class="dynamic-content">
						<text class="dynamic-text">{{ item.content }}</text>
					</view>
					
					<!-- 视频卡片（仅视频tab或全部tab显示） -->
					<view class="video-card" v-if="item.video" @click="goVideo(item.video)">
						<view class="video-card-cover-wrap" :style="{ background: item.video.coverGradient }">
							<image class="video-card-cover" :src="item.video.cover" mode="aspectFill" lazy-load />
							<view class="video-card-duration-tag">{{ item.video.duration }}</view>
						</view>
						<view class="video-card-info">
							<text class="video-card-title text-ellipsis-2">{{ item.video.title }}</text>
							<view class="video-card-meta">
								<text class="video-card-views">{{ item.video.views }}播放</text>
							</view>
						</view>
					</view>
					
					<!-- 直播卡片（仅直播tab或全部tab显示） -->
					<view class="live-card" v-if="item.liveInfo" @click="goVideo(item.liveInfo)">
						<view class="live-card-cover-wrap" :style="{ background: item.liveInfo.coverGradient }">
							<image class="live-card-cover" :src="item.liveInfo.cover" mode="aspectFill" lazy-load />
							<view class="live-card-overlay">
								<text class="live-card-badge">● 直播</text>
								<text class="live-card-viewers">{{ item.liveInfo.viewers }}观看</text>
							</view>
						</view>
						<view class="live-card-info">
							<text class="live-card-game">{{ item.liveInfo.game }}</text>
						</view>
					</view>
					
					<!-- 图片网格（专栏专属） -->
					<view class="image-grid" v-if="item.images && item.images.length > 0">
						<view 
							v-for="(img, idx) in item.images" 
							:key="idx" 
							class="grid-image-wrap"
							:style="{ background: img.gradient }"
						>
							<image 
								class="grid-image" 
								:src="img.url" 
								mode="aspectFill" 
								lazy-load
							/>
						</view>
					</view>
					
					<!-- 操作栏 -->
					<view class="dynamic-footer">
						<view class="footer-item" @click="handleLike(item)">
							<text class="footer-icon">{{ item.liked ? '❤️' : '🤍' }}</text>
							<text class="footer-count">{{ item.likes }}</text>
						</view>
						<view class="footer-item">
							<text class="footer-icon">💬</text>
							<text class="footer-count">{{ item.comments }}</text>
						</view>
						<view class="footer-item">
							<text class="footer-icon">🔄</text>
							<text class="footer-count">{{ item.reposts }}</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 到底啦 -->
			<view class="load-more">
				<text class="load-more-text">- 没有更多动态了 -</text>
			</view>
		</view>
		
		<!-- 悬浮发布按钮 -->
		<view class="floating-publish" @click="openPublish">
			<text class="floating-publish-icon">+</text>
		</view>
	<custom-tab-bar />
</view>
</template>

<script>
import CustomTabBar from '@/components/custom-tab-bar/custom-tab-bar.vue'

// 各标签的渐变色
const tabGradients = {
	video: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
	column: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
	live: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
}

// UP主模板
const upTemplates = [
	{ name: '影视剪辑大师' },
	{ name: '技术小站' },
	{ name: '游戏攻略君' },
	{ name: '美食达人小厨' },
	{ name: '生活记录者' },
	{ name: '音乐唱作人' },
	{ name: '动漫解说员' },
	{ name: '科技评测室' },
	{ name: '旅行摄影师' },
	{ name: '健身教练' }
]

// 视频动态模板
const videoTemplates = [
	{ content: '最新一期混剪视频出炉！这次用了全新的转场效果，希望大家喜欢～ 🎬', title: '【超燃混剪】这才是真正的视觉盛宴！年度最佳' },
	{ content: '今天给大家安利一部神作，看完整个人都震撼了', title: '豆瓣9.5！这部神作看完我沉默了三天' },
	{ content: '做了期幕后花絮，拍摄过程太有意思了', title: '拍摄幕后：一个镜头拍了50遍是什么体验' },
	{ content: '评测一下最近超火的新品，优缺点都说了', title: '年度最强？深度评测新品旗舰到底值不值' },
	{ content: '教学视频来啦，零基础也能学会', title: '零基础入门教程｜手把手教你成为大神' },
	{ content: '挑战一周不重复做早餐，结果做了这个', title: '一周早餐不重样挑战｜最后一天惊艳了' },
	{ content: '通关了这个传说中的游戏，说说感受', title: '终于通关了！这个BOSS打法我研究了三天' },
	{ content: '脑洞大开的新节目形式，不知道大家喜欢吗', title: '首档AI综艺？这个创意我给满分' }
]

// 专栏动态模板
const columnTemplates = [
	{ content: '深入浅出地讲一下 Vue3 组合式 API 的核心概念，附代码示例 🧑‍💻', imagesCount: 3 },
	{ content: '推荐五本让我受益匪浅的书，每一本都值得反复阅读 📚', imagesCount: 2 },
	{ content: '聊聊职场那些事：如何在新公司快速站稳脚跟', imagesCount: 1 },
	{ content: '做了份详尽的旅游攻略，包含住宿美食交通全攻略 🗺️', imagesCount: 3 },
	{ content: '分析了一下最近的市场趋势，分享给大家我的思考', imagesCount: 2 },
	{ content: '我的极简主义生活指南：如何减少物品增加幸福感', imagesCount: 2 }
]

// 直播动态模板
const liveTemplates = [
	{ content: '今晚8点开播！带大家看新版本最强阵容，不见不散 🎮', game: '原神', viewers: '8.2万' },
	{ content: '周末午后直播唱歌，来聊天点歌吧 🎤', game: '闲聊', viewers: '3.6万' },
	{ content: '深夜食堂直播，今天做红烧肉！🍳', game: '美食', viewers: '5.1万' },
	{ content: '新游首播！大家一起来围观这个开放世界大作 🎮', game: '艾尔登法环', viewers: '12.3万' },
	{ content: '日常自习室直播，一起学习吧 📖', game: '学习', viewers: '1.2万' },
	{ content: '带大家云逛漫展，看看有哪些好东西 🎪', game: '漫展', viewers: '4.8万' }
]

function shuffle(arr) {
	const a = [...arr]
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]]
	}
	return a
}

function generateVideoItems(count = 5) {
	const upPool = shuffle(upTemplates)
	const vidPool = shuffle(videoTemplates)
	const total = Math.min(count, upPool.length, vidPool.length)
	const gradient = tabGradients.video
	return Array.from({ length: total }, (_, i) => ({
		id: Date.now() + i,
		upName: upPool[i].name,
		upAvatar: `https://picsum.photos/80/80?random=${300 + i}`,
		upGradient: gradient,
		time: ['2小时前', '5小时前', '昨天', '2天前', '3天前'][i % 5],
		followed: i % 3 === 0,
		content: vidPool[i].content,
		video: {
			title: vidPool[i].title,
			cover: `https://picsum.photos/400/225?random=${400 + i}`,
			coverGradient: gradient,
			views: `${Math.floor(Math.random() * 200 + 10)}.${Math.floor(Math.random() * 9)}万`,
			duration: `${Math.floor(Math.random() * 20 + 3)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
		},
		likes: Math.floor(Math.random() * 5000 + 100),
		comments: Math.floor(Math.random() * 400 + 10),
		reposts: Math.floor(Math.random() * 1000 + 50),
		liked: i % 4 === 0
	}))
}

function generateColumnItems(count = 4) {
	const upPool = shuffle(upTemplates)
	const colPool = shuffle(columnTemplates)
	const total = Math.min(count, upPool.length, colPool.length)
	const gradient = tabGradients.column
	return Array.from({ length: total }, (_, i) => {
		const imagesCount = colPool[i].imagesCount
		const images = Array.from({ length: imagesCount }, (_, j) => ({
			url: `https://picsum.photos/200/200?random=${500 + i * 10 + j}`,
			gradient
		}))
		return {
			id: Date.now() + 100 + i,
			upName: upPool[i].name,
			upAvatar: `https://picsum.photos/80/80?random=${310 + i}`,
			upGradient: gradient,
			time: ['1天前', '3天前', '5天前', '一周前'][i % 4],
			followed: i % 2 === 0,
			content: colPool[i].content,
			images,
			likes: Math.floor(Math.random() * 2000 + 50),
			comments: Math.floor(Math.random() * 200 + 5),
			reposts: Math.floor(Math.random() * 500 + 20),
			liked: i % 3 === 1
		}
	})
}

function generateLiveItems(count = 4) {
	const upPool = shuffle(upTemplates)
	const livePool = shuffle(liveTemplates)
	const total = Math.min(count, upPool.length, livePool.length)
	const gradient = tabGradients.live
	return Array.from({ length: total }, (_, i) => ({
		id: Date.now() + 200 + i,
		upName: upPool[i].name,
		upAvatar: `https://picsum.photos/80/80?random=${320 + i}`,
		upGradient: gradient,
		time: '正在直播',
		isLive: true,
		followed: i % 3 === 0,
		content: livePool[i].content,
		liveInfo: {
			game: livePool[i].game,
			viewers: livePool[i].viewers,
			cover: `https://picsum.photos/400/225?random=${600 + i}`,
			coverGradient: gradient
		},
		likes: Math.floor(Math.random() * 10000 + 500),
		comments: Math.floor(Math.random() * 500 + 20),
		reposts: Math.floor(Math.random() * 300 + 10),
		liked: i % 2 === 1
	}))
}

function generateAllItems() {
	// 全部：视频 + 专栏 + 直播混合
	const videos = generateVideoItems(4)
	const columns = generateColumnItems(3)
	const lives = generateLiveItems(2)
	return shuffle([...videos, ...columns, ...lives])
}

export default {
	components: { CustomTabBar },
	data() {
		return {
			tabs: ['全部', '视频', '专栏', '直播'],
			currentTab: 0,
			dynamicList: [],
			isLoading: false,
			isDarkMode: false
		}
	},
	onShow() {
		const isLogin = uni.getStorageSync('isLogin')
		if (!isLogin) {
			uni.reLaunch({ url: '/pages/login/login' })
			return
		}
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
		// 每次显示页面重新生成随机数据
		this.loadData()
	},
	onLoad() {
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode
		})
	},
	methods: {
		loadData() {
			this.isLoading = true
			this.dynamicList = []
			setTimeout(() => {
				switch (this.currentTab) {
					case 0: this.dynamicList = generateAllItems(); break
					case 1: this.dynamicList = generateVideoItems(8); break
					case 2: this.dynamicList = generateColumnItems(6); break
					case 3: this.dynamicList = generateLiveItems(6); break
				}
				this.isLoading = false
			}, 300)
		},
		switchTab(index) {
			this.currentTab = index
			this.loadData()
		},
		toggleFollow(item) {
			item.followed = !item.followed
			uni.showToast({
				title: item.followed ? '关注成功' : '已取消关注',
				icon: 'none'
			})
		},
		handleLike(item) {
			item.liked = !item.liked
			item.likes = item.liked ? item.likes + 1 : item.likes - 1
		},
		goVideo(video) {
			uni.showToast({ title: '播放视频', icon: 'none' })
		},
		openPublish() {
			const isLogin = uni.getStorageSync('isLogin')
			if (isLogin) {
				uni.navigateTo({ url: '/pages/publish/publish' })
			} else {
				uni.navigateTo({ url: '/pages/login/login' })
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background-color: $bili-bg-color-page;
	min-height: 100vh;
}

/* 筛选标签 */
.dynamic-tabs {
	display: flex;
	background-color: $bili-bg-color;
	border-bottom: 1rpx solid $bili-border-color-light;
}

.tab-item {
	flex: 1;
	padding: $bili-spacing-base 0;
	text-align: center;
}

.tab-text {
	font-size: $bili-font-size-base;
	color: $bili-text-color-secondary;
}

.tab-text.active {
	color: $bili-color-primary;
	font-weight: bold;
}

.tab-item.active {
	position: relative;
}

.tab-item.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 40rpx;
	height: 4rpx;
	background-color: $bili-color-primary;
	border-radius: 2rpx;
}

/* 动态列表 */
.dynamic-scroll {
	min-height: calc(100vh - 44px - 50px);
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
}

.dynamic-list {
	padding: $bili-spacing-base;
}

.dynamic-item {
	background-color: $bili-bg-color;
	border-radius: $bili-radius-lg;
	padding: $bili-spacing-base;
	margin-bottom: $bili-spacing-base;
}

/* UP主信息 */
.dynamic-header {
	display: flex;
	align-items: center;
	margin-bottom: $bili-spacing-base;
}

.up-avatar-wrap {
	width: 72rpx;
	height: 72rpx;
	border-radius: $bili-radius-circle;
	overflow: hidden;
	flex-shrink: 0;
}

.up-avatar {
	width: 100%;
	height: 100%;
	border-radius: $bili-radius-circle;
}

.up-info {
	flex: 1;
	margin-left: $bili-spacing-base;
}

.up-name-row {
	display: flex;
	align-items: center;
}

.up-name {
	font-size: $bili-font-size-lg;
	color: $bili-text-color;
	font-weight: bold;
}

.live-badge {
	font-size: $bili-font-size-xs;
	color: #ff4757;
	margin-left: $bili-spacing-sm;
	padding: 2rpx 8rpx;
	background-color: rgba(255, 71, 87, 0.1);
	border-radius: $bili-radius-sm;
}

.dynamic-time {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	margin-top: 4rpx;
}

.follow-btn {
	padding: 8rpx 24rpx;
	border: 1rpx solid $bili-color-primary;
	border-radius: $bili-radius-lg;
	font-size: $bili-font-size-sm;
	color: $bili-color-primary;
}

.follow-btn.followed {
	background-color: $bili-bg-color-tag;
	border-color: $bili-border-color;
	color: $bili-text-color-secondary;
}

/* 动态内容 */
.dynamic-content {
	margin-bottom: $bili-spacing-base;
}

.dynamic-text {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	line-height: 1.6;
}

/* 视频卡片 */
.video-card {
	display: flex;
	border-radius: $bili-radius-base;
	overflow: hidden;
	background-color: $bili-bg-color-page;
	margin-bottom: $bili-spacing-base;
}

.video-card-cover-wrap {
	width: 240rpx;
	height: 135rpx;
	flex-shrink: 0;
	overflow: hidden;
	position: relative;
}

.video-card-cover {
	width: 100%;
	height: 100%;
}

.video-card-duration-tag {
	position: absolute;
	bottom: 4rpx;
	right: 4rpx;
	background-color: rgba(0,0,0,0.6);
	color: #fff;
	font-size: 20rpx;
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
}

.video-card-info {
	flex: 1;
	padding: $bili-spacing-sm;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.video-card-title {
	font-size: $bili-font-size-sm;
	color: $bili-text-color;
	line-height: 1.4;
}

.video-card-meta {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.video-card-views {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
}

/* 直播卡片 */
.live-card {
	border-radius: $bili-radius-base;
	overflow: hidden;
	background-color: $bili-bg-color-page;
	margin-bottom: $bili-spacing-base;
}

.live-card-cover-wrap {
	width: 100%;
	height: 300rpx;
	position: relative;
	overflow: hidden;
}

.live-card-cover {
	width: 100%;
	height: 100%;
}

.live-card-overlay {
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: $bili-spacing-sm $bili-spacing-base;
	background: linear-gradient(transparent, rgba(0,0,0,0.7));
}

.live-card-badge {
	background: #ff4757;
	color: #fff;
	font-size: $bili-font-size-xs;
	padding: 4rpx 12rpx;
	border-radius: $bili-radius-sm;
	font-weight: bold;
}

.live-card-viewers {
	color: #fff;
	font-size: $bili-font-size-xs;
}

.live-card-info {
	padding: $bili-spacing-sm $bili-spacing-base;
}

.live-card-game {
	font-size: $bili-font-size-sm;
	color: $bili-text-color;
}

/* 图片网格 */
.image-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 8rpx;
	margin-bottom: $bili-spacing-base;
}

.grid-image-wrap {
	width: calc((100% - 16rpx) / 3);
	height: 200rpx;
	border-radius: $bili-radius-sm;
	overflow: hidden;
}

.grid-image {
	width: 100%;
	height: 100%;
}

/* 底部操作栏 */
.dynamic-footer {
	display: flex;
	border-top: 1rpx solid $bili-border-color-light;
	padding-top: $bili-spacing-base;
}

.footer-item {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
}

.footer-icon {
	font-size: $bili-font-size-base;
}

.footer-count {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	margin-left: 8rpx;
}

.load-more {
	text-align: center;
	padding: $bili-spacing-lg;
}

.load-more-text {
	font-size: $bili-font-size-sm;
	color: $bili-text-color-tertiary;
}

/* ===== 悬浮发布按钮 ===== */
.floating-publish {
	position: fixed;
	bottom: calc(100rpx + env(safe-area-inset-bottom) - 48rpx);
	left: 50%;
	transform: translateX(-50%);
	z-index: 1060;
	width: 96rpx;
	height: 96rpx;
	border-radius: 50%;
	background: #FB7299;
	border: 3px solid #FFFFFF;
	box-shadow: 0 4rpx 16rpx rgba(251, 114, 153, 0.35);
	display: flex;
	align-items: center;
	justify-content: center;
	transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.floating-publish:active {
	transform: translateX(-50%) scale(0.9);
}

.floating-publish:hover {
	transform: translateX(-50%) scale(1.12);
}

.floating-publish-icon {
	font-size: 56rpx;
	color: #FFFFFF;
	font-weight: 300;
	line-height: 1;
	margin-top: -2rpx;
}

/* ===== 夜间模式样式 ===== */
.page.dark-mode {
	background-color: #1a1a1a !important;
	transition: background-color 0.3s ease;
}

.page.dark-mode .dynamic-tabs {
	background-color: #2a2a2a;
	border-bottom-color: #3a3a3a;
}

.page.dark-mode .tab-text {
	color: #b0b0b0;
}

.page.dark-mode .tab-text.active {
	color: #FB7299;
}

.page.dark-mode .tab-line {
	background-color: #FB7299;
}

.page.dark-mode .dynamic-card {
	background-color: #2a2a2a !important;
}

.page.dark-mode .dynamic-username {
	color: #f5f5f5;
}

.page.dark-mode .dynamic-content {
	color: #e0e0e0;
}

.page.dark-mode .dynamic-time {
	color: #888;
}

.page.dark-mode .dynamic-stats-text {
	color: #888;
}

.page.dark-mode .load-more-text {
	color: #888;
}

.page.dark-mode .follow-btn {
	color: #FB7299;
	border-color: #FB7299;
}

.page.dark-mode .follow-btn.followed {
	color: #888;
	border-color: #888;
}

.page.dark-mode .dynamic-images image {
	background-color: #3a3a3a;
}

.page.dark-mode .dynamic-video-wrap {
	background-color: #3a3a3a;
}

.page.dark-mode .dynamic-video-title {
	color: #f5f5f5;
}

.page.dark-mode .dynamic-video-info {
	color: #888;
}

.page.dark-mode .floating-publish {
	background-color: #FB7299;
}

.page.dark-mode .floating-publish-icon {
	color: #fff;
}

.page.dark-mode .skeleton-animate {
	background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
}

.page.dark-mode .live-badge {
	background-color: #ff4444;
}

.page.dark-mode .follow-btn {
	border-color: #FB7299;
	color: #FB7299;
}

.page.dark-mode .follow-btn-text {
	color: #FB7299;
}
</style>