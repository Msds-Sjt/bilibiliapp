<template>
	<view class="page" :class="{ 'dark-mode': isDarkMode }">
		<!-- 顶部导航栏（仅已登录显示） -->
		<view v-if="isLogin" class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<text class="nav-title">我的</text>
			<view class="nav-right">
				<view class="nav-icon-wrap" @click="handleLive">
					<text class="nav-icon live-icon"></text>
				</view>
				<view class="nav-icon-wrap" @click="handleScan">
					<text class="nav-icon scan-icon"></text>
				</view>
				<view class="nav-icon-wrap" @click="handleShop">
					<text class="nav-icon shop-icon"></text>
				</view>
				<view class="nav-icon-wrap" @click="toggleDarkMode">
					<text class="nav-icon dark-mode-icon" :class="{ 'dark-mode-active': isDarkMode }">🌙</text>
				</view>
			</view>
		</view>
		
		<!-- 内容区域 -->
		<scroll-view 
			class="content-scroll" 
			scroll-y 
			:style="{ top: (isLogin ? headerHeight : statusBarHeight) + 'px' }"
		>
			<!-- ===== 未登录状态 ===== -->
			<view v-if="!isLogin" class="login-guide">
				<text class="login-guide-title">登录即可体验完整功能</text>
				<view class="login-guide-btn" @click="goLogin">
					<text class="login-guide-btn-text">本机号码一键登录</text>
				</view>
				<view class="login-guide-other" @click="goLogin">
					<text class="login-guide-other-text">其他手机号登录 ›</text>
				</view>
				<view class="login-guide-agreement">
					<text class="login-guide-agreement-text">
						我已阅读并同意<text class="login-guide-link">用户协议</text>、<text class="login-guide-link">隐私政策</text>和<text class="login-guide-link">联通统一认证服务条款</text>，未注册绑定的手机号验证成功后将自动注册
					</text>
				</view>
			</view>
			
			<!-- ===== 已登录状态 ===== -->
			<view v-else>
				<!-- 用户信息头部 -->
				<view class="user-header">
					<view class="user-left">
						<view class="avatar-wrapper">
							<view class="avatar-border"></view>
							<image class="user-avatar" :src="user.avatar" mode="aspectFill" />
						</view>
						<view class="user-info">
							<view class="user-name-row">
								<text class="user-name">{{ user.username }}</text>
								<text class="edit-icon">✏️</text>
								<text class="level-badge animate-pulse">LV{{ user.level }}</text>
							</view>
							<view class="user-balance">
								<text class="balance-item">B币：{{ user.bCoin }}</text>
								<text class="balance-item">硬币：{{ user.coin }}</text>
							</view>
						</view>
					</view>
					<view class="user-right">
						<text class="space-text">空间 ›</text>
					</view>
				</view>
				
				<!-- 会员状态 -->
				<view class="user-stats">
					<view class="stat-item" @click="handleStatClick('dynamic')">
						<text class="stat-num">{{ user.dynamic }}</text>
						<text class="stat-label">动态</text>
					</view>
					<view class="stat-divider"></view>
					<view class="stat-item" @click="handleStatClick('following')">
						<text class="stat-num">{{ user.following }}</text>
						<text class="stat-label">关注</text>
					</view>
					<view class="stat-divider"></view>
					<view class="stat-item" @click="handleStatClick('follower')">
						<text class="stat-num">{{ user.follower }}</text>
						<text class="stat-label">粉丝</text>
					</view>
				</view>
				
				<!-- 大会员卡片 -->
				<view class="vip-card" @click="handleMenu({name:'大会员中心'})">
					<view class="vip-card-left">
						<text class="vip-icon">大</text>
						<view class="vip-card-info">
							<text class="vip-card-title" :class="{ expired: user.vipExpired }">
								{{ user.vipExpired ? '您的大会员已过期' : 'Bilibili 大会员' }}
							</text>
							<text class="vip-card-desc">
								{{ user.vipExpired ? '戳我领红包开通大会员 ›' : '有效期至 ' + user.vipExpire }}
							</text>
						</view>
					</view>
					<view class="vip-card-btn">
						<text class="vip-btn-text">大会员中心</text>
					</view>
				</view>
				
				<!-- 快捷功能 -->
				<view class="quick-actions">
					<view class="quick-item" v-for="(item, index) in quickActions" :key="index" @click="handleMenu(item)">
						<view class="quick-icon-wrap">
							<text class="quick-icon quick-svg-icon" :class="'icon-' + item.icon"></text>
							<text v-if="item.badge" class="quick-badge">{{ item.badge }}</text>
						</view>
						<text class="quick-name">{{ item.name }}</text>
					</view>
				</view>
				
				<!-- 发布视频卡片 -->
				<view class="publish-card" @click="openPublishPopup">
					<view class="publish-left">
						<text class="publish-tag">UP</text>
						<view class="publish-info">
							<text class="publish-title">发布你的第一个视频</text>
							<text class="publish-desc">领限定头像挂件，赢活动奖金</text>
						</view>
					</view>
					<view class="publish-btn">
						<text class="publish-btn-text">有奖发布</text>
					</view>
				</view>
				
				<!-- 我的服务 -->
				<view class="service-section">
					<view class="section-title">我的服务</view>
					<view class="service-grid">
						<view class="service-item" v-for="(item, index) in serviceMenus" :key="index" @click="handleMenu(item)">
							<text class="service-icon service-svg-icon" :class="'svc-' + item.icon"></text>
							<text class="service-name">{{ item.name }}</text>
						</view>
					</view>
				</view>
				
				<!-- 更多服务 -->
				<view class="service-section">
					<view class="section-title">更多服务</view>
					<view class="more-list">
						<view class="more-item" v-for="(item, index) in moreMenus" :key="index" @click="handleMenu(item)">
							<text class="more-icon service-svg-icon" :class="'svc-' + item.icon"></text>
							<text class="more-name">{{ item.name }}</text>
							<text class="more-arrow">›</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 底部留白 -->
			<view class="bottom-space"></view>
		</scroll-view>
		
		<!-- 数据列表弹窗 -->
		<view v-if="showStatPopup" class="stat-popup-mask" @click="closeStatPopup">
			<view class="stat-popup" @click.stop>
				<view class="stat-popup-header">
					<text class="stat-popup-title">{{ statPopupTitle }}</text>
					<text class="stat-popup-close" @click="closeStatPopup">×</text>
				</view>
				<view class="stat-popup-list">
					<view class="stat-popup-item" v-for="(item, index) in statPopupData" :key="index" @click="handleStatItem(item)">
						<image class="stat-popup-avatar" :src="item.avatar" mode="aspectFill" />
						<view class="stat-popup-info">
							<text class="stat-popup-name">{{ item.name }}</text>
							<text class="stat-popup-desc">{{ item.desc }}</text>
						</view>
						<view v-if="statPopupType === 'following'" class="stat-popup-follow-btn">
							<text class="follow-btn-text">已关注</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 发布投稿弹窗 -->
		<view v-if="showPublishPopup" class="publish-popup-mask" @click="closePublishPopup">
			<view class="publish-popup" @click.stop>
				<view class="publish-popup-header">
					<text class="publish-popup-title">投稿</text>
					<text class="publish-popup-close" @click="closePublishPopup">×</text>
				</view>
				<view class="publish-options">
					<view class="publish-option" @click="handlePublish('视频投稿')">
						<view class="publish-option-icon">🎬</view>
						<text class="publish-option-text">视频投稿</text>
					</view>
					<view class="publish-option" @click="handlePublish('开直播')">
						<view class="publish-option-icon">📡</view>
						<text class="publish-option-text">开直播</text>
					</view>
					<view class="publish-option" @click="handlePublish('发布文章')">
						<view class="publish-option-icon">📝</view>
						<text class="publish-option-text">发布文章</text>
					</view>
					<view class="publish-option" @click="handlePublish('音频投稿')">
						<view class="publish-option-icon">🎵</view>
						<text class="publish-option-text">音频投稿</text>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 悬浮发布按钮 -->
		<view class="floating-publish" @click="goPublish">
			<text class="floating-publish-icon">+</text>
		</view>
	<custom-tab-bar />
