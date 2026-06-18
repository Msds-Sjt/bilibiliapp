<template>
	<view class="page">
		<!-- 自定义导航栏 -->
		<view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-content">
				<view class="nav-back" @click="goBack">
					<text class="nav-back-icon">‹</text>
				</view>
				<text class="nav-title">客服中心</text>
				<view class="nav-more">
					<text class="nav-more-icon">⋮</text>
				</view>
			</view>
		</view>

		<scroll-view scroll-y class="scroll-content" :style="{ marginTop: (statusBarHeight + 44) + 'px' }">
			<!-- 自助服务 -->
			<view class="section">
				<view class="section-title">自助服务</view>
				<view class="self-service-grid">
					<view class="self-service-item" v-for="(item, index) in selfServices" :key="index">
						<view class="self-service-icon-wrap" :style="{ background: item.bgColor }">
							<view class="self-service-icon" :class="'self-icon-' + item.iconClass"></view>
						</view>
						<text class="self-service-name">{{ item.name }}</text>
					</view>
				</view>
			</view>

			<!-- 猜你想问 -->
			<view class="section">
				<view class="section-title">猜你想问</view>
				<view class="faq-tabs">
					<view class="faq-tab" :class="{ active: activeTab === index }" v-for="(tab, index) in faqTabs" :key="index" @click="activeTab = index">
						<text class="faq-tab-text" :class="{ active: activeTab === index }">{{ tab }}</text>
					</view>
				</view>
				<view class="faq-list">
					<view class="faq-item" v-for="(item, index) in faqList" :key="index">
						<view class="faq-item-content" @click="toggleFaq(index)">
							<text class="faq-item-text">{{ item }}</text>
							<text class="faq-item-arrow" :class="{ expanded: expandedFaq === index }">›</text>
						</view>
					</view>
				</view>
				<view class="faq-more">
					<text class="faq-more-text">更多问题请前往 <text class="faq-more-link">帮助中心</text> 查看</text>
				</view>
			</view>

			<!-- 联系客服 -->
			<view class="section">
				<view class="section-title">联系客服</view>
				<view class="contact-desc">
					<text class="contact-desc-text">点击分类可以查看更多具体问题哦</text>
				</view>
				<view class="contact-list">
					<view class="contact-item" v-for="(item, index) in contactCategories" :key="index">
						<view class="contact-item-header" @click="toggleContact(index)">
							<view class="contact-item-left">
								<view class="contact-icon" :style="{ background: item.bgColor }">
									<text v-if="item.iconText" class="contact-icon-label">{{ item.iconText }}</text>
									<view v-else class="contact-icon-svg" :class="'contact-icon-' + item.iconClass"></view>
								</view>
								<view class="contact-item-info">
									<text class="contact-item-name">{{ item.name }}</text>
									<text class="contact-item-desc">{{ item.desc }}</text>
								</view>
							</view>
							<text class="contact-item-arrow" :class="{ expanded: expandedContact === index }">›</text>
						</view>
					</view>
				</view>
			</view>

			<!-- 底部热线 -->
			<view class="hotline-section">
				<text class="hotline-text">会员购问题客服热线：4006262233转2</text>
				<text class="hotline-text">大会员问题客服热线：4006262233转1</text>
				<text class="hotline-time">热线受理时间：10:00-18:00</text>
			</view>

			<view class="bottom-space"></view>
		</scroll-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				statusBarHeight: 0,
				activeTab: 0,
				expandedFaq: -1,
				expandedContact: -1,
				faqTabs: ['猜你想问', '账号相关', '付费增值', '平板相关'],
				faqList: [
					'我要如何投稿？',
					'如何换绑手机号？',
					'哔哩哔哩游戏账号如何找回？',
					'预售商品什么时候发出？什么时候补款呢？',
					'游戏中心在哪里呢？'
				],
				selfServices: [
					{ name: '历史留言', iconClass: 'history', bgColor: '#FFF3E0' },
					{ name: '账号找回申诉', iconClass: 'account-recover', bgColor: '#FCE4EC' },
					{ name: '社区违规申诉', iconClass: 'community-report', bgColor: '#FCE4EC' },
					{ name: '稿件申诉', iconClass: 'work-report', bgColor: '#FFF8E1' },
					{ name: '手机换绑', iconClass: 'phone-change', bgColor: '#FCE4EC' },
					{ name: '游戏账号问题', iconClass: 'game-account', bgColor: '#E3F2FD' },
					{ name: '大会员续费', iconClass: 'vip-renew', bgColor: '#FCE4EC' },
					{ name: '账号注销', iconClass: 'account-cancel', bgColor: '#FFF8E1' }
				],
				contactCategories: [
					{ name: 'UP主服务', desc: 'UP主视频创作/审核/推广等问题', iconClass: 'up', iconText: 'UP', bgColor: '#FB7299' },
					{ name: '付费增值', desc: '大会员/漫画/游戏/收藏集等个人消费', iconClass: 'pay', bgColor: '#FF9800' },
					{ name: '会员购电商', desc: '周边/订单/魔力票/票务发货等问题', iconClass: 'shop', bgColor: '#FB7299' },
					{ name: '社区互动', desc: '视频、私信、评论等功能的举报或申诉', iconClass: 'community', bgColor: '#FB7299' },
					{ name: '账号', desc: '账号登录/认证/封禁/手机号等问题', iconClass: 'account', bgColor: '#FB7299' },
					{ name: '播放相关', desc: '视频观看/搜索/推荐等问题', iconClass: 'play', bgColor: '#FB7299' },
					{ name: '直播', desc: '直播间开播/审核/观看/互动等问题', iconClass: 'live', bgColor: '#FB7299' },
					{ name: '公益/能量加油站', desc: '哔哩哔哩公益/能量加油站', iconClass: 'charity', bgColor: '#FB7299' }
				]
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
			toggleFaq(index) {
				this.expandedFaq = this.expandedFaq === index ? -1 : index
			},
			toggleContact(index) {
				this.expandedContact = this.expandedContact === index ? -1 : index
			}
		}
	}
