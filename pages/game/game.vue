<template>
	<view class="page" :class="{ 'dark-mode': isDarkMode }">
		<!-- 精选页 -->
		<view v-if="currentTab === 0" class="tab-content">
			<!-- 顶部搜索栏 -->
			<view class="search-bar">
				<view class="search-back" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<view class="search-input-wrap">
					<image class="search-icon-img" src="/static/game/search.png" mode="aspectFit" />
					<text class="search-placeholder">碧蓝航线</text>
				</view>
				<view class="search-bell" @click="handleNotification">
					<image class="bell-icon-img" src="/static/game/bell.png" mode="aspectFit" />
				</view>
			</view>

			<!-- 标签栏 -->
			<view class="tab-bar">
				<view class="tab-bar-left">
					<view 
						v-for="(tab, index) in tabs" 
						:key="index" 
						class="tab-item"
						:class="{ active: currentSubTab === index }"
						@click="currentSubTab = index"
					>
						<text class="tab-text">{{ tab }}</text>
						<view v-if="currentSubTab === index" class="tab-line"></view>
					</view>
				</view>
				<view class="tab-bar-right">
					<view class="tab-search" @click="handleSearch">
						<image class="tab-search-icon" src="/static/game/search.png" mode="aspectFit" />
					</view>
					<view class="tab-bell" @click="handleNotification">
						<image class="tab-bell-icon" src="/static/game/bell.png" mode="aspectFit" />
					</view>
				</view>
			</view>

			<!-- 内容区 -->
			<scroll-view class="content-scroll" scroll-y :show-scrollbar="false">
				<!-- 推荐页 -->
				<view v-if="currentSubTab === 0">
					<!-- 顶部轮播横幅 -->
					<view class="top-banner">
						<swiper 
							class="top-banner-swiper" 
							:autoplay="true" 
							:interval="3000" 
							:circular="true" 
							:indicator-dots="false"
							@change="onBannerChange"
						>
							<swiper-item v-for="(item, index) in bannerList" :key="index">
								<view class="top-banner-image">
									<image class="banner-img" :src="item.banner" mode="aspectFill" />
									<view class="banner-info">
										<text class="banner-game-name">{{ item.gameName }}</text>
										<text class="banner-title">{{ item.title }}</text>
										<text class="banner-sub">{{ item.sub }}</text>
									</view>
									<view class="banner-reserve">
										<image class="reserve-icon" :src="item.icon" mode="aspectFill" />
										<view class="reserve-btn" @click="onBannerAction(index)">
											<text class="reserve-text">{{ item.actionText }}</text>
										</view>
									</view>
								</view>
							</swiper-item>
						</swiper>
						<!-- 轮播指示点 -->
						<view class="banner-dots">
							<view class="dot" :class="{ active: currentBannerIndex === index }" v-for="(item, index) in bannerList" :key="index"></view>
						</view>
					</view>

					<!-- 推荐游戏 -->
					<view class="recommend-section">
						<view class="section-header">
							<text class="section-title">推荐游戏</text>
							<text class="section-more">更多 ›</text>
						</view>
						<view class="recommend-list">
							<view class="recommend-item" v-for="(item, index) in recommendGames" :key="index">
								<image class="recommend-icon" :src="item.icon" mode="aspectFill" />
								<view class="recommend-info">
									<text class="recommend-name">{{ item.name }}</text>
									<text class="recommend-tags">{{ item.tags }}</text>
									<view class="recommend-rating">
										<text class="rating-star">★</text>
										<text class="rating-num">{{ item.rating }}</text>
									</view>
								</view>
								<view class="recommend-btn">
									<text class="btn-text">{{ item.btnText }}</text>
								</view>
							</view>
						</view>
					</view>

					<!-- 游戏卡片列表 -->
					<view class="game-card-list">
						<view class="game-card-item" v-for="(item, index) in recommendCards" :key="index">
							<view class="card-banner-wrap">
								<video 
									v-if="item.video"
									class="card-banner-video" 
									:id="'game-video-' + index"
									:src="item.video" 
									:poster="item.banner"
									:controls="false"
									:autoplay="true"
									:muted="videoStates['game-' + index] ? videoStates['game-' + index].muted : true"
									:loop="true"
									:show-center-play-btn="false"
									:enable-progress-gesture="false"
									object-fit="cover"
								/>
								<image 
									v-else
									class="card-banner-img" 
									:src="item.banner" 
									mode="aspectFill" 
								/>
								<!-- 视频控制按钮 -->
								<view class="video-controls-overlay" v-if="item.video">
									<view class="control-btn play-pause-btn" @click="togglePlayPause(index)">
										<text class="control-icon">{{ videoStates['game-' + index]?.playing ? '⏸' : '▶' }}</text>
									</view>
									<view class="control-btn mute-btn" @click="toggleMute(index)">
										<text class="control-icon">{{ videoStates['game-' + index]?.muted ? '🔇' : '🔊' }}</text>
									</view>
								</view>
							</view>
							<view class="card-detail">
								<image class="card-icon" :src="item.icon" mode="aspectFill" />
								<view class="card-main-info">
									<view class="card-name-row">
										<text class="card-name">{{ item.name }}</text>
										<view class="card-score">
											<text class="card-star">★</text>
											<text class="card-score-num">{{ item.score }}</text>
										</view>
									</view>
									<text class="card-tags">{{ item.tags }}</text>
									<view class="card-rank-row" v-if="item.rank">
										<view class="card-rank">
											<text class="rank-fire">🔥</text>
											<text class="rank-text">{{ item.rank }}</text>
											<text class="rank-arrow">›</text>
										</view>
										<text class="card-desc">{{ item.desc }}</text>
									</view>
								</view>
								<view class="card-btns">
									<view class="card-action-btn" :class="item.actionType">
										<text class="action-text">{{ item.actionText }}</text>
									</view>
									<text class="card-more">⋮</text>
								</view>
							</view>
						</view>
					</view>
				</view>
				
				<!-- 热度榜 -->
				<view v-else-if="currentSubTab === 1" class="ranking-list">
					<view class="ranking-desc">按近期热度等数据展示，动态更新</view>
					<view class="ranking-item" v-for="(item, index) in hotRanking" :key="index">
						<view class="ranking-rank" :class="'rank-' + (index + 1)">
							<image v-if="index < 3" class="rank-badge" :src="item.badge" mode="aspectFit" />
							<text v-else class="rank-num">{{ index + 1 }}</text>
						</view>
						<image class="ranking-icon" :src="item.icon" mode="aspectFill" />
						<view class="ranking-info">
							<text class="ranking-name">{{ item.name }}</text>
							<text class="ranking-tags">{{ item.tags }}</text>
							<text class="ranking-desc-text">{{ item.desc }}</text>
						</view>
						<view class="ranking-score">
							<text class="score-star">★</text>
							<text class="score-num">{{ item.score }}</text>
						</view>
					</view>
				</view>
				
				<!-- 预约榜 -->
				<view v-else-if="currentSubTab === 2" class="ranking-list">
					<view class="ranking-desc">按近期预约等数据展示，动态更新</view>
					<view class="ranking-item" v-for="(item, index) in reserveRanking" :key="index">
						<view class="ranking-rank" :class="'rank-' + (index + 1)">
							<image v-if="index < 3" class="rank-badge" :src="item.badge" mode="aspectFit" />
							<text v-else class="rank-num">{{ index + 1 }}</text>
						</view>
						<image class="ranking-icon" :src="item.icon" mode="aspectFill" />
						<view class="ranking-info">
							<text class="ranking-name">{{ item.name }}</text>
							<text class="ranking-tags">{{ item.tags }}</text>
							<text class="ranking-desc-text">{{ item.desc }}</text>
						</view>
						<view class="ranking-score">
							<text class="score-star">★</text>
							<text class="score-num">{{ item.score }}</text>
						</view>
					</view>
				</view>
				
				<!-- 新游榜 -->
				<view v-else-if="currentSubTab === 3" class="ranking-list">
					<view class="ranking-desc">按近期新游热度等数据展示，动态更新</view>
					<view class="ranking-item" v-for="(item, index) in newRanking" :key="index">
						<view class="ranking-rank" :class="'rank-' + (index + 1)">
							<image v-if="index < 3" class="rank-badge" :src="item.badge" mode="aspectFit" />
							<text v-else class="rank-num">{{ index + 1 }}</text>
						</view>
						<image class="ranking-icon" :src="item.icon" mode="aspectFill" />
						<view class="ranking-info">
							<text class="ranking-name">{{ item.name }}</text>
							<text class="ranking-tags">{{ item.tags }}</text>
							<text class="ranking-desc-text">{{ item.desc }}</text>
						</view>
						<view class="ranking-score">
							<text class="score-star">★</text>
							<text class="score-num">{{ item.score }}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- WIKI页 -->
		<view v-if="currentTab === 1" class="tab-content">
			<!-- 顶部导航 -->
			<view class="wiki-header">
				<view class="wiki-back" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<text class="wiki-title">WIKI</text>
				<view class="wiki-search" @click="handleSearch">
				<image class="search-icon-img-small" src="/static/game/search.png" mode="aspectFit" />
			</view>
			</view>

			<scroll-view class="content-scroll" scroll-y :show-scrollbar="false">
				<!-- 热门推荐 -->
				<view class="wiki-section">
					<view class="wiki-section-title">热门推荐</view>
					<view class="wiki-hot-grid">
						<view class="wiki-hot-item" v-for="(item, index) in wikiHotList" :key="index">
							<image class="wiki-hot-icon" :src="item.icon" mode="aspectFill" />
							<view class="wiki-hot-info">
								<text class="wiki-hot-name">{{ item.name }}</text>
								<text class="wiki-hot-pages">页数：{{ item.pages }}</text>
							</view>
						</view>
					</view>
				</view>

				<!-- 全部 -->
				<view class="wiki-section wiki-section-all">
					<view class="wiki-section-title">全部</view>
					<view class="wiki-all-grid">
						<view class="wiki-all-item" v-for="(item, index) in wikiAllList" :key="index">
							<image class="wiki-all-icon" :src="item.icon" mode="aspectFill" />
							<view class="wiki-all-info">
								<text class="wiki-all-name">{{ item.name }}</text>
								<text class="wiki-all-pages">页数：{{ item.pages }}</text>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 社区页 -->
		<view v-if="currentTab === 2" class="tab-content">
			<!-- 顶部导航 -->
			<view class="community-header">
				<view class="community-back" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<text class="community-title">社区</text>
				<view class="community-placeholder"></view>
			</view>
			<!-- 搜索栏 -->
			<view class="community-search-bar">
				<view class="community-search-input">
					<image class="search-icon-img-small" src="/static/game/search.png" mode="aspectFit" />
					<text class="search-placeholder-small">搜索游戏、攻略和帖子</text>
				</view>
			</view>

			<scroll-view class="content-scroll" scroll-y :show-scrollbar="false">
				<!-- 热门标签 -->
				<view class="community-section">
					<view class="community-section-title">热门游戏社区</view>
					<scroll-view class="community-tags-scroll" scroll-x :show-scrollbar="false">
						<view class="community-tags">
							<view 
								v-for="(tag, index) in communityTags" 
								:key="index" 
								class="community-tag"
								:class="{ active: currentTag === index }"
								@click="currentTag = index"
							>
								<text class="tag-text">{{ tag }}</text>
							</view>
						</view>
					</scroll-view>
				</view>

				<!-- 社区列表 -->
				<view class="community-list">
					<view class="community-item" v-for="(item, index) in filteredCommunityList" :key="index">
						<image class="community-item-banner" :src="item.banner" mode="aspectFill" />
						<view class="community-item-info">
							<text class="community-item-name">{{ item.name }}</text>
							<text class="community-item-follow">{{ item.follow }}+关注</text>
							<view class="community-item-tags">
								<text class="item-tag" v-for="(tag, tIndex) in item.tags" :key="tIndex">{{ tag }}</text>
							</view>
						</view>
						<view class="community-item-btn">
							<text class="follow-text">关注</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 发现页 -->
		<view v-if="currentTab === 3" class="tab-content">
			<!-- 顶部导航 -->
			<view class="discover-header">
				<view class="discover-back" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<text class="discover-title">发现</text>
				<view class="discover-search" @click="handleSearch">
				<image class="search-icon-img" src="/static/game/search.png" mode="aspectFit" />
			</view>
			</view>

			<scroll-view class="content-scroll" scroll-y :show-scrollbar="false">
				<!-- 横幅 -->
				<view class="discover-banner">
					<image class="banner-image" src="/static/game/banner/sanguobaijiangpai.png" mode="aspectFill" />
				</view>

				<!-- 哔哩哔哩游戏 -->
				<view class="discover-section">
					<view class="section-header">
						<text class="section-title">哔哩哔哩 (´・ω・`) つ口 干杯！！</text>
						<text class="section-more">查看更多 ›</text>
					</view>
					<view class="discover-grid">
						<view class="discover-item" v-for="(item, index) in biliGames" :key="index">
							<image class="discover-item-icon" :src="item.icon" mode="aspectFill" />
							<text class="discover-item-name">{{ item.name }}</text>
						</view>
					</view>
				</view>

				<!-- 小众却精美 -->
				<view class="discover-section">
					<view class="section-header">
						<text class="section-title">小众却精美，独立却有趣</text>
						<text class="section-more">查看更多 ›</text>
					</view>
					<view class="discover-grid">
						<view class="discover-item" v-for="(item, index) in indieGames" :key="index">
							<image class="discover-item-icon" :src="item.icon" mode="aspectFill" />
							<text class="discover-item-name">{{ item.name }}</text>
						</view>
					</view>
				</view>

				<!-- 热门评价 -->
				<view class="discover-section">
					<view class="section-header">
						<text class="section-title">热门评价</text>
						<text class="section-more">查看更多 ›</text>
					</view>
					<view class="review-grid">
						<view class="review-card" v-for="(item, index) in reviews" :key="index">
							<text class="review-quote">"</text>
							<text class="review-text">{{ item.text }}</text>
							<view class="review-user">
								<image class="review-avatar" :src="item.avatar" mode="aspectFill" />
								<view class="review-info">
									<text class="review-name">{{ item.name }}</text>
									<text class="review-level">LV{{ item.level }}</text>
								</view>
								<view class="review-stars">
									<text class="star" v-for="n in 5" :key="n">★</text>
								</view>
							</view>
						</view>
					</view>
				</view>

				<!-- NS游戏 -->
				<view class="discover-section">
					<view class="section-header">
						<text class="section-title">NS游戏</text>
						<text class="section-more">查看更多 ›</text>
					</view>
					<view class="discover-grid">
						<view class="discover-item" v-for="(item, index) in nsGames" :key="index">
							<image class="discover-item-icon" :src="item.icon" mode="aspectFill" />
							<text class="discover-item-name">{{ item.name }}</text>
						</view>
					</view>
				</view>

				<!-- 主机游戏 -->
				<view class="discover-section">
					<view class="section-header">
						<text class="section-title">主机游戏</text>
						<text class="section-more">查看更多 ›</text>
					</view>
					<view class="discover-grid">
						<view class="discover-item" v-for="(item, index) in consoleGames" :key="index">
							<image class="discover-item-icon" :src="item.icon" mode="aspectFill" />
							<text class="discover-item-name">{{ item.name }}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 我的页 -->
		<view v-if="currentTab === 4" class="tab-content">
			<!-- 顶部导航 -->
			<view class="mine-header">
				<view class="mine-back" @click="goBack">
					<text class="back-icon">‹</text>
				</view>
				<text class="mine-title">我的</text>
				<view class="mine-placeholder"></view>
			</view>

			<scroll-view class="content-scroll" scroll-y :show-scrollbar="false">
				<!-- 用户头部 -->
				<view class="mine-user">
					<image class="mine-banner" src="/static/game/banner/sanguobaijiangpai.png" mode="aspectFill" />
					<view class="mine-user-info">
						<image class="mine-avatar" :src="mineAvatar" mode="aspectFill" />
						<view class="mine-user-detail">
							<!-- 未登录状态 -->
							<text v-if="!isGameLogin" class="mine-login" @click="handleLogin">主银,请点击登录</text>
							<!-- 已登录状态 -->
							<template v-else>
								<view class="mine-user-row">
									<text class="mine-username">{{ gameAccount.username || '主银' }}</text>
									<text class="mine-uid">UID {{ gameAccount.uid || '' }}</text>
									<text class="mine-level" v-if="gameAccount.level">LV{{ gameAccount.level }}</text>
								</view>
							</template>
						</view>
					</view>
					<!-- 已登录：关注/粉丝 -->
					<view v-if="isGameLogin" class="mine-stats">
						<view class="mine-stat-item">
							<text class="mine-stat-num">13</text>
							<text class="mine-stat-label">关注</text>
						</view>
						<view class="mine-stat-divider"></view>
						<view class="mine-stat-item">
							<text class="mine-stat-num">0</text>
							<text class="mine-stat-label">粉丝</text>
						</view>
					</view>
				</view>

				<!-- 已登录：Steam绑定卡片 -->
				<view v-if="isGameLogin" class="mine-steam-card">
					<view class="steam-card-left">
						<text class="steam-icon">🎮</text>
						<view class="steam-info">
							<text class="steam-title">STEAM 数据同步</text>
							<text class="steam-desc">Steam账户同步上线，绑定账户显示个人战绩</text>
						</view>
					</view>
					<view class="steam-bind-btn">
						<text class="steam-bind-text">去绑定</text>
					</view>
				</view>

				<!-- 已登录：游戏菜单 -->
				<view v-if="isGameLogin" class="mine-menu">
					<view class="mine-menu-item" @click="handleMenu('已玩游戏')">
						<text class="menu-emoji">🎮</text>
						<text class="menu-text">已玩游戏</text>
						<text class="menu-count">0</text>
						<text class="menu-arrow">›</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('预约游戏')">
						<text class="menu-emoji">📅</text>
						<text class="menu-text">预约游戏</text>
						<text class="menu-count">0</text>
						<text class="menu-arrow">›</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('关注的游戏')">
						<text class="menu-emoji">➕</text>
						<text class="menu-text">关注的游戏</text>
						<text class="menu-count">0</text>
						<text class="menu-arrow">›</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('游戏角色')">
						<text class="menu-emoji">👤</text>
						<text class="menu-text">游戏角色</text>
						<text class="menu-count">0</text>
						<text class="menu-arrow">›</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('我的收藏')">
						<text class="menu-emoji">⭐</text>
						<text class="menu-text">我的收藏</text>
						<text class="menu-count">0</text>
						<text class="menu-arrow">›</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('我的礼包')">
						<text class="menu-emoji">🎁</text>
						<text class="menu-text">我的礼包</text>
						<text class="menu-count">0</text>
						<text class="menu-arrow">›</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('大会员礼包')">
						<text class="menu-emoji"></text>
						<text class="menu-text">大会员礼包</text>
						<text class="menu-arrow">›</text>
					</view>
				</view>

				<!-- 通用菜单 -->
				<view class="mine-menu">
					<view class="mine-menu-item" @click="handleMenu('添加到桌面')">
						<image class="menu-icon-img" src="/static/game/add-to-desktop.png" mode="aspectFit" />
						<text class="menu-text">添加到桌面</text>
					</view>
					<view class="mine-menu-item" @click="handleMenu('联系客服')">
						<image class="menu-icon-img" src="/static/game/customer-service.png" mode="aspectFit" />
						<text class="menu-text">联系客服</text>
					</view>
				</view>

				<view class="mine-menu mine-menu-bottom">
					<view class="mine-menu-item" @click="handleMenu('设置与反馈')">
						<image class="menu-icon-img" src="/static/game/settings.png" mode="aspectFit" />
						<text class="menu-text">设置与反馈</text>
						<text class="menu-arrow">›</text>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 底部导航 -->
		<view class="bottom-nav">
			<view 
				v-for="(item, index) in bottomTabs" 
				:key="index" 
				class="bottom-tab"
				:class="{ active: currentTab === index }"
				@click="currentTab = index"
			>
				<view class="bottom-tab-icon-css" :class="'tab-icon-' + index"></view>
				<text class="bottom-tab-text">{{ item.name }}</text>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			currentTab: 0,
			currentSubTab: 0,
			currentTag: 0,
			currentBannerIndex: 0,
			isGameLogin: false,
			gameAccount: {},
			isDarkMode: false,
			// 视频状态管理
			videoStates: {},
			// 轮播图数据
			bannerList: [
				{
					gameName: '命运-冠位指定',
					title: '狂阶戴冠战，开启！',
					sub: '活动领取21圣晶石&18占星茶壶',
					banner: '/static/game/banner/mingyunguanweizhiding.png',
					icon: '/static/game/icons/mingyun.png',
					actionText: '打开'
				},
				{
					gameName: '三国：百将牌',
					title: '和好友一起开黑玩',
					sub: '三分钟超爽技能打牌',
					banner: '/static/game/banner/sanguobaijiangpai.png',
					icon: '/static/game/icons/sanguobaijiangpai.png',
					actionText: '打开'
				},
				{
					gameName: '三国志：王道天下',
					title: '正统三国策略新作',
					sub: '7月9日删档付费测试即将开启',
					banner: '/static/game/banner/sanguomoudingtianxia.png',
					icon: '/static/game/icons/sanguozhiwangdaotianxia.png',
					actionText: '预约'
				}
			],
			tabs: ['推荐', '热度榜', '预约榜', '新游榜'],
			bottomTabs: [
				{ name: '精选', icon: '/static/game-tab/selected.png' },
				{ name: 'WIKI', icon: '/static/game-tab/wiki.png' },
				{ name: '社区', icon: '/static/game-tab/community.png' },
				{ name: '发现', icon: '/static/game-tab/discover.png' },
				{ name: '我的', icon: '/static/game-tab/mine.png' }
			],
			recommendGames: [
				{ icon: '/static/game/icons/sanguobaijiangpai.png', name: '三国：百将牌', tags: '休闲 · 竞技 · 公平', rating: '9.0', btnText: '打开' },
				{ icon: '/static/game/icons/mofagongyi.png', name: '魔法工艺', tags: '类Rogue · Roguelike', rating: '8.0', btnText: '打开' },
				{ icon: '/static/game/icons/sanguomoudingtianxia.png', name: '三国：谋定天下', tags: '策略 · 职业 · 卡牌', rating: '9.1', btnText: '打开' }
			],
			recommendCards: [
				{ 
					name: '闪耀吧！噜咪', 
					score: '8.9', 
					tags: '角色扮演 · 宠物 · 经营策略',
					rank: '预约榜第2名',
					desc: '异世界捉宠冒险RPG',
					icon: '/static/game/icons/shanyaobalumi.png',
					banner: '/static/game/banner/sanguobaijiangpai.png',
					video: '/static/game/video/shanyaobalumi.mp4',
					actionType: 'reserve',
					actionText: '预约'
				},
				{ 
					name: '命运-冠位指定', 
					score: '6.5', 
					tags: '卡牌 · fate · 二次元',
					rank: '热度榜第8名',
					desc: '「秦章IV 人类裁决法庭...',
					icon: '/static/game/icons/mingyun.png',
					banner: '/static/game/banner/mingyunguanweizhiding.png',
					video: '/static/game/video/mingyunguanweizhiding.mp4',
					actionType: 'open',
					actionText: '打开'
				},
				{ 
					name: '碧蓝航线', 
					score: '8.7', 
					tags: '养成',
					rank: '高分游戏',
					desc: '指挥官，欢迎回港',
					icon: '/static/game/icons/bilanhangxian.png',
					banner: '/static/game/banner/sanguomoudingtianxia.png',
					video: '/static/game/video/bilanhangxian.mp4',
					actionType: 'open',
					actionText: '打开'
				},
				{ 
					name: 'BanG Dream!', 
					score: '9.2', 
					tags: '音乐节奏 · BanG Dream',
					rank: '高分游戏',
					desc: '7周年庆典·后篇「燼光微芒、渐染...',
					icon: '/static/game/icons/BanG Dream.png',
					banner: '/static/game/banner/mingyunguanweizhiding.png',
					video: '/static/game/video/BanG Dream.mp4',
					actionType: 'open',
					actionText: '打开'
				}
			],
			wikiHotList: [
				{ icon: '/static/game/wiki/azurlane.png', name: '碧蓝航线', pages: '222014' },
				{ icon: '/static/game/wiki/yanyujianghu.png', name: '烟雨江湖', pages: '8213' },
				{ icon: '/static/game/wiki/yuanshen.png', name: '原神', pages: '162928' },
				{ icon: '/static/game/wiki/gongzhulianjie.png', name: '公主连结', pages: '42745' },
				{ icon: '/static/game/wiki/tiandijie.png', name: '天地劫：幽城再临', pages: '12515' }
			],
			wikiAllList: [
				{ icon: '/static/game/wiki/Apexyingxiong.png', name: 'Apex英雄', pages: '5298' },
				{ icon: '/static/game/wiki/aotushijie.png', name: '凹凸世界', pages: '866' },
				{ icon: '/static/game/wiki/aierdengfahuan.png', name: '艾尔登法环', pages: '17223' },
				{ icon: '/static/game/wiki/BanG Dream.png', name: 'BanG Dream!', pages: '8640' },
				{ icon: '/static/game/wiki/bingyuanshouweizhe.png', name: '冰原守卫者', pages: '666' },
				{ icon: '/static/game/wiki/baokemeng.png', name: '宝可梦大探险', pages: '4183' },
				{ icon: '/static/game/wiki/baoshiyanwuyu.png', name: '宝石研物语：伊恩...', pages: '901' },
				{ icon: '/static/game/wiki/benghuai3.png', name: '崩坏3', pages: '3674' },
				{ icon: '/static/game/wiki/benghuai.png', name: '崩坏：星穹铁道', pages: '37527' },
				{ icon: '/static/game/wiki/baoliemonv.png', name: '爆裂魔女（终止合...', pages: '997' }
			],
			communityTags: ['全部', '卡牌', '格斗', '多人对战', '文字', '回合战略', 'MMORPG'],
			currentTag: 0,
			// 分类数据
			communityData: {
				// 全部
				all: [
					{ banner: '/static/game/banner/mingyunguanweizhiding.png', name: '命运-冠位指定', follow: '409万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/halibote.png', name: '哈利波特：魔法觉醒', follow: '224万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/sanguobaijiangpai.png', name: '游戏王：决斗链接', follow: '184万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/sanguomoudingtianxia.png', name: '阴阳师', follow: '176万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/huanta.png', name: '交错战线', follow: '100万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/chongfanweilai.png', name: '雷索纳斯', follow: '125万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/luokewangguo.png', name: '忘川风华录', follow: '123万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/mingchao.png', name: '三国志幻想大陆', follow: '109万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/yuanshen.png', name: '未定事件簿', follow: '121万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/anheipohuaishen.png', name: '月圆之夜', follow: '74万', tags: ['攻略', '视频'] }
				],
				// 卡牌
				card: [
					{ banner: '/static/game/banner/mingyunguanweizhiding.png', name: '命运-冠位指定', follow: '409万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/sanguobaijiangpai.png', name: '游戏王：决斗链接', follow: '184万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/sanguomoudingtianxia.png', name: '阴阳师', follow: '176万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/chongfanweilai.png', name: '雷索纳斯', follow: '125万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/luokewangguo.png', name: '忘川风华录', follow: '123万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/mingchao.png', name: '三国志幻想大陆', follow: '109万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/yuanshen.png', name: '未定事件簿', follow: '121万', tags: ['WIKI', '攻略', '视频'] }
				],
				// 格斗
				fight: [
					{ banner: '/static/game/banner/huanta.png', name: '火影忍者手游', follow: '115万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/halibote.png', name: '梦之旅人', follow: '4.7万', tags: ['攻略', '视频'] }
				],
				// 多人对战
				multiplayer: [
					{ banner: '/static/game/banner/sanguobaijiangpai.png', name: '王者荣耀', follow: '124万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/mingchao.png', name: '英雄联盟手游', follow: '386万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/anheipohuaishen.png', name: '英雄联盟', follow: '4231', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/yuanshen.png', name: '决战！平安京', follow: '118万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/chongfanweilai.png', name: 'DOTA2', follow: '8202', tags: ['视频'] },
					{ banner: '/static/game/banner/halibote.png', name: '永恒轮回', follow: '5.8万', tags: ['视频'] },
					{ banner: '/static/game/banner/sanguomoudingtianxia.png', name: '时空召唤', follow: '2.3万', tags: ['视频'] },
					{ banner: '/static/game/banner/luokewangguo.png', name: '荒野乱斗', follow: '99.2万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/huanta.png', name: '风暴岛', follow: '3.1万', tags: ['攻略', '视频'] }
				],
				// 文字
				text: [
					{ banner: '/static/game/banner/yuanshen.png', name: '光与夜之恋', follow: '54.2万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/mingyunguanweizhiding.png', name: '妄想破绽', follow: '16.1万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/chongfanweilai.png', name: '人皮鼓', follow: '9718', tags: ['视频'] },
					{ banner: '/static/game/banner/sanguobaijiangpai.png', name: '无极仙途', follow: '39.7万', tags: ['攻略', '视频'] }
				],
				// 回合战略
				turn: [
					{ banner: '/static/game/banner/huanta.png', name: '少女前线2：追放', follow: '141万', tags: ['WIKI', '攻略', '视频'] }
				],
				// MMORPG
				mmorpg: [
					{ banner: '/static/game/banner/mingchao.png', name: '原神', follow: '1750万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/halibote.png', name: '幻塔', follow: '154万', tags: ['WIKI', '攻略', '视频'] },
					{ banner: '/static/game/banner/anheipohuaishen.png', name: '暗黑破坏神：不朽', follow: '67.4万', tags: ['攻略', '视频'] },
					{ banner: '/static/game/banner/chongfanweilai.png', name: '重返未来：1999', follow: '296万', tags: ['WIKI', '攻略', '视频'] }
				]
			},
			biliGames: [
				{ icon: '/static/game/icons/shanyaobalumi.png', name: '公主连结' },
				{ icon: '/static/game/icons/bilanhangxian.png', name: '碧蓝航线' },
				{ icon: '/static/game/icons/mingyun.png', name: '梦王国与沉睡的100...' },
				{ icon: '/static/game/icons/BanG Dream.png', name: 'BanG Dream!' }
			],
			indieGames: [
				{ icon: '/static/game/icons/shanyaobalumi.png', name: '月圆之夜' },
				{ icon: '/static/game/icons/mofagongyi.png', name: '匠木' },
				{ icon: '/static/game/icons/bilanhangxian.png', name: '元气骑士' },
				{ icon: '/static/game/icons/mingyun.png', name: '邮差骑士' },
				{ icon: '/static/game/icons/BanG Dream.png', name: '牧羊人之心' },
				{ icon: '/static/game/icons/sanguobaijiangpai.png', name: '达猫' }
			],
			reviews: [
				{ text: '先帝在上，愿库洛游戏，永不停服，愿库洛游戏永远是库洛游戏。🍎🍊🍉🍌🍉🍇🍈🍉🍊🍋🍌🍉🍇🍈🍉🍌🍉🍈🍉🍊🍞🥐🥨🧇🧀🥩🍔🍕🌭🥪🧆🍳🫕🥗🧈...', name: '曼冰刃', level: '6', avatar: '/static/game/icons/bilanhangxian.png' },
				{ text: '哥我错了我真的错了，打开b站全是你拉的屎，你刷好评就不会再烂了吧😭哥我错了...', name: 'Org1Nary', level: '6', avatar: '/static/game/icons/mingyun.png' }
			],
			// NS游戏
			nsGames: [
				{ icon: '/static/game/banner/sanguobaijiangpai.png', name: '超级马力欧创作家2' },
				{ icon: '/static/game/banner/mingyunguanweizhiding.png', name: '新 超级马力欧兄弟...' },
				{ icon: '/static/game/banner/sanguomoudingtianxia.png', name: '马力欧卡丁车8 豪华版' },
				{ icon: '/static/game/banner/yuanshen.png', name: '超级马力欧奥德赛' },
				{ icon: '/static/game/banner/chongfanweilai.png', name: '塞尔达传说：旷野...' },
				{ icon: '/static/game/banner/mingchao.png', name: '凯登丝勇闯海拉鲁' }
			],
			// 主机游戏
			consoleGames: [
				{ icon: '/static/game/banner/anheipohuaishen.png', name: '死亡搁浅' },
				{ icon: '/static/game/banner/luokewangguo.png', name: '无主之地3' },
				{ icon: '/static/game/banner/halibote.png', name: '使命召唤16' },
				{ icon: '/static/game/banner/huanta.png', name: '女神异闻录5：皇家版' },
				{ icon: '/static/game/banner/sanguobaijiangpai.png', name: '传说之下' },
				{ icon: '/static/game/banner/mingyunguanweizhiding.png', name: '空洞骑士' }
			],
			// 热度榜数据
			hotRanking: [
				{ name: '绝区零', tags: '动作 · 米哈游 · 绝区零', desc: '米哈游全新都市动作冒险游戏', score: '7.5', icon: '/static/game/rank/juequling.png', badge: '/static/game/rank-1.png' },
				{ name: '影之诗', tags: '卡牌 · 西方魔幻 · 巴哈姆特之怒', desc: '日式幻想卡牌对战手游，揭开超凡世界新篇章', score: '5.7', icon: '/static/game/rank/yingzhishi.png', badge: '/static/game/rank-2.png' },
				{ name: '明日方舟', tags: '策略 · 架空文明 · 末世', desc: 'SideStory「泡影苍霆」限时开启', score: '7.5', icon: '/static/game/rank/mingrifangzhou.png', badge: '/static/game/rank-3.png' },
				{ name: '原神', tags: '角色扮演 · 二次元 · 冒险', desc: '跨越尘世的探索之旅', score: '6.4', icon: '/static/game/rank/yuanshen.png', badge: '' },
				{ name: 'BanG Dream!', tags: '音乐节奏 · BanG Dream', desc: '一起奏响我们的乐章', score: '9.2', icon: '/static/game/rank/BanG Dream.png', badge: '' },
				{ name: '崩坏：星穹铁道', tags: '角色扮演 · 箱庭 · 二次元', desc: '米哈游银河冒险策略游戏', score: '8.4', icon: '/static/game/rank/benghuai.png', badge: '' },
				{ name: '崩坏学园2', tags: '射击 · 横版 · 末世', desc: '米哈游崩坏系列经典之作', score: '7.8', icon: '/static/game/rank/benghuaixueyuan2.png', badge: '' },
				{ name: '命运-冠位指定', tags: '卡牌 · fate · 二次元', desc: '在此，圣杯探索还将继续！', score: '6.5', icon: '/static/game/rank/mingyun.png', badge: '' },
				{ name: '鸣潮', tags: '角色扮演 · 开放世界 · 二次元', desc: '联动限定五星共鸣者「丽贝卡」免费领取！', score: '6.7', icon: '/static/game/rank/mingchao.png', badge: '' },
				{ name: '光·遇', tags: '休闲 · 治愈 · 唯美', desc: '挖！我的宝藏《光·遇》，全新海盗风外观', score: '7.0', icon: '/static/game/rank/guangyu.png', badge: '' },
				{ name: '异环', tags: '角色扮演 · 开放世界 · 超自然', desc: '超自然开放世界，跃入异常有趣的都市日常', score: '7.8', icon: '/static/game/rank/yihuan.png', badge: '' },
				{ name: '卡厄思梦境', tags: '卡牌 · Roguelike · 二次元', desc: '黑暗幻想牌组策略，正式首发！', score: '8.6', icon: '/static/game/rank/kaesimengjing.png', badge: '' },
				{ name: '三国：百将牌', tags: '休闲 · 竞技 · 公平', desc: '三分钟一局，超爽技能打牌！', score: '9.0', icon: '/static/game/rank/sanguobaijiangpai.png', badge: '' },
				{ name: '王者荣耀', tags: '多人对战 · 多神话传说 · 王者荣耀', desc: '王者荣耀全新赛季【陌上相逢】现已上线', score: '2.7', icon: '/static/game/rank/wangzherongyao.png', badge: '' },
				{ name: '碧蓝航线', tags: '养成', desc: '作战档案新增：「空相交汇点」！', score: '8.7', icon: '/static/game/rank/bilanhangxian.png', badge: '' },
				{ name: '明日方舟：终末地', tags: '角色扮演 · 模拟经营 · 二次元', desc: '跨越边境，直至前线。', score: '6.6', icon: '/static/game/rank/mingrifangzhouzongmodi.png', badge: '' },
				{ name: '绯月絮语', tags: '放置 · 百端 · 放置卡牌', desc: '指尖轻触，解锁她的私密絮语', score: '8.8', icon: '/static/game/rank/feiyuexuyu.png', badge: '' },
				{ name: '第五人格', tags: '角色扮演 · 沉浸式剧情 · 多周目', desc: '八周年庆典开启', score: '7.1', icon: '/static/game/rank/diwurenge.png', badge: '' },
				{ name: '初音未来：缤纷舞台', tags: '音乐节奏 · 缤纷舞台 · pjsk', desc: '风靡全球的音乐角色养成手游', score: '8.2', icon: '/static/game/rank/chuyinweilai.png', badge: '' },
				{ name: '夜幕之下', tags: '角色扮演 · 剧情 · 女性向', desc: '全员恶人，危险入局', score: '7.9', icon: '/static/game/rank/yemuzhixia.png', badge: '' },
				{ name: '蔚蓝档案', tags: '角色扮演 · 青春 · 3D', desc: '一切奇迹的起点', score: '7.9', icon: '/static/game/rank/weilandangan.png', badge: '' },
				{ name: '重返未来：1999', tags: '角色扮演 · 策略 · 卡牌', desc: '注册送超100抽', score: '7.7', icon: '/static/game/rank/chongfanweilai.png', badge: '' },
				{ name: '三角洲行动', tags: '射击 · 竞技游戏 · 战术射击', desc: '新一代战术射击品质标杆', score: '3.4', icon: '/static/game/rank/sanjiaozhouxingdong.png', badge: '' }
			],
			// 预约榜数据
			reserveRanking: [
				{ name: '诡秘之主：愚者', tags: '卡牌 · 二次元 · 诡秘之主', desc: '《诡秘之主》官方小说及动画双授权游戏新作', score: '9.7', icon: '/static/game/rank/guimizhizhuyuzhe.png', badge: '/static/game/rank-1.png' },
				{ name: '闪耀吧！噜咪', tags: '角色扮演 · 宠物 · 经营策略', desc: '宠物收集冒险手游', score: '8.9', icon: '/static/game/rank/shanyaobalumi.png', badge: '/static/game/rank-2.png' },
				{ name: '三国志：王道天下', tags: '角色扮演 · 策略 · 职业', desc: '光荣特库摩正版授权沙盘策略新作', score: '9.5', icon: '/static/game/rank/sanguozhiwangdaotianxia.png', badge: '/static/game/rank-3.png' },
				{ name: '白银之城', tags: '角色扮演 · 开放世界 · 侦探', desc: '这是侦探的黄金时代', score: '9.6', icon: '/static/game/rank/baiyinzhicheng.png', badge: '' },
				{ name: '绿梦：时空之声', tags: '动作 · 横版 · 科幻', desc: '全新横版3D动作游戏，畅爽战斗，即刻预约', score: '9.5', icon: '/static/game/rank/lvmengshikongzhisheng.png', badge: '' },
				{ name: '诡秘之主', tags: 'MMORPG · 神秘学 · 角色扮演', desc: 'UE5欧式古风神秘学MMO', score: '9.4', icon: '/static/game/rank/guimizhizhu.png', badge: '' },
				{ name: '纸嫁衣9罗浮梦', tags: '休闲 · 解谜 · 悬疑', desc: '月下枕梦，摇灯孤寻', score: '9.4', icon: '/static/game/rank/zhijiayi9.png', badge: '' },
				{ name: '望月', tags: '动作 · 开放世界 · 中国都市', desc: '中国都市开放世界捉宠RPG', score: '9.2', icon: '/static/game/rank/wangyue.png', badge: '' },
				{ name: '真·三国无双 天下', tags: '动作 · 策略 · 高画质', desc: '光荣特库摩正版授权无双动作游戏', score: '7.8', icon: '/static/game/rank/zhensanguowushuang.png', badge: '' },
				{ name: '伊莫', tags: '角色扮演 · 开放世界 · 宠物', desc: '多人在线大世界捉宠RPG，测试招募开启！', score: '9.8', icon: '/static/game/rank/yimo.png', badge: '' },
				{ name: '遗忘之海', tags: '角色扮演 · 开放世界 · 木偶', desc: '记忆环游海洋开放世界', score: '8.9', icon: '/static/game/rank/yiwangzhihai.png', badge: '' },
				{ name: '芙娅之魂', tags: '角色扮演 · 硬核 · 大世界', desc: '享受魂like开放世界体验', score: '8.3', icon: '/static/game/rank/eyasha.png', badge: '' },
				{ name: '追逐卡蕾多', tags: '卡牌 · 二次元 · 美少女', desc: '机车美少女 心跳RPG', score: '9.4', icon: '/static/game/rank/zhuizhukaleiduo.png', badge: '' },
				{ name: '失控进化', tags: '角色扮演 · 开放世界 · Rust', desc: 'Rust玩法授权硬核生存对抗游戏', score: '9.2', icon: '/static/game/rank/shikongjinhua.png', badge: '' },
				{ name: '代号：神不言', tags: '模拟经营 · 3D · 乙女', desc: 'UE5高沉浸幻想都市恋爱互动游戏', score: '9.9', icon: '/static/game/rank/daihaoshenbuyan.png', badge: '' },
				{ name: '无限大', tags: '角色扮演 · 开放世界 · PC', desc: '都市开放世界RPG，全新玩法预告现已公开', score: '8.3', icon: '/static/game/rank/wuxianda.png', badge: '' },
				{ name: '蓝色星原：旅谣', tags: '角色扮演 · 幻想 · 二次元', desc: '予你的，138亿年的星光。', score: '9.3', icon: '/static/game/rank/lansexingyuan.png', badge: '' },
				{ name: '星布谷地', tags: '休闲 · 角色扮演 · 生活模拟', desc: '小星球生活模拟游戏', score: '9.6', icon: '/static/game/rank/xingbugudi.png', badge: '' },
				{ name: '饥困荒野', tags: '角色扮演 · 沙盒 · SOC', desc: '饥荒正版冒险生存手游', score: '7.1', icon: '/static/game/rank/jiehuangye.png', badge: '' },
				{ name: '三国杀：天命棋局', tags: '策略 · 硬核 · 剧情', desc: '让战棋回归热爱，首款三国杀IP硬核战棋', score: '9.7', icon: '/static/game/rank/sanguoshatianmingqiju.png', badge: '' },
				{ name: '奥星热浪', tags: '休闲 · 休闲竞技 · 搜打撤', desc: '笑发财的搜打撤游戏', score: '9.6', icon: '/static/game/rank/aoxingrelang.png', badge: '' },
				{ name: '彩虹六号M', tags: '射击 · 多人联机 · 动作', desc: '', score: '3.1', icon: '/static/game/rank/caihongliuhaoM.png', badge: '' },
				{ name: '苍蓝避风港', tags: '角色扮演 · 战舰少女 · 二次元', desc: '提督，欢迎回港！', score: '9.7', icon: '/static/game/rank/canglanbifenggang.png', badge: '' }
			],
			// 新游榜数据
			newRanking: [
				{ name: '异环', tags: '角色扮演 · 开放世界 · 超自然', desc: '超自然开放世界，跃入异常有趣的都市日常', score: '7.8', icon: '/static/game/rank/yihuan.png', badge: '/static/game/rank-1.png' },
				{ name: '三国：百将牌', tags: '休闲 · 竞技 · 公平', desc: '三分钟一局，超爽技能打牌！', score: '9.0', icon: '/static/game/rank/sanguobaijiangpai.png', badge: '/static/game/rank-2.png' },
				{ name: '卡厄思梦境', tags: '卡牌 · Roguelike · 二次元', desc: '黑暗幻想牌组策略，正式发售！', score: '8.6', icon: '/static/game/rank/kaesimengjing.png', badge: '/static/game/rank-3.png' },
				{ name: '绯月絮语', tags: '放置 · 百端 · 放置卡牌', desc: '指尖轻触，解锁她的私密絮语', score: '8.8', icon: '/static/game/rank/feiyuexuyu.png', badge: '' },
				{ name: '夜幕之下', tags: '角色扮演 · 剧情 · 女性向', desc: '全员恶人，危险入局', score: '7.9', icon: '/static/game/rank/yemuzhixia.png', badge: '' },
				{ name: '明日方舟：终末地', tags: '角色扮演 · 模拟经营 · 二次元', desc: '跨越边境，直至前线。', score: '6.6', icon: '/static/game/rank/mingrifangzhouzongmodi.png', badge: '' },
				{ name: '盛世天下：女帝篇', tags: '角色扮演 · 策略 · 女帝', desc: '真人宫廷生存互动影视作品', score: '9.2', icon: '/static/game/rank/shengshitianxia.png', badge: '' },
				{ name: '连续黑白', tags: '文字 · 轮回 · 模拟', desc: '一款神秘的末日轮回文字桌战游戏', score: '7.0', icon: '/static/game/rank/lianxuheibai.png', badge: '' },
				{ name: '洛克王国：世界', tags: '角色扮演 · 宠物 · 回合制', desc: '精灵大世界定义之作', score: '5.4', icon: '/static/game/rank/luokewangguo.png', badge: '' },
				{ name: '乱涂彩世界', tags: '卡牌 · 弹幕射击 · 解压', desc: '神明娘爆涂乱射 副副副游', score: '8.2', icon: '/static/game/rank/luantucaishijie.png', badge: '' },
				{ name: '吉星派对', tags: '休闲 · 策略 · 类大富翁', desc: '愿骰子之神永远眷顾着你！', score: '7.5', icon: '/static/game/rank/jixingpaidui.png', badge: '' },
				{ name: '阴阳师：百闻牌', tags: '卡牌 · CCG · 沉浸式剧情', desc: '无套路妖怪卡牌对战手游', score: '9.2', icon: '/static/game/rank/yinyangshi.png', badge: '' },
				{ name: '地牢猎手6', tags: 'MMORPG · 地牢猎手 · 暗黑魔幻', desc: '正统地牢猎手经典续作荣耀归来', score: '6.1', icon: '/static/game/rank/dilaolieshou6.png', badge: '' },
				{ name: '魔法工艺', tags: '类Rogue · Roguelike · 弹幕射击', desc: '高自由度奇幻魔法构筑游戏', score: '8.0', icon: '/static/game/rank/mofagongyi.png', badge: '' },
				{ name: '鹅鸭杀', tags: '策略 · 推理 · 鹅', desc: '年轻人的社交货币', score: '7.1', icon: '/static/game/rank/xianyu.png', badge: '' },
				{ name: '口袋冠军', tags: '竞速 · 体育 · 派对', desc: '游泳健身来一套-风靡全球的3D竞速手游！', score: '3.0', icon: '/static/game/rank/koudaiguanjun.png', badge: '' },
				{ name: '忘川风华录', tags: '卡牌 · 唯美 · 古风', desc: '我有桃源 故人万千', score: '', icon: '/static/game/rank/wangchuanfenghualu.png', badge: '' },
				{ name: '逆战：未来', tags: '射击 · 第一人称射击 · 机甲', desc: '琳琅天上PVE射击爽游新作', score: '7.4', icon: '/static/game/rank/nizhan.png', badge: '' },
				{ name: '旅人日记', tags: '模拟经营 · 领地复兴记 · 卡牌', desc: '为复兴领地从今天起招募工匠与旅人为你打工', score: '8.0', icon: '/static/game/rank/lvrenriji.png', badge: '' },
				{ name: '宗师之上', tags: '放置 · 竖屏 · 角色扮演', desc: '和《浪浪山小妖怪》一起出发！寻宝！', score: '6.1', icon: '/static/game/rank/zongshizhishang.png', badge: '' }
			]
		}
	},
	computed: {
		// 社区列表筛选
		filteredCommunityList() {
			const tagMap = ['all', 'card', 'fight', 'multiplayer', 'text', 'turn', 'mmorpg'];
			const key = tagMap[this.currentTag] || 'all';
			return this.communityData[key] || this.communityData.all;
		},
		// 我的页面头像
		mineAvatar() {
			if (this.isGameLogin && this.gameAccount.avatar) {
				return this.gameAccount.avatar;
			}
			return '/static/game/icons/bilanhangxian.png';
		}
	},
	onShow() {
		// 检查登录状态
		const isLogin = uni.getStorageSync('isLogin');
		if (isLogin) {
			this.isGameLogin = true;
			const account = uni.getStorageSync('currentAccount');
			if (account) {
				this.gameAccount = account;
			}
		} else {
			this.isGameLogin = false;
			this.gameAccount = {};
		}
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true';
	},
	onLoad() {
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true';
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode;
		});
	},
	methods: {
		goBack() {
			uni.switchTab({ url: '/pages/index/index' })
		},
		handleNotification() {
			uni.showToast({ title: '消息通知', icon: 'none' })
		},
		handleSearch() {
			uni.showToast({ title: '搜索', icon: 'none' })
		},
		handleMenu(name) {
			uni.showToast({ title: name, icon: 'none' })
		},
		handleLogin() {
			uni.navigateTo({ url: '/pages/login/login' })
		},
		// 轮播图切换
		onBannerChange(e) {
			this.currentBannerIndex = e.detail.current
		},
		// 轮播图按钮点击
		onBannerAction(index) {
			uni.showToast({ title: this.bannerList[index].actionText, icon: 'none' })
		},
		// 视频控制：播放/暂停
		togglePlayPause(index) {
			const key = 'game-' + index
			const state = this.videoStates[key] || { playing: true, muted: true }
			const videoId = 'game-video-' + index
			const ctx = uni.createVideoContext(videoId, this)
			if (state.playing) {
				ctx.pause()
				this.$set(this.videoStates, key, { ...state, playing: false })
			} else {
				ctx.play()
				this.$set(this.videoStates, key, { ...state, playing: true })
			}
		},
		// 视频控制：静音/取消静音
		toggleMute(index) {
			const key = 'game-' + index
			const state = this.videoStates[key] || { playing: true, muted: true }
			const newMuted = !state.muted
			this.$set(this.videoStates, key, { ...state, muted: newMuted })
		}
	}
}
</script>

<style scoped>
.page {
	width: 100%;
	height: 100vh;
	background-color: #F5F5F5;
	display: flex;
	flex-direction: column;
}

.tab-content {
	flex: 1;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

.content-scroll {
	flex: 1;
	height: 0;
	scrollbar-width: none;
}

.content-scroll::-webkit-scrollbar {
	display: none;
	width: 0;
	height: 0;
}

/* 通用顶部栏 */
.search-bar, .wiki-header, .community-header, .discover-header, .mine-header {
	display: flex;
	align-items: center;
	padding: 16rpx 24rpx;
	background-color: #FFFFFF;
}

.search-bar {
	padding-top: calc(16rpx + env(safe-area-inset-top));
}

.back-icon {
	font-size: 48rpx;
	color: #212121;
}

.search-back, .wiki-back, .community-back, .discover-back, .mine-back {
	width: 60rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

/* 搜索框 */
.search-input-wrap {
	flex: 1;
	height: 64rpx;
	background-color: #F5F5F5;
	border-radius: 32rpx;
	display: flex;
	align-items: center;
	padding: 0 24rpx;
	margin: 0 16rpx;
}

.search-icon {
	font-size: 24rpx;
	margin-right: 8rpx;
}

.search-icon-img {
	width: 32rpx;
	height: 32rpx;
}

.search-icon-img-small {
	width: 26rpx;
	height: 26rpx;
	margin-right: 8rpx;
}

.search-placeholder {
	font-size: 26rpx;
	color: #999999;
}

.search-bell, .wiki-search, .discover-search {
	width: 60rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.bell-icon {
	font-size: 36rpx;
}

.bell-icon-img {
	width: 44rpx;
	height: 44rpx;
}

/* 标题 */
.wiki-title, .community-title, .discover-title, .mine-title {
	flex: 1;
	text-align: center;
	font-size: 32rpx;
	font-weight: bold;
	color: #212121;
}

.mine-placeholder {
	width: 60rpx;
}

/* 社区顶部导航 */
.community-header {
	display: flex;
	align-items: center;
	padding: 16rpx 24rpx;
	background-color: #FFFFFF;
}

.community-back {
	width: 60rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.community-title {
	flex: 1;
	text-align: center;
	font-size: 32rpx;
	font-weight: bold;
	color: #212121;
}

.community-placeholder {
	width: 60rpx;
}

/* 社区搜索栏 */
.community-search-bar {
	padding: 12rpx 24rpx 16rpx;
	background-color: #FFFFFF;
}

.community-search-input {
	height: 56rpx;
	background-color: #F5F5F5;
	border-radius: 28rpx;
	display: flex;
	align-items: center;
	padding: 0 20rpx;
}

.search-icon-small {
	font-size: 22rpx;
	margin-right: 8rpx;
}

.search-placeholder-small {
	font-size: 24rpx;
	color: #999999;
}

/* 标签栏 */
.tab-bar {
	display: flex;
	align-items: center;
	background-color: #FFFFFF;
	border-bottom: 1rpx solid #F0F0F0;
	padding: 0 16rpx;
}

.tab-bar-left {
	display: flex;
	flex: 1;
}

.tab-bar-right {
	display: flex;
	align-items: center;
	gap: 24rpx;
	padding-right: 8rpx;
}

.tab-search, .tab-bell {
	width: 48rpx;
	height: 48rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.tab-search-icon, .tab-bell-icon {
	width: 40rpx;
	height: 40rpx;
}

.tab-item {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 20rpx 0;
	position: relative;
}

.tab-text {
	font-size: 28rpx;
	color: #999999;
}

.tab-item.active .tab-text {
	color: #FB7299;
	font-weight: bold;
}

.tab-line {
	position: absolute;
	bottom: 0;
	width: 40rpx;
	height: 4rpx;
	background-color: #FB7299;
	border-radius: 2rpx;
}

/* 横幅 */
.top-banner {
	position: relative;
	padding: 16rpx 24rpx 0;
}

.top-banner-swiper {
	width: 100%;
	height: 440rpx;
	border-radius: 16rpx;
	overflow: hidden;
}

.top-banner-image {
	position: relative;
	border-radius: 16rpx;
	overflow: hidden;
	width: 100%;
	height: 100%;
}

.banner-img {
	width: 100%;
	height: 100%;
}

.banner-info {
	position: absolute;
	bottom: 60rpx;
	left: 24rpx;
}

.banner-game-name {
	font-size: 24rpx;
	color: #FFFFFF;
	opacity: 0.9;
	display: block;
}

.banner-title {
	font-size: 36rpx;
	color: #FFFFFF;
	font-weight: bold;
	display: block;
	margin: 8rpx 0;
}

.banner-sub {
	font-size: 24rpx;
	color: rgba(255,255,255,0.8);
	display: block;
}

.banner-reserve {
	position: absolute;
	right: 24rpx;
	bottom: 60rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.reserve-icon {
	width: 64rpx;
	height: 64rpx;
	border-radius: 12rpx;
	margin-bottom: 8rpx;
}

.reserve-btn {
	background-color: #FFFFFF;
	border-radius: 20rpx;
	padding: 8rpx 20rpx;
}

.reserve-text {
	font-size: 22rpx;
	color: #212121;
}

.banner-dots {
	position: absolute;
	left: 24rpx;
	bottom: 16rpx;
	display: flex;
	gap: 8rpx;
}

.dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	background-color: rgba(255,255,255,0.5);
}

.dot.active {
	background-color: #FFFFFF;
}

/* 推荐游戏列表 */
.recommend-section {
	padding: 24rpx;
	background-color: transparent;
	margin-top: 0;
}

.recommend-list {
	background-color: #FFFFFF;
	border-radius: 16rpx;
	overflow: hidden;
}

.recommend-item {
	display: flex;
	align-items: center;
	padding: 24rpx;
	border-bottom: 1rpx solid #F5F5F5;
}

.recommend-item:last-child {
	border-bottom: none;
}

.recommend-icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 20rpx;
	flex-shrink: 0;
}

.recommend-info {
	flex: 1;
	margin-left: 20rpx;
	overflow: hidden;
}

.recommend-name {
	font-size: 28rpx;
	font-weight: bold;
	color: #212121;
	display: block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.recommend-tags {
	font-size: 22rpx;
	color: #999999;
	display: block;
	margin-top: 4rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.recommend-rating {
	display: flex;
	align-items: center;
	margin-top: 4rpx;
}

.rating-star {
	color: #FF9500;
	font-size: 24rpx;
}

.rating-num {
	font-size: 26rpx;
	color: #FF9500;
	font-weight: bold;
	margin-left: 4rpx;
}

.recommend-btn {
	background-color: #FB7299;
	border-radius: 24rpx;
	padding: 10rpx 28rpx;
	flex-shrink: 0;
	margin-left: 16rpx;
}

.btn-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

/* 底部横幅 */
.bottom-banner-wrap {
	padding: 0 24rpx;
}

.bottom-banner-img {
	width: 100%;
	height: 200rpx;
	border-radius: 16rpx;
	margin-top: 16rpx;
}

/* 游戏卡片列表 */
.game-card-list {
	padding: 0 24rpx 24rpx;
}

.game-card-item {
	background-color: #FFFFFF;
	border-radius: 16rpx;
	overflow: hidden;
	margin-bottom: 16rpx;
}

.card-banner-wrap {
	position: relative;
	width: 100%;
	height: 240rpx;
	overflow: hidden;
}

.card-banner-img {
	width: 100%;
	height: 100%;
}

.card-banner-video {
	width: 100%;
	height: 100%;
}

/* 视频控制按钮 */
.video-controls-overlay {
	position: absolute;
	bottom: 12rpx;
	right: 12rpx;
	display: flex;
	gap: 12rpx;
	z-index: 10;
}

.control-btn {
	width: 56rpx;
	height: 56rpx;
	background-color: rgba(0, 0, 0, 0.5);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
}

.control-icon {
	font-size: 24rpx;
	color: #FFFFFF;
}

.card-detail {
	display: flex;
	align-items: flex-start;
	padding: 16rpx;
}

.card-icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 20rpx;
	flex-shrink: 0;
}

.card-main-info {
	flex: 1;
	margin-left: 16rpx;
	overflow: hidden;
}

.card-name-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.card-name {
	font-size: 28rpx;
	font-weight: bold;
	color: #212121;
}

.card-score {
	display: flex;
	align-items: center;
	flex-shrink: 0;
}

.card-star {
	color: #FF9500;
	font-size: 22rpx;
}

.card-score-num {
	font-size: 26rpx;
	color: #FF9500;
	font-weight: bold;
	margin-left: 4rpx;
}

.card-tags {
	font-size: 22rpx;
	color: #999999;
	display: block;
	margin-top: 4rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.card-rank-row {
	display: flex;
	align-items: center;
	margin-top: 6rpx;
}

.card-rank {
	display: flex;
	align-items: center;
	flex-shrink: 0;
}

.rank-fire {
	font-size: 20rpx;
	margin-right: 4rpx;
}

.rank-text {
	font-size: 22rpx;
	color: #FB7299;
}

.rank-arrow {
	font-size: 22rpx;
	color: #FB7299;
	margin-left: 4rpx;
}

.card-desc {
	font-size: 22rpx;
	color: #999999;
	margin-left: 8rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.card-btns {
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	flex-shrink: 0;
	margin-left: 12rpx;
}

.card-action-btn {
	border-radius: 24rpx;
	padding: 10rpx 28rpx;
}

.card-action-btn.open,
.card-action-btn.reserve {
	background-color: #FB7299;
}

.action-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

.card-more {
	font-size: 32rpx;
	color: #999999;
	margin-top: 12rpx;
}

/* ===== 榜单样式 ===== */
.ranking-list {
	background-color: #FFFFFF;
	padding: 0 24rpx;
}

.ranking-desc {
	font-size: 22rpx;
	color: #999;
	text-align: center;
	padding: 12rpx 0;
	border-bottom: 1rpx solid #F0F0F0;
}

.ranking-item {
	display: flex;
	align-items: center;
	padding: 20rpx 0;
	border-bottom: 1rpx solid #F0F0F0;
}

.ranking-item:last-child {
	border-bottom: none;
}

.ranking-rank {
	width: 48rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: 16rpx;
	flex-shrink: 0;
}

.rank-badge {
	width: 48rpx;
	height: 48rpx;
}

.rank-num {
	font-size: 28rpx;
	color: #666;
	font-weight: bold;
}

.rank-1 .rank-num {
	color: #FF9500;
}

.rank-2 .rank-num {
	color: #666;
}

.rank-3 .rank-num {
	color: #CD7F32;
}

.ranking-icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 16rpx;
	margin-right: 16rpx;
	flex-shrink: 0;
}

.ranking-info {
	flex: 1;
	overflow: hidden;
}

.ranking-name {
	font-size: 30rpx;
	color: #212121;
	font-weight: bold;
	display: block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ranking-tags {
	font-size: 22rpx;
	color: #999;
	display: block;
	margin-top: 4rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ranking-desc-text {
	font-size: 22rpx;
	color: #999;
	display: block;
	margin-top: 4rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.ranking-score {
	display: flex;
	align-items: center;
	flex-shrink: 0;
	margin-left: 16rpx;
}

.score-star {
	color: #FF9500;
	font-size: 24rpx;
}

.score-num {
	font-size: 28rpx;
	color: #FF9500;
	font-weight: bold;
	margin-left: 4rpx;
}

/* ===== 推荐页新样式 ===== */

/* 顶部横幅 */
.top-banner {
	position: relative;
	padding: 16rpx 24rpx 0;
}

.top-banner-swiper {
	width: 100%;
	height: 440rpx;
	border-radius: 16rpx;
	overflow: hidden;
}

.top-banner-image {
	position: relative;
	border-radius: 16rpx;
	overflow: hidden;
	width: 100%;
	height: 100%;
}

.banner-img {
	width: 100%;
	height: 100%;
}

.banner-info {
	position: absolute;
	bottom: 40rpx;
	left: 24rpx;
	right: 120rpx;
}

.banner-game-name {
	font-size: 24rpx;
	color: #FFFFFF;
	display: block;
}

.banner-title {
	font-size: 36rpx;
	color: #FFFFFF;
	font-weight: bold;
	display: block;
	margin-top: 8rpx;
}

.banner-sub {
	font-size: 22rpx;
	color: rgba(255,255,255,0.8);
	display: block;
	margin-top: 8rpx;
}

.banner-reserve {
	position: absolute;
	right: 24rpx;
	bottom: 40rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
}

.reserve-icon {
	width: 56rpx;
	height: 56rpx;
	border-radius: 12rpx;
	margin-bottom: 8rpx;
}

.reserve-btn {
	background-color: #FFFFFF;
	border-radius: 24rpx;
	padding: 8rpx 24rpx;
}

.reserve-text {
	font-size: 22rpx;
	color: #212121;
}

.banner-dots {
	position: absolute;
	left: 24rpx;
	bottom: 16rpx;
	display: flex;
	gap: 8rpx;
}

.dot {
	width: 12rpx;
	height: 12rpx;
	border-radius: 50%;
	background-color: rgba(255,255,255,0.5);
}

.dot.active {
	background-color: #FFFFFF;
}

/* 推荐游戏 */
.recommend-section {
	padding: 24rpx 24rpx 16rpx;
}

.section-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 16rpx;
}

.section-title {
	font-size: 32rpx;
	color: #212121;
	font-weight: bold;
}

.section-more {
	font-size: 24rpx;
	color: #999;
}

.recommend-list {
	background-color: #FFFFFF;
	border-radius: 16rpx;
	overflow: hidden;
}

.recommend-item {
	display: flex;
	align-items: center;
	padding: 20rpx 24rpx;
	border-bottom: 1rpx solid #F5F5F5;
}

.recommend-item:last-child {
	border-bottom: none;
}

.recommend-icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 16rpx;
	margin-right: 16rpx;
	flex-shrink: 0;
}

.recommend-info {
	flex: 1;
	overflow: hidden;
}

.recommend-name {
	font-size: 28rpx;
	color: #212121;
	font-weight: bold;
	display: block;
}

.recommend-tags {
	font-size: 22rpx;
	color: #999;
	display: block;
	margin-top: 4rpx;
}

.recommend-rating {
	display: flex;
	align-items: center;
	margin-top: 4rpx;
}

.rating-star {
	color: #FF9500;
	font-size: 22rpx;
}

.rating-num {
	font-size: 24rpx;
	color: #FF9500;
	font-weight: bold;
	margin-left: 4rpx;
}

.recommend-btn {
	background-color: #FB7299;
	border-radius: 24rpx;
	padding: 10rpx 32rpx;
	flex-shrink: 0;
}

.btn-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

/* 底部横幅 */
.bottom-banner-wrap {
	padding: 0 24rpx 16rpx;
}

.bottom-banner-img {
	width: 100%;
	height: 200rpx;
	border-radius: 16rpx;
}

/* 游戏卡片列表 */
.game-card-list {
	padding: 0 24rpx 24rpx;
}

.game-card-item {
	background-color: #FFFFFF;
	border-radius: 16rpx;
	overflow: hidden;
	margin-bottom: 16rpx;
}

.card-banner-wrap {
	position: relative;
	width: 100%;
	height: 240rpx;
	overflow: hidden;
}

.card-banner-img {
	width: 100%;
	height: 100%;
}

.card-detail {
	display: flex;
	align-items: flex-start;
	padding: 16rpx;
}

.card-icon {
	width: 100rpx;
	height: 100rpx;
	border-radius: 16rpx;
	margin-right: 16rpx;
	flex-shrink: 0;
}

.card-main-info {
	flex: 1;
	overflow: hidden;
}

.card-name-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.card-name {
	font-size: 30rpx;
	color: #212121;
	font-weight: bold;
}

.card-score {
	display: flex;
	align-items: center;
	flex-shrink: 0;
}

.card-desc {
	font-size: 22rpx;
	color: #999;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	flex: 1;
}

.card-rank {
	display: flex;
	align-items: center;
	margin-right: 12rpx;
	flex-shrink: 0;
}

.rank-fire {
	font-size: 22rpx;
}

.rank-text {
	font-size: 22rpx;
	color: #FB7299;
}

.rank-arrow {
	font-size: 22rpx;
	color: #FB7299;
	margin-left: 4rpx;
}

.card-btns {
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	flex-shrink: 0;
	margin-left: 12rpx;
}

.card-action-btn {
	border-radius: 24rpx;
	padding: 10rpx 28rpx;
}

.card-action-btn.open {
	background-color: #FB7299;
}

.card-action-btn.reserve {
	background-color: #FB7299;
}

.action-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

.card-more {
	font-size: 32rpx;
	color: #999;
	margin-top: 12rpx;
}

/* WIKI样式 */
.wiki-section-title {
	font-size: 30rpx;
	font-weight: bold;
	color: #212121;
	margin-bottom: 24rpx;
}

/* 热门推荐 - 两列网格 */
.wiki-hot-grid {
	display: flex;
	flex-wrap: wrap;
}

.wiki-hot-item {
	width: 50%;
	display: flex;
	align-items: center;
	padding: 16rpx 0;
	box-sizing: border-box;
}

.wiki-hot-icon {
	width: 80rpx;
	height: 80rpx;
	border-radius: 16rpx;
	flex-shrink: 0;
}

.wiki-hot-info {
	flex: 1;
	margin-left: 16rpx;
	overflow: hidden;
}

.wiki-hot-name {
	font-size: 26rpx;
	color: #212121;
	display: block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.wiki-hot-pages {
	font-size: 22rpx;
	color: #999999;
	display: block;
	margin-top: 4rpx;
}

.wiki-section-all {
	margin-top: 24rpx;
}

.wiki-all-grid {
	display: flex;
	flex-wrap: wrap;
}

.wiki-all-item {
	width: 50%;
	display: flex;
	align-items: center;
	padding: 16rpx 0;
	box-sizing: border-box;
}

.wiki-all-icon {
	width: 80rpx;
	height: 80rpx;
	border-radius: 16rpx;
	flex-shrink: 0;
}

.wiki-all-info {
	flex: 1;
	margin-left: 16rpx;
	overflow: hidden;
}

.wiki-all-name {
	font-size: 26rpx;
	color: #212121;
	display: block;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.wiki-all-pages {
	font-size: 22rpx;
	color: #999999;
	display: block;
	margin-top: 4rpx;
}

/* 社区样式 */
.community-section-title {
	font-size: 30rpx;
	font-weight: bold;
	color: #212121;
	margin-bottom: 16rpx;
}

.community-tags-scroll {
	white-space: nowrap;
	width: 100%;
}

.community-tags {
	display: inline-flex;
	flex-direction: row;
}

.community-tag {
	flex-shrink: 0;
	padding: 12rpx 24rpx;
	margin-right: 16rpx;
	background-color: #F5F5F5;
	border-radius: 32rpx;
}

.community-tag.active {
	background-color: #FB7299;
}

.community-tag.active .tag-text {
	color: #FFFFFF;
}

.tag-text {
	font-size: 24rpx;
	color: #666666;
	white-space: nowrap;
}

.community-list {
	background-color: #FFFFFF;
	margin-top: 16rpx;
}

.community-item {
	display: flex;
	align-items: center;
	padding: 20rpx 24rpx;
	border-bottom: 1rpx solid #F0F0F0;
}

.community-item:last-child {
	border-bottom: none;
}

.community-item-banner {
	width: 160rpx;
	height: 100rpx;
	border-radius: 12rpx;
	flex-shrink: 0;
}

.community-item-info {
	flex: 1;
	margin-left: 20rpx;
	overflow: hidden;
}

.community-item-name {
	font-size: 28rpx;
	font-weight: bold;
	color: #212121;
	display: block;
}

.community-item-follow {
	font-size: 22rpx;
	color: #999999;
	display: block;
	margin: 4rpx 0;
}

.community-item-tags {
	display: flex;
	flex-wrap: wrap;
}

.item-tag {
	font-size: 20rpx;
	color: #FB7299;
	border: 1rpx solid #FB7299;
	border-radius: 8rpx;
	padding: 2rpx 8rpx;
	margin-right: 8rpx;
	margin-top: 4rpx;
}

.community-item-btn {
	border: 1rpx solid #FB7299;
	border-radius: 32rpx;
	padding: 8rpx 24rpx;
}

.follow-text {
	font-size: 24rpx;
	color: #FB7299;
}

/* 发现页样式 */
.discover-banner {
	padding: 0 24rpx;
	margin-top: 16rpx;
}

.discover-banner .banner-image {
	width: 100%;
	height: 250rpx;
	border-radius: 16rpx;
}

.discover-grid {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.discover-item {
	width: 23%;
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 24rpx;
}

.discover-item-icon {
	width: 100%;
	height: 120rpx;
	border-radius: 16rpx;
	margin-bottom: 8rpx;
}

.discover-item-name {
	font-size: 22rpx;
	color: #212121;
	text-align: center;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	width: 100%;
}

.discover-scroll {
	white-space: nowrap;
}

.discover-scroll-list {
	display: inline-flex;
}

.discover-scroll-item {
	width: 160rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-right: 24rpx;
}

.discover-scroll-icon {
	width: 160rpx;
	height: 160rpx;
	border-radius: 16rpx;
	margin-bottom: 8rpx;
}

.discover-scroll-name {
	font-size: 22rpx;
	color: #212121;
	text-align: center;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	width: 100%;
}

.review-scroll {
	white-space: nowrap;
}

.review-scroll-list {
	display: inline-flex;
}

.review-card {
	width: 500rpx;
	background-color: #F5F5F5;
	border-radius: 16rpx;
	padding: 24rpx;
	margin-right: 24rpx;
}

.review-quote {
	font-size: 48rpx;
	color: #FB7299;
	line-height: 1;
}

.review-text {
	font-size: 26rpx;
	color: #212121;
	line-height: 1.5;
	display: block;
	margin: 8rpx 0 16rpx;
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical;
}

.review-user {
	display: flex;
	align-items: center;
}

.review-avatar {
	width: 60rpx;
	height: 60rpx;
	border-radius: 50%;
	flex-shrink: 0;
}

.review-info {
	flex: 1;
	margin-left: 12rpx;
}

.review-name {
	font-size: 24rpx;
	color: #212121;
	display: block;
}

.review-level {
	font-size: 20rpx;
	color: #FB7299;
	display: block;
}

.review-stars {
	display: flex;
}

.star {
	color: #FB7299;
	font-size: 20rpx;
}

/* 我的页样式 */
.mine-user {
	position: relative;
}

.mine-banner {
	width: 100%;
	height: 200rpx;
}

.mine-user-info {
	position: absolute;
	bottom: -40rpx;
	left: 24rpx;
	display: flex;
	align-items: center;
}

.mine-user-detail {
	display: flex;
	flex-direction: column;
	margin-left: 16rpx;
}

.mine-user-row {
	display: flex;
	align-items: center;
	gap: 12rpx;
}

.mine-avatar {
	width: 120rpx;
	height: 120rpx;
	border-radius: 50%;
	border: 4rpx solid #FFFFFF;
}

.mine-login {
	font-size: 26rpx;
	color: #666666;
	cursor: pointer;
}

.mine-username {
	font-size: 32rpx;
	font-weight: bold;
	color: #212121;
}

.mine-uid {
	font-size: 22rpx;
	color: #999999;
}

.mine-level {
	font-size: 20rpx;
	color: #FFFFFF;
	background-color: #FB7299;
	padding: 2rpx 10rpx;
	border-radius: 8rpx;
}

/* 关注/粉丝统计 */
.mine-stats {
	position: absolute;
	bottom: -40rpx;
	right: 24rpx;
	display: flex;
	align-items: center;
	background-color: #FFFFFF;
	border-radius: 24rpx;
	padding: 12rpx 24rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
}

.mine-stat-item {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.mine-stat-num {
	font-size: 28rpx;
	font-weight: bold;
	color: #212121;
}

.mine-stat-label {
	font-size: 20rpx;
	color: #999999;
	margin-top: 4rpx;
}

.mine-stat-divider {
	width: 1rpx;
	height: 40rpx;
	background-color: #E0E0E0;
	margin: 0 24rpx;
}

/* Steam绑定卡片 */
.mine-steam-card {
	margin-top: 56rpx;
	margin-left: 24rpx;
	margin-right: 24rpx;
	background-color: #1E1E1E;
	border-radius: 16rpx;
	padding: 24rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.steam-card-left {
	display: flex;
	align-items: center;
}

.steam-icon {
	font-size: 48rpx;
	margin-right: 16rpx;
}

.steam-info {
	display: flex;
	flex-direction: column;
}

.steam-title {
	font-size: 26rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.steam-desc {
	font-size: 22rpx;
	color: #999999;
	margin-top: 4rpx;
}

.steam-bind-btn {
	background-color: #3A3A3A;
	border-radius: 24rpx;
	padding: 12rpx 24rpx;
}

.steam-bind-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

/* 游戏菜单样式 */
.mine-menu {
	background-color: #FFFFFF;
	margin-top: 56rpx;
}

.mine-menu-bottom {
	margin-top: 16rpx;
}

.mine-menu-item {
	display: flex;
	align-items: center;
	padding: 28rpx 24rpx;
	border-bottom: 1rpx solid #F0F0F0;
}

.mine-menu-item:last-child {
	border-bottom: none;
}

.menu-emoji {
	font-size: 36rpx;
	margin-right: 16rpx;
	width: 48rpx;
	text-align: center;
}

.menu-icon {
	font-size: 36rpx;
	margin-right: 16rpx;
}

.menu-icon-img {
	width: 48rpx;
	height: 48rpx;
	margin-right: 16rpx;
}

.menu-text {
	flex: 1;
	font-size: 28rpx;
	color: #212121;
}

.menu-count {
	font-size: 24rpx;
	color: #999999;
	margin-right: 16rpx;
}

.menu-arrow {
	font-size: 36rpx;
	color: #999999;
}

/* 底部导航 */
.bottom-nav {
	display: flex;
	background-color: #FFFFFF;
	border-top: 1rpx solid #F0F0F0;
	padding-bottom: env(safe-area-inset-bottom);
}

.bottom-tab {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 12rpx 0;
}

.bottom-tab-icon {
	width: 48rpx;
	height: 48rpx;
	margin-bottom: 4rpx;
}

/* CSS绘制的底部图标 */
.bottom-tab-icon-css {
	width: 48rpx;
	height: 48rpx;
	margin-bottom: 4rpx;
	background-size: contain;
	background-repeat: no-repeat;
	background-position: center;
}

/* 精选 - 游戏手柄图标 */
.tab-icon-0 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="3"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="6" y1="12" x2="10" y2="12"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></svg>');
}
.active .tab-icon-0 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="3"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="6" y1="12" x2="10" y2="12"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></svg>');
}

/* WIKI - 书本图标 */
.tab-icon-1 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/></svg>');
}
.active .tab-icon-1 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/></svg>');
}

/* 社区 - 对话气泡图标 */
.tab-icon-2 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>');
}
.active .tab-icon-2 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>');
}

/* 发现 - 指南针图标 */
.tab-icon-3 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>');
}
.active .tab-icon-3 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>');
}

/* 我的 - 人物图标 */
.tab-icon-4 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>');
}
.active .tab-icon-4 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23FB7299" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>');
}

.bottom-tab-text {
	font-size: 20rpx;
	color: #999999;
}

.bottom-tab.active .bottom-tab-text {
	color: #FB7299;
}

/* 发现页网格布局（替代横向滚动） */
.discover-grid {
	display: flex;
	flex-wrap: wrap;
	padding: 0 16rpx;
}

.discover-grid .discover-item {
	width: 20%;
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 20rpx;
}

.discover-grid .discover-item-icon {
	width: 96rpx;
	height: 96rpx;
	border-radius: 16rpx;
	margin-bottom: 8rpx;
}

.discover-grid .discover-item-name {
	font-size: 22rpx;
	color: #333333;
	text-align: center;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	max-width: 100%;
}

/* 热门评价网格布局 */
.review-grid {
	display: flex;
	flex-wrap: wrap;
	padding: 0 16rpx;
}

.review-grid .review-card {
	width: 48%;
	background-color: #F5F5F5;
	border-radius: 16rpx;
	padding: 20rpx;
	margin-bottom: 16rpx;
	margin-right: 4%;
	box-sizing: border-box;
}

.review-grid .review-card:nth-child(even) {
	margin-right: 0;
}

/* 隐藏所有滚动条 */
.content-scroll::-webkit-scrollbar {
	display: none !important;
	width: 0 !important;
	height: 0 !important;
}

.content-scroll {
	scrollbar-width: none !important;
	-ms-overflow-style: none !important;
}

/* ===== 夜间模式样式 ===== */
.page.dark-mode {
	background-color: #1a1a1a !important;
	transition: background-color 0.3s ease;
}

.page.dark-mode .search-bar {
	background-color: #2a2a2a;
}

.page.dark-mode .search-input-wrap {
	background-color: #3a3a3a;
}

.page.dark-mode .search-placeholder {
	color: #888;
}

.page.dark-mode .tab-bar {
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

.page.dark-mode .content-scroll {
	background-color: #1a1a1a;
}

.page.dark-mode .top-banner {
	background-color: #1a1a1a;
}

.page.dark-mode .banner-info {
	background-color: rgba(0, 0, 0, 0.5);
}

.page.dark-mode .banner-game-name {
	color: #f5f5f5;
}

.page.dark-mode .banner-title {
	color: #e0e0e0;
}

.page.dark-mode .banner-sub {
	color: #b0b0b0;
}

.page.dark-mode .reserve-btn {
	background-color: #FB7299;
}

.page.dark-mode .reserve-text {
	color: #fff;
}

.page.dark-mode .recommend-section {
	background-color: #1a1a1a;
}

.page.dark-mode .section-header {
	background-color: #1a1a1a;
}

.page.dark-mode .section-title {
	color: #f5f5f5;
}

.page.dark-mode .section-more {
	color: #888;
}

.page.dark-mode .recommend-item {
	background-color: #2a2a2a;
}

.page.dark-mode .recommend-name {
	color: #f5f5f5;
}

.page.dark-mode .recommend-tags {
	color: #888;
}

.page.dark-mode .rating-num {
	color: #FB7299;
}

.page.dark-mode .recommend-btn {
	background-color: #FB7299;
}

.page.dark-mode .btn-text {
	color: #fff;
}

.page.dark-mode .hot-section {
	background-color: #1a1a1a;
}

.page.dark-mode .hot-item {
	background-color: #2a2a2a;
}

.page.dark-mode .hot-name {
	color: #f5f5f5;
}

.page.dark-mode .hot-desc {
	color: #888;
}

.page.dark-mode .hot-score {
	color: #FB7299;
}

.page.dark-mode .community-section {
	background-color: #1a1a1a;
}

.page.dark-mode .community-item {
	background-color: #2a2a2a;
}

.page.dark-mode .community-name {
	color: #f5f5f5;
}

.page.dark-mode .community-desc {
	color: #888;
}

.page.dark-mode .video-card {
	background-color: #2a2a2a;
}

.page.dark-mode .video-title {
	color: #f5f5f5;
}

.page.dark-mode .video-info {
	color: #888;
}

.page.dark-mode .new-section {
	background-color: #1a1a1a;
}

.page.dark-mode .new-item {
	background-color: #2a2a2a;
}

.page.dark-mode .new-name {
	color: #f5f5f5;
}

.page.dark-mode .new-desc {
	color: #888;
}

.page.dark-mode .new-score {
	color: #FB7299;
}

.page.dark-mode .mine-section {
	background-color: #1a1a1a;
}

.page.dark-mode .mine-header {
	background-color: #2a2a2a;
}

.page.dark-mode .mine-name {
	color: #f5f5f5;
}

.page.dark-mode .mine-desc {
	color: #888;
}

.page.dark-mode .mine-menu-item {
	background-color: #2a2a2a;
}

.page.dark-mode .mine-menu-name {
	color: #f5f5f5;
}

.page.dark-mode .mine-menu-desc {
	color: #888;
}

.page.dark-mode .discover-grid .discover-item-name {
	color: #e0e0e0;
}

.page.dark-mode .review-grid .review-card {
	background-color: #2a2a2a;
}

.page.dark-mode .back-icon {
	color: #e0e0e0;
}

.page.dark-mode .bell-icon-img {
	filter: brightness(0.8);
}

.page.dark-mode .search-icon-img {
	filter: brightness(0.8);
}

.page.dark-mode .tab-search-icon {
	filter: brightness(0.8);
}

.page.dark-mode .tab-bell-icon {
	filter: brightness(0.8);
}

.page.dark-mode .menu-text {
	color: #f5f5f5;
}

.page.dark-mode .menu-count {
	color: #b0b0b0;
}

.page.dark-mode .menu-arrow {
	color: #b0b0b0;
}

.page.dark-mode .mine-stat-num {
	color: #f5f5f5;
}

.page.dark-mode .mine-stat-label {
	color: #b0b0b0;
}

.page.dark-mode .mine-stat-divider {
	background-color: #3a3a3a;
}

.page.dark-mode .mine-menu-item {
	border-bottom-color: #3a3a3a;
}

.page.dark-mode .bottom-nav {
	background-color: #2a2a2a;
	border-top-color: #3a3a3a;
}

.page.dark-mode .bottom-tab-text {
	color: #b0b0b0;
}

.page.dark-mode .bottom-tab.active .bottom-tab-text {
	color: #FB7299;
}

.page.dark-mode .tab-icon-0 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b0b0b0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="3"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="6" y1="12" x2="10" y2="12"/><circle cx="15" cy="11" r="1"/><circle cx="17" cy="13" r="1"/></svg>');
}

.page.dark-mode .tab-icon-1 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b0b0b0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/></svg>');
}

.page.dark-mode .tab-icon-2 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b0b0b0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>');
}

.page.dark-mode .tab-icon-3 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b0b0b0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>');
}

.page.dark-mode .tab-icon-4 {
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b0b0b0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>');
}

.page.dark-mode .steam-card {
	background-color: #2a2a2a;
}

.page.dark-mode .steam-title {
	color: #f5f5f5;
}

.page.dark-mode .steam-desc {
	color: #b0b0b0;
}

.page.dark-mode .steam-bind-btn {
	background-color: #3a3a3a;
}

.page.dark-mode .steam-bind-text {
	color: #f5f5f5;
}

.page.dark-mode .mine-section-title {
	color: #f5f5f5;
}
</style>