</view>
</template>

<script>
import { getCurrentAccount, logout } from '@/data/users.js'
import CustomTabBar from '@/components/custom-tab-bar/custom-tab-bar.vue'

export default {
	components: { CustomTabBar },
	data() {
		return {
			isLogin: false,
			user: null,
			statusBarHeight: 0,
			headerHeight: 0,
			isDarkMode: false,
			// 弹窗控制
			showStatPopup: false,
			showPublishPopup: false,
			statPopupType: '',
			statPopupTitle: '',
			statPopupData: [],
			// 快捷功能数据
			quickActions: [
				{ icon: 'offline-cache', name: '离线缓存', badge: '' },
				{ icon: 'history', name: '历史记录', badge: '12' },
				{ icon: 'favorite', name: '我的收藏', badge: '3' },
				{ icon: 'watch-later', name: '稍后再看', badge: '' }
			],
			serviceMenus: [
				{ icon: 'course', name: '我的课程' },
				{ icon: 'free-data', name: '免流量服务' },
				{ icon: 'outfit', name: '个性装扮' },
				{ icon: 'wallet', name: '我的钱包' },
				{ icon: 'game', name: '游戏中心' },
				{ icon: 'shop', name: '会员购中心' },
				{ icon: 'live', name: '我的直播' },
				{ icon: 'comic', name: '漫画' },
				{ icon: 'promo', name: '必火推广' },
				{ icon: 'creator', name: '创作中心' },
				{ icon: 'community', name: '社区中心' },
				{ icon: 'charity', name: '哔哩哔哩公益' },
				{ icon: 'workshop', name: '工房' },
				{ icon: 'energy', name: '能量加油站' }
			],
			moreMenus: [
				{ icon: 'customer-service', name: '联系客服' },
				{ icon: 'listen-video', name: '听视频' },
				{ icon: 'teen-protect', name: '未成年人守护' },
				{ icon: 'settings', name: '设置' }
			]
		}
	},
	onShow() {
		const isLogin = uni.getStorageSync('isLogin')
		this.isLogin = !!isLogin
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode
		})
		if (this.isLogin) {
			this.user = getCurrentAccount()
		}
	},
	onLoad() {
		const systemInfo = uni.getSystemInfoSync()
		this.statusBarHeight = systemInfo.statusBarHeight
		this.headerHeight = systemInfo.statusBarHeight + 44
	},
	methods: {
		goLogin() {
			uni.navigateTo({ url: '/pages/login/login' })
		},
		handleMenu(item) {
			if (item.name === '设置') {
				uni.navigateTo({ url: '/pages/settings/settings' })
			} else if (item.name === '联系客服') {
				uni.navigateTo({ url: '/pages/customer-service/customer-service' })
			} else if (item.name === '未成年人守护') {
				uni.navigateTo({ url: '/pages/teen-protect/teen-protect' })
			} else {
				uni.showToast({ title: item.name, icon: 'none' })
			}
		},
		// 投屏
		handleLive() {
			uni.showToast({ title: '投屏', icon: 'none' })
		},
		// 扫一扫
		handleScan() {
			uni.showToast({ title: '扫一扫', icon: 'none' })
		},
		// 装扮商城
		handleShop() {
			uni.navigateTo({ url: '/pages/collection/collection' })
		},
		// 夜间模式切换
		toggleDarkMode() {
			this.isDarkMode = !this.isDarkMode
			uni.setStorageSync('isDarkMode', String(this.isDarkMode))
			// 发送全局事件通知其他页面
			uni.$emit('darkModeChange', this.isDarkMode)
			uni.showToast({
				title: this.isDarkMode ? '夜间模式已开启' : '日间模式已开启',
				icon: 'none',
				duration: 1500
			})
		},
		handleLogout() {
			uni.showModal({
				title: '提示',
				content: '确定要退出登录吗？',
				success: (res) => {
					if (res.confirm) {
						logout()
						this.isLogin = false
						this.user = null
						uni.showToast({ title: '已退出登录', icon: 'none' })
					}
				}
			})
		},
		// 点击粉丝/关注/动态
		handleStatClick(type) {
			this.statPopupType = type
			const mockData = {
				dynamic: {
					title: '动态',
					data: [
						{ name: '影视剪辑大师', desc: '2小时前发布新视频', avatar: 'https://picsum.photos/80/80?random=201' },
						{ name: '技术小站', desc: '4小时前分享了文章', avatar: 'https://picsum.photos/80/80?random=202' },
						{ name: '美食日常', desc: '6小时前发了动态', avatar: 'https://picsum.photos/80/80?random=203' }
					]
				},
				following: {
					title: '关注 (106)',
					data: [
						{ name: '影视剪辑大师', desc: '影视剪辑 | 86万粉丝', avatar: 'https://picsum.photos/80/80?random=211' },
						{ name: '技术小站', desc: '编程教程 | 52万粉丝', avatar: 'https://picsum.photos/80/80?random=212' },
						{ name: '原神官方', desc: '游戏资讯 | 1200万粉丝', avatar: 'https://picsum.photos/80/80?random=213' },
						{ name: '半佛仙人', desc: '商业分析 | 680万粉丝', avatar: 'https://picsum.photos/80/80?random=214' },
						{ name: '罗翔说刑法', desc: '知识科普 | 2800万粉丝', avatar: 'https://picsum.photos/80/80?random=215' }
					]
				},
				follower: {
					title: '粉丝 (0)',
					data: [
						{ name: '还没有粉丝哦', desc: '快去发布视频吸引粉丝吧', avatar: 'https://picsum.photos/80/80?random=221' }
					]
				}
			}
			this.statPopupTitle = mockData[type].title
			this.statPopupData = mockData[type].data
			this.showStatPopup = true
		},
		handleStatItem(item) {
			uni.showToast({ title: item.name, icon: 'none' })
			this.closeStatPopup()
		},
		closeStatPopup() {
			this.showStatPopup = false
		},
		// 跳转发布页
		goPublish() {
			uni.navigateTo({ url: '/pages/publish/publish' })
		},
		// 发布投稿弹窗
		openPublishPopup() {
			this.showPublishPopup = true
		},
		closePublishPopup() {
			this.showPublishPopup = false
		},
		handlePublish(type) {
			uni.showToast({ title: `${type}`, icon: 'none' })
			this.closePublishPopup()
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background-color: $bili-bg-color-page;
	min-height: 100vh;
}

/* 顶部导航栏 */
.nav-bar {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 100;
	background-color: $bili-bg-color;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 $bili-spacing-base;
	height: 44px;
}

.nav-title {
	font-size: $bili-font-size-lg;
	font-weight: bold;
	color: $bili-text-color;
}

.nav-right {
	display: flex;
	align-items: center;
}

.nav-icon-wrap {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 48rpx;
	height: 48rpx;
	margin-left: 32rpx;
}

.nav-icon {
	font-size: 40rpx;
	color: #666;
}

.nav-icon-badge {
	position: absolute;
	top: 2rpx;
	right: 2rpx;
	width: 10rpx;
	height: 10rpx;
	background-color: #FB7299;
	border-radius: 50%;
}

/* 投屏图标 */
.live-icon {
	width: 40rpx;
	height: 40rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M17 14l2 2 4-4"/></svg>') no-repeat center;
	background-size: contain;
}

/* 扫一扫图标 */
.scan-icon {
	width: 40rpx;
	height: 40rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="3" y1="12" x2="21" y2="12"/></svg>') no-repeat center;
	background-size: contain;
}

/* 会员购图标 */
.shop-icon {
	width: 40rpx;
	height: 40rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>') no-repeat center;
	background-size: contain;
}

/* 内容区域 */
.content-scroll {
	position: fixed;
	bottom: 50px;
	left: 0;
	right: 0;
	overflow-y: auto;
}

/* 未登录引导页 */
.login-guide {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	min-height: calc(100vh - 100rpx);
	padding: 0 $bili-spacing-xl;
}

.login-guide-title {
	font-size: $bili-font-size-xl;
	font-weight: bold;
	color: $bili-text-color;
	margin-bottom: 60rpx;
}

.login-guide-btn {
	width: 80%;
	background-color: $bili-color-primary;
	border-radius: $bili-radius-lg;
	padding: 24rpx 0;
	text-align: center;
	margin-bottom: 40rpx;
}

.login-guide-btn-text {
	font-size: $bili-font-size-base;
	color: #fff;
}

.login-guide-other {
	margin-bottom: 80rpx;
}

.login-guide-other-text {
	font-size: $bili-font-size-sm;
	color: $bili-text-color-secondary;
}

.login-guide-agreement {
	padding: 0 $bili-spacing-xl;
	text-align: center;
}

.login-guide-agreement-text {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	line-height: 1.6;
}

.login-guide-link {
	color: $bili-color-primary;
}

/* 用户信息头部 */
.user-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: $bili-spacing-lg $bili-spacing-base;
	background-color: $bili-bg-color;
}