</script>

<style lang="scss" scoped>
	$primary: #FB7299;

	.page {
		min-height: 100vh;
		background: #F5F5F5;
	}

	/* 导航栏 */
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

	.nav-more {
		width: 60rpx;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.nav-more-icon {
		font-size: 32rpx;
		color: #333;
	}

	/* 滚动内容 */
	.scroll-content {
		min-height: calc(100vh);
	}

	/* 通用section */
	.section {
		background: #FFFFFF;
		margin-top: 16rpx;
		padding: 24rpx 24rpx 16rpx;
	}

	.section-title {
		font-size: 32rpx;
		font-weight: 600;
		color: #333;
		margin-bottom: 24rpx;
	}

	/* 自助服务 */
	.self-service-grid {
		display: flex;
		flex-wrap: wrap;
	}

	.self-service-item {
		width: 25%;
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-bottom: 24rpx;
	}

	.self-service-icon-wrap {
		width: 88rpx;
		height: 88rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 12rpx;
	}

	.self-service-icon {
		width: 44rpx;
		height: 44rpx;
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center;
	}

	/* 自助服务图标 SVG */
	.self-icon-history {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FF9800" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>');
	}

	.self-icon-account-recover {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/><path d="M9 10l3-3 3 3"/></svg>');
	}

	.self-icon-community-report {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>');
	}

	.self-icon-work-report {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FFB300" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>');
	}

	.self-icon-phone-change {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/><path d="M16 12l-4 4-4-4"/></svg>');
	}

	.self-icon-game-account {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%2342A5F5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/><rect x="2" y="6" width="20" height="12" rx="6"/></svg>');
	}

	.self-icon-vip-renew {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>');
	}

	.self-icon-account-cancel {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FFB300" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>');
	}

	.self-service-name {
		font-size: 22rpx;
		color: #666;
		text-align: center;
	}

	/* 猜你想问 */
	.faq-tabs {
		display: flex;
		margin-bottom: 20rpx;
	}

	.faq-tab {
		padding: 10rpx 24rpx;
		border-radius: 24rpx;
		margin-right: 16rpx;
		background: #F5F5F5;
	}

	.faq-tab.active {
		background: #FFF0F5;
	}

	.faq-tab-text {
		font-size: 24rpx;
		color: #999;
	}

	.faq-tab-text.active {
		color: $primary;
	}

	.faq-list {
		border-top: 1rpx solid #F0F0F0;
	}

	.faq-item {
		border-bottom: 1rpx solid #F0F0F0;
	}

	.faq-item-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 28rpx 0;
	}

	.faq-item-text {
		font-size: 28rpx;
		color: #333;
		flex: 1;
	}

	.faq-item-arrow {
		font-size: 32rpx;
		color: #CCC;
		transition: transform 0.3s;
		margin-left: 16rpx;
	}

	.faq-item-arrow.expanded {
		transform: rotate(90deg);
	}

	.faq-more {
		padding: 20rpx 0 8rpx;
	}

	.faq-more-text {
		font-size: 24rpx;
		color: #999;
	}

	.faq-more-link {
		color: $primary;
	}

	/* 联系客服 */
	.contact-desc {
		margin-bottom: 16rpx;
	}

	.contact-desc-text {
		font-size: 24rpx;
		color: #999;
	}

	.contact-list {
		border-top: 1rpx solid #F0F0F0;
	}

	.contact-item {
		border-bottom: 1rpx solid #F0F0F0;
	}

	.contact-item-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 24rpx 0;
	}

	.contact-item-left {
		display: flex;
		align-items: center;
		flex: 1;
	}

	.contact-icon {
		width: 56rpx;
		height: 56rpx;
		border-radius: 12rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 20rpx;
		flex-shrink: 0;
	}

	.contact-icon-svg {
		width: 32rpx;
		height: 32rpx;
		background-size: contain;
		background-repeat: no-repeat;
		background-position: center;
	}

	.contact-icon-label {
		font-size: 22rpx;
		font-weight: 700;
		color: #FFFFFF;
	}

	/* 联系客服图标 SVG */
	.contact-icon-up {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><text x="4" y="17" font-size="12" font-weight="bold" fill="white" font-family="sans-serif">UP</text></svg>');
	}

	.contact-icon-pay {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>');
	}

	.contact-icon-shop {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>');
	}

	.contact-icon-community {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>');
	}

	.contact-icon-account {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>');
	}

	.contact-icon-play {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>');
	}

	.contact-icon-live {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>');
	}

	.contact-icon-charity {
		background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>');
	}

	.contact-item-info {
		display: flex;
		flex-direction: column;
	}

	.contact-item-name {
		font-size: 28rpx;
		color: #333;
		margin-bottom: 6rpx;
	}

	.contact-item-desc {
		font-size: 22rpx;
		color: #999;
	}

	.contact-item-arrow {
		font-size: 32rpx;
		color: #CCC;
		transition: transform 0.3s;
		margin-left: 16rpx;
	}

	.contact-item-arrow.expanded {
		transform: rotate(90deg);
	}

	/* 热线 */
	.hotline-section {
		background: #FFFFFF;
		margin-top: 16rpx;
		padding: 24rpx;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.hotline-text {
		font-size: 24rpx;
		color: #999;
		margin-bottom: 8rpx;
	}

	.hotline-time {
		font-size: 24rpx;
		color: #999;
	}

	.bottom-space {
		height: 40rpx;
	}
</style>