.user-left {
	display: flex;
	align-items: center;
}

/* 头像边框动效 */
.avatar-wrapper {
	position: relative;
	width: 120rpx;
	height: 120rpx;
}

.avatar-border {
	position: absolute;
	top: -4rpx;
	left: -4rpx;
	right: -4rpx;
	bottom: -4rpx;
	border-radius: $bili-radius-circle;
	background: linear-gradient(135deg, #FB7299, #FF9BAA, #FB7299);
	animation: border-rotate 3s linear infinite;
}

.avatar-wrapper::before {
	content: '';
	position: absolute;
	top: -4rpx;
	left: -4rpx;
	right: -4rpx;
	bottom: -4rpx;
	border-radius: $bili-radius-circle;
	background: linear-gradient(135deg, #FB7299, #FF9BAA, #FB7299);
	animation: border-pulse 2s ease-in-out infinite;
}

.user-avatar {
	position: relative;
	z-index: 2;
	width: 120rpx;
	height: 120rpx;
	border-radius: $bili-radius-circle;
}

@keyframes border-pulse {
	0%, 100% { opacity: 1; }
	50% { opacity: 0.6; }
}

@keyframes border-rotate {
	0% { transform: rotate(0deg); }
	100% { transform: rotate(360deg); }
}

/* LV等级动画 */
.level-badge {
	background-color: $bili-color-primary;
	color: #fff;
	font-size: 20rpx;
	padding: 2rpx 10rpx;
	border-radius: $bili-radius-sm;
	margin-left: $bili-spacing-sm;
}

.animate-pulse {
	animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
	0%, 100% { transform: scale(1); }
	50% { transform: scale(1.1); }
}

.user-info {
	margin-left: $bili-spacing-base;
}

.user-name-row {
	display: flex;
	align-items: center;
}

.user-name {
	font-size: $bili-font-size-xl;
	color: $bili-text-color;
	font-weight: bold;
}

.edit-icon {
	font-size: 28rpx;
	margin-left: $bili-spacing-xs;
}

.user-balance {
	display: flex;
	margin-top: 8rpx;
}

.balance-item {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	margin-right: $bili-spacing-lg;
}

.user-right {
	align-self: flex-start;
	padding-top: $bili-spacing-base;
}

.space-text {
	font-size: $bili-font-size-sm;
	color: $bili-text-color-secondary;
}

/* 会员状态 */
.user-stats {
	display: flex;
	align-items: center;
	justify-content: space-around;
	padding: $bili-spacing-lg $bili-spacing-base;
	background-color: $bili-bg-color;
	border-bottom: 1rpx solid $bili-border-color-light;
}

.stat-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	flex: 1;
}

.stat-num {
	font-size: $bili-font-size-lg;
	color: $bili-text-color;
	font-weight: bold;
}

.stat-label {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	margin-top: 4rpx;
}

.stat-divider {
	width: 1rpx;
	height: 40rpx;
	background-color: $bili-border-color-light;
}

/* 大会员卡片 */
.vip-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin: $bili-spacing-base;
	background: linear-gradient(135deg, #FF6B8A 0%, #FF4757 100%);
	border-radius: $bili-radius-lg;
	padding: $bili-spacing-lg;
}

.vip-card-left {
	display: flex;
	align-items: center;
}

.vip-icon {
	width: 48rpx;
	height: 48rpx;
	background-color: #fff;
	color: #FF4757;
	font-size: 24rpx;
	font-weight: bold;
	border-radius: $bili-radius-sm;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: $bili-spacing-base;
}

.vip-card-info {
	display: flex;
	flex-direction: column;
}

.vip-card-title {
	font-size: $bili-font-size-base;
	color: #fff;
	font-weight: bold;
}

.vip-card-title.expired {
	font-size: $bili-font-size-sm;
}

.vip-card-desc {
	font-size: $bili-font-size-xs;
	color: rgba(255,255,255,0.8);
	margin-top: 4rpx;
}

.vip-card-btn {
	background-color: rgba(255,255,255,0.3);
	border-radius: $bili-radius-lg;
	padding: 12rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.vip-btn-text {
	font-size: $bili-font-size-sm;
	color: #fff;
	text-align: center;
}

/* 快捷功能 */
.quick-actions {
	display: flex;
	background-color: $bili-bg-color;
	margin: 0 $bili-spacing-base $bili-spacing-base;
	border-radius: $bili-radius-lg;
	padding: $bili-spacing-lg 0;
}

.quick-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	position: relative;
}

.quick-icon-wrap {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
}

.quick-icon {
	font-size: 48rpx;
	transition: transform 0.2s ease;
}

/* SVG 快捷图标 */
.quick-svg-icon {
	width: 64rpx;
	height: 64rpx;
	background-size: contain;
	background-repeat: no-repeat;
	background-position: center;
}

.icon-offline-cache {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%234A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><polyline points="9 14 12 17 15 14"/></svg>');
}

.icon-history {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%234A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/><polyline points="12 7 12 12 16 14"/></svg>');
}

.icon-favorite {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%234A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>');
}

.icon-watch-later {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%234A90D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/><polyline points="21 3 21 9 15 9"/><polygon points="10 8 16 12 10 16 10 8" fill="%234A90D9" stroke="none"/></svg>');
}

.quick-item:active .quick-icon {
	transform: scale(1.2);
}

/* 角标 */
.quick-badge {
	position: absolute;
	top: -8rpx;
	right: -12rpx;
	min-width: 28rpx;
	height: 28rpx;
	line-height: 28rpx;
	background-color: $bili-color-error;
	color: #fff;
	font-size: 20rpx;
	text-align: center;
	border-radius: 14rpx;
	padding: 0 6rpx;
	z-index: 1;
}

.quick-name {
	font-size: $bili-font-size-xs;
	color: $bili-text-color;
	margin-top: $bili-spacing-xs;
}

/* 发布视频卡片 */
.publish-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin: 0 $bili-spacing-base $bili-spacing-base;
	background-color: #FFF5F5;
	border-radius: $bili-radius-lg;
	padding: $bili-spacing-lg;
}

.publish-left {
	display: flex;
	align-items: center;
}

.publish-tag {
	background-color: $bili-color-primary;
	color: #fff;
	font-size: 20rpx;
	font-weight: bold;
	padding: 4rpx 10rpx;
	border-radius: $bili-radius-sm;
	margin-right: $bili-spacing-base;
}

.publish-info {
	display: flex;
	flex-direction: column;
}

.publish-title {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	font-weight: bold;
}

.publish-desc {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	margin-top: 4rpx;
}

.publish-btn {
	background: linear-gradient(135deg, #FF6B8A 0%, #FF4757 100%);
	border-radius: $bili-radius-lg;
	padding: 12rpx 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.publish-btn-text {
	font-size: $bili-font-size-sm;
	color: #fff;
	text-align: center;
}

/* 我的服务 */
.service-section {
	margin: 0 $bili-spacing-base $bili-spacing-base;
	background-color: $bili-bg-color;
	border-radius: $bili-radius-lg;
}

.section-title {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	font-weight: bold;
	padding: $bili-spacing-lg $bili-spacing-base $bili-spacing-base;
}

.service-grid {
	display: flex;
	flex-wrap: wrap;
	padding: 0 $bili-spacing-base $bili-spacing-base;
}

.service-item {
	width: 25%;
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: $bili-spacing-base 0;
}

.service-icon {
	font-size: 48rpx;
	color: $bili-color-primary;
	transition: transform 0.2s ease;
}

/* SVG 服务图标 */
.service-svg-icon {
	width: 64rpx;
	height: 64rpx;
	background-size: contain;
	background-repeat: no-repeat;
	background-position: center;
}

.svc-course {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 19l-3 3-3-3"/><text x="12" y="14" text-anchor="middle" font-size="7" fill="%23FB7299" stroke="none" font-weight="bold">课</text></svg>');
}

.svc-free-data {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/><path d="M15 2v4h4"/><rect x="9" y="8" width="6" height="5" rx="1"/><line x1="10" y1="10" x2="14" y2="10"/><line x1="10" y1="12" x2="14" y2="12"/></svg>');
}

.svc-outfit {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>');
}

.svc-wallet {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"/><path d="M16 10h5a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5"/><circle cx="19" cy="12" r="1"/></svg>');
}

.svc-game {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h2"/><path d="M7 10v2"/><circle cx="16" cy="10" r="1.2" fill="%23FB7299" stroke="none"/><circle cx="19" cy="10" r="1.2" fill="%23FB7299" stroke="none"/><path d="M2 10c0-3 2.5-5 5-5 2 0 3.5 2 5 2s3-2 5-2c2.5 0 5 2 5 5 0 2.5-1.5 4-3.5 4h-1c-1.5 0-2.5-1-4-1s-2 1-3.5 1h-1C3.5 14 2 12.5 2 10z"/></svg>');
}

.svc-shop {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M9 11v2"/><path d="M12 11v2"/><path d="M15 11v2"/></svg>');
}

.svc-live {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" ry="2"/><circle cx="12" cy="12" r="3"/><path d="M8 19h8"/></svg>');
}

.svc-comic {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M12 19l-3 3-3-3"/><text x="12" y="14" text-anchor="middle" font-size="7" fill="%23FB7299" stroke="none" font-weight="bold">漫</text></svg>');
}

.svc-promo {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/><path d="M13 10l-2 3h3l-2 3"/></svg>');
}

.svc-creator {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 3a6 6 0 0 0-6 6c0 2.22 1.2 4.15 3 5.2V18h6v-3.8A6.003 6.003 0 0 0 12 3z"/></svg>');
}

.svc-community {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M20 3a2 2 0 0 1 2 2v5"/><line x1="8" y1="8" x2="14" y2="8"/><line x1="8" y1="11" x2="11" y2="11"/></svg>');
}

.svc-charity {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/><path d="M8 22c0-2 2-3 4-3s4 1 4 3"/></svg>');
}

.svc-workshop {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 9h3v11h6v-5h2v5h6V9h3z"/></svg>');
}

.svc-energy {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><path d="M12 8a2 2 0 0 0-2 2c0 1.5 2 3 2 3s2-1.5 2-3a2 2 0 0 0-2-2z"/><path d="M12 4v2"/><path d="M12 18v2"/><path d="M4 12h2"/><path d="M18 12h2"/><path d="M6.3 6.3l1.4 1.4"/><path d="M16.3 16.3l1.4 1.4"/><path d="M6.3 17.7l1.4-1.4"/><path d="M16.3 7.7l1.4-1.4"/></svg>');
}

.service-item:active .service-icon {
	transform: scale(1.2);
}

.service-name {
	font-size: $bili-font-size-xs;
	color: $bili-text-color;
	margin-top: $bili-spacing-xs;
}

/* 更多服务 */
.more-list {
	padding: 0 $bili-spacing-base;
}

.more-item {
	display: flex;
	align-items: center;
	padding: $bili-spacing-lg 0;
	border-bottom: 1rpx solid #F5F5F5;
}

.more-item:last-child {
	border-bottom: none;
}

.more-icon {
	width: 40rpx;
	height: 40rpx;
	margin-right: $bili-spacing-base;
	background-size: contain;
	background-repeat: no-repeat;
	background-position: center;
}

.more-name {
	flex: 1;
	font-size: $bili-font-size-base;
	color: $bili-text-color;
}

.more-arrow {
	font-size: $bili-font-size-lg;
	color: #CCCCCC;
}

.svc-customer-service {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>');
}

.svc-listen-video {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/><path d="M9 9v6"/><path d="M12 8v8"/><path d="M15 9v6"/></svg>');
}

.svc-teen-protect {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="2"/><path d="M12 13v3"/></svg>');
}

.svc-settings {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>');
}

.bottom-space {
	height: 40rpx;
}

/* ===== 弹窗样式 ===== */

/* 数据列表弹窗 */
.stat-popup-mask {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	z-index: 1000;
	display: flex;
	align-items: center;
	justify-content: center;
}

.stat-popup {
	width: 80%;
	max-height: 70vh;
	background-color: $bili-bg-color;
	border-radius: $bili-radius-lg;
	overflow: hidden;
}

.stat-popup-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: $bili-spacing-lg;
	border-bottom: 1rpx solid $bili-border-color-light;
}

.stat-popup-title {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	font-weight: bold;
}

.stat-popup-close {
	font-size: 40rpx;
	color: $bili-text-color-secondary;
	line-height: 1;
}

.stat-popup-list {
	max-height: 50vh;
	overflow-y: auto;
}

.stat-popup-item {
	display: flex;
	align-items: center;
	padding: $bili-spacing-base $bili-spacing-lg;
	border-bottom: 1rpx solid $bili-border-color-light;
}

.stat-popup-avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: $bili-radius-circle;
	flex-shrink: 0;
}

.stat-popup-info {
	flex: 1;
	margin-left: $bili-spacing-base;
	display: flex;
	flex-direction: column;
}

.stat-popup-name {
	font-size: $bili-font-size-sm;
	color: $bili-text-color;
}

.stat-popup-desc {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
	margin-top: 4rpx;
}

.stat-popup-follow-btn {
	background-color: $bili-bg-color-page;
	border-radius: $bili-radius-sm;
	padding: 4rpx 16rpx;
	flex-shrink: 0;
}

.follow-btn-text {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
}

/* 发布投稿弹窗 */
.publish-popup-mask {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	z-index: 1000;
	display: flex;
	align-items: flex-end;
}

.publish-popup {
	width: 100%;
	background-color: $bili-bg-color;
	border-radius: $bili-radius-lg $bili-radius-lg 0 0;
	padding: $bili-spacing-lg $bili-spacing-base;
}

.publish-popup-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: $bili-spacing-lg;
}

.publish-popup-title {
	font-size: $bili-font-size-lg;
	color: $bili-text-color;
	font-weight: bold;
}

.publish-popup-close {
	font-size: 40rpx;
	color: $bili-text-color-secondary;
	line-height: 1;
}

.publish-options {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-around;
	padding-bottom: $bili-spacing-lg;
}

.publish-option {
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 20%;
	margin-bottom: $bili-spacing-lg;
}

.publish-option-icon {
	font-size: 60rpx;
	margin-bottom: $bili-spacing-xs;
}

.publish-option-text {
	font-size: $bili-font-size-xs;
	color: $bili-text-color;
	text-align: center;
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
	background-color: #1a1a1a;
	transition: background-color 0.3s ease;
}

.page.dark-mode .nav-bar {
	background-color: #2a2a2a;
}

.page.dark-mode .nav-title {
	color: #f5f5f5;
}

.page.dark-mode .nav-icon {
	color: #e0e0e0;
}

.page.dark-mode .user-header {
	background-color: #2a2a2a;
}

.page.dark-mode .user-name {
	color: #f5f5f5;
}

.page.dark-mode .user-balance {
	color: #888;
}

.page.dark-mode .balance-item {
	color: #e0e0e0;
}

.page.dark-mode .space-text {
	color: #888;
}

.page.dark-mode .user-stats {
	background-color: #2a2a2a;
}

.page.dark-mode .stat-num {
	color: #f5f5f5;
}

.page.dark-mode .stat-label {
	color: #888;
}

.page.dark-mode .stat-divider {
	background-color: #3a3a3a;
}

.page.dark-mode .vip-card {
	background-color: #2a2a2a;
}

.page.dark-mode .vip-card-title {
	color: #f5f5f5;
}

.page.dark-mode .vip-card-desc {
	color: #888;
}

.page.dark-mode .menu-section {
	background-color: #2a2a2a;
}

.page.dark-mode .menu-title {
	color: #f5f5f5;
}

.page.dark-mode .menu-item-text {
	color: #e0e0e0;
}

.page.dark-mode .menu-arrow {
	color: #b0b0b0;
}

.page.dark-mode .quick-name {
	color: #e0e0e0;
}

.page.dark-mode .stat-num {
	color: #f5f5f5;
}

.page.dark-mode .stat-label {
	color: #b0b0b0;
}

.page.dark-mode .login-guide {
	background-color: #1a1a1a;
}

.page.dark-mode .login-guide-title {
	color: #f5f5f5;
}

.page.dark-mode .login-guide-other-text {
	color: #b0b0b0;
}

.page.dark-mode .login-guide-agreement-text {
	color: #b0b0b0;
}

.page.dark-mode .publish-card {
	background-color: #2d1a1a;
}

.page.dark-mode .publish-tag {
	background-color: #FB7299;
}

.page.dark-mode .publish-title {
	color: #f5f5f5;
}

.page.dark-mode .publish-desc {
	color: #b0b0b0;
}

.page.dark-mode .publish-btn {
	background: linear-gradient(135deg, #FF6B8A 0%, #FF4757 100%);
}

.page.dark-mode .publish-btn-text {
	color: #fff;
}

.page.dark-mode .vip-card-btn {
	background-color: rgba(255, 255, 255, 0.2);
}

.page.dark-mode .vip-card-btn-text {
	color: #f5f5f5;
}

.page.dark-mode .menu-section-title {
	color: #f5f5f5;
}
</style>