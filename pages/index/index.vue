<template>
	<view class="page" :class="{ 'dark-mode': isDarkMode }">
		<!-- 自定义顶部导航栏 -->
		<view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
			<!-- 顶部栏：头像 + 搜索框 + 图标 -->
			<view class="top-bar">
				<image class="top-avatar" :src="userAvatar" mode="aspectFill" lazy-load @click="goMy" />
				<view class="search-box" @click="toggleSearch">
					<text class="search-icon"></text>
					<text class="search-text">{{ searchText }}</text>
				</view>
				<view class="top-right">
				<view class="top-icon-wrap" @click="handleGame">
					<text class="top-icon-badge"></text>
					<text class="top-icon game-icon"></text>
				</view>
				<view class="top-icon-wrap" @click="handleMail">
					<text class="top-icon mail-icon"></text>
				</view>
			</view>
			</view>
			<!-- 分类标签栏 -->
		<scroll-view 
			v-if="!isSearching" 
			class="tab-scroll" 
			scroll-x 
			:show-scrollbar="false"
			:scroll-into-view="scrollIntoView"
			scroll-with-animation
		>
			<view class="tab-list">
				<view 
					v-for="(tab, index) in tabs" 
					:key="index"
					:id="'tab-' + index"
					class="tab-item"
					:class="{ active: currentTab === index }"
					@click="switchTab(index)"
				>
					<text class="tab-text" :class="{ active: currentTab === index }">{{ tab }}</text>
				</view>
				<view class="tab-more" @click="showMoreTabs">
					<text class="tab-more-icon"></text>
				</view>
			</view>
		</scroll-view>
		</view>
		
		<!-- 搜索页面（全屏覆盖） -->
		<view v-if="isSearching" class="search-page-overlay">
			<!-- 状态栏占位 -->
			<view class="search-status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
			
			<!-- 顶部搜索栏 -->
			<view class="search-top-bar">
				<text class="search-back-arrow" @click="exitSearch">‹</text>
				<view class="search-bar-input" @click="focusInput">
					<text class="search-bar-icon"></text>
					<input 
						class="search-bar-field" 
						type="text" 
						placeholder="足球赛直播" 
						v-model="searchKeyword" 
						@input="onSearchInput" 
						@confirm="doSearch" 
						@focus="showSuggestions"
						@blur="hideSuggestions"
					/>
				</view>
				<text class="search-bar-btn" @click="doSearch">搜索</text>
			</view>
			
			<!-- 搜索内容 -->
			<scroll-view class="search-content" scroll-y v-if="!searchKeyword">
				<!-- bilibili热搜标题行 -->
				<view class="hot-search-header-row">
					<text class="hot-search-title">bilibili热搜</text>
					<view class="hot-search-more" @click="handleHotMore">
						<text class="hot-search-more-text">完整榜单 &gt;</text>
					</view>
				</view>
				
				<!-- bilibili热搜列表 -->
				<view class="hot-search-section">
					<view class="hot-search-list">
						<!-- 左列 -->
						<view class="hot-search-col">
							<view class="hot-search-item" v-for="(item, index) in hotSearchLeft" :key="'l' + index" @click="selectHotSearch(item.text)">
								<text class="hot-search-text">{{ item.text }}</text>
								<text v-if="item.emoji" class="hot-search-emoji">{{ item.emoji }}</text>
								<view v-if="item.badge" class="hot-search-badge" :class="'badge-' + item.badge.type">
									<text class="badge-text">{{ item.badge.text }}</text>
								</view>
							</view>
						</view>
						<!-- 右列 -->
						<view class="hot-search-col">
							<view class="hot-search-item" v-for="(item, index) in hotSearchRight" :key="'r' + index" @click="selectHotSearch(item.text)">
								<text class="hot-search-text">{{ item.text }}</text>
								<text v-if="item.emoji" class="hot-search-emoji">{{ item.emoji }}</text>
								<view v-if="item.badge" class="hot-search-badge" :class="'badge-' + item.badge.type">
									<text class="badge-text">{{ item.badge.text }}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
				
				<!-- 搜索发现 -->
				<view class="search-discover-section">
					<view class="section-header">
						<text class="section-title">搜索发现</text>
						<view class="section-icons">
							<text class="section-icon refresh-icon" @click="refreshDiscover">↻</text>
							<text class="section-icon eye-icon" @click="viewHistory">👁</text>
						</view>
					</view>
					<view class="discover-tags">
						<view 
							class="discover-tag" 
							v-for="(item, index) in discoverList" 
							:key="index" 
							@click="selectHotSearch(item.text)"
						>
							<text class="discover-tag-text">{{ item.text }}</text>
							<text v-if="item.sub" class="discover-tag-sub">{{ item.sub }}</text>
						</view>
					</view>
				</view>
				
				<!-- 搜索反馈 -->
				<view class="search-feedback">
					<view class="feedback-btn">
						<text class="feedback-text">反馈</text>
						<text class="feedback-icon">⚐</text>
					</view>
				</view>
			</scroll-view>
			
			<!-- 搜索结果 -->
			<scroll-view v-else class="search-result-content" scroll-y>
				<view class="result-list">
					<view class="result-item" v-for="item in searchResults" :key="item.id" @click="goVideoDetail(item)">
						<view class="result-cover-wrap">
							<image class="result-cover" :src="item.cover" mode="aspectFill" lazy-load />
							<view class="result-duration">{{ item.duration }}</view>
						</view>
						<view class="result-info">
							<text class="result-title">{{ item.title }}</text>
							<view class="result-meta">
								<text class="result-stat">{{ item.views }}</text>
								<text class="result-author">{{ item.author }}</text>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
		
		<!-- 主内容区域 -->
		<scroll-view 
			v-if="!isSearching"
			class="video-scroll" 
			scroll-y 
			:style="{ top: headerHeight + 'px' }"
			:refresher-enabled="true"
			:refresher-triggered="isRefreshing"
			@refresherrefresh="onRefresh"
			@scrolltolower="loadMore"
		>
			<!-- ===== 骨架屏 Loading ===== -->
			<view v-if="isLoading" class="skeleton-container">
				<!-- 推荐大卡片骨架 -->
				<view v-if="currentTab === 1" class="skeleton-card">
					<view class="skeleton-card-cover skeleton-animate"></view>
					<view class="skeleton-card-info">
						<view class="skeleton-line skeleton-animate" style="width: 85%;"></view>
						<view class="skeleton-line skeleton-animate" style="width: 55%;"></view>
					</view>
				</view>
				<!-- 瀑布流骨架 -->
				<view class="skeleton-grid">
					<view v-for="i in 4" :key="i" class="skeleton-item">
						<view class="skeleton-cover skeleton-animate"></view>
						<view class="skeleton-info">
							<view class="skeleton-line skeleton-animate" style="width: 90%;"></view>
							<view class="skeleton-line skeleton-animate" style="width: 50%;"></view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- ===== 足球季Tab ===== -->
			<view v-else-if="currentTab === 2" class="football-section">
				<!-- 顶部Header标签 -->
				<view class="football-header-banner">
					<text class="header-text">上B站</text>
					<image class="header-mascot" src="/static/football/mascot.png" mode="aspectFit" />
					<text class="header-text-right">与世界干杯</text>
				</view>

				<!-- 顶部视频 -->
				<view class="football-top-video-wrap" @click="goVideoDetail({videoUrl: '/static/football/video/dingbudiyige.mp4', title: '英格兰4-2克罗地亚！哈里凯恩梅开二度，贝林厄姆破门，...', views: '', danmaku: ''})">
					<video 
						class="football-top-video" 
						id="top-football-video"
						src="/static/football/video/dingbudiyige.mp4" 
						:controls="false"
						:autoplay="true"
						:muted="true"
						:loop="true"
						:show-center-play-btn="false"
						:enable-progress-gesture="false"
						object-fit="cover"
					/>
				</view>
				<text class="football-top-video-caption">英格兰4-2克罗地亚！哈里凯恩梅开二度，贝林厄姆破门，...</text>

				<!-- 5个功能入口 -->
				<view class="football-feature-row">
					<view class="feature-box" v-for="(item, index) in featureList" :key="index" @click="handleFeature(item)">
						<view class="feature-icon-wrap" :class="'feature-color-' + (index + 1)">
							<image class="feature-icon-img" :src="item.icon" mode="aspectFit" />
						</view>
						<text class="feature-label">{{ item.name }}</text>
					</view>
				</view>

				<!-- 黄健翔入驻通知 -->
				<view class="notice-bar" @click="handleNotice">
					<image class="notice-avatar" src="/static/football/huangjianxiang.jpg" mode="aspectFill" />
					<text class="notice-text">大家好，我是黄健翔，今天入驻B站了！</text>
					<text class="notice-arrow">›</text>
				</view>

				<!-- ===== 热点直击 ===== -->
				<view class="section-blue-top section-hot">
					<view class="section-header-blue">
						<image class="section-logo" src="/static/football/logo-hot.png" mode="aspectFit" />
						<text class="section-title-blue">热点直击</text>
					</view>
					<view class="football-video-grid">
						<view class="football-video-card" v-for="(item, index) in hotVideos" :key="index">
							<view class="football-video-cover-wrap">
								<video 
									class="football-video-player" 
									:id="'hot-video-' + index"
									:src="item.videoUrl" 
									:controls="false"
									:autoplay="true"
									:muted="videoStates['hot-' + index] ? videoStates['hot-' + index].muted : true"
									:loop="true"
									:show-center-play-btn="false"
									:enable-progress-gesture="false"
									object-fit="cover"
								/>
								<view class="football-video-bottom">
									<view class="football-video-stats">
										<text class="football-video-views">{{ item.views }}</text>
										<text class="football-video-danmaku">{{ item.danmaku }}</text>
									</view>
									<text class="football-video-duration">{{ item.duration }}</text>
								</view>
								<view class="video-controls-overlay">
									<view class="control-btn play-pause-btn" @click.stop="togglePlayPause('hot', index)">
										<text class="control-icon">{{ videoStates['hot-' + index]?.playing ? '⏸' : '▶' }}</text>
									</view>
									<view class="control-btn mute-btn" @click.stop="toggleMute('hot', index)">
										<text class="control-icon">{{ videoStates['hot-' + index]?.muted ? '🔇' : '🔊' }}</text>
									</view>
								</view>
							</view>
							<text class="football-video-title" @click="goVideoDetail(item)">{{ item.title }}</text>
						</view>
					</view>
					<view class="section-more-btn" @click="loadMore('hot')">
						<text class="more-text-blue">查看更多 ›</text>
					</view>
				</view>

				<!-- ===== 前方观赛 ===== -->
				<view class="section-green-top section-live">
					<view class="section-header-green">
						<image class="section-logo" src="/static/football/logo-live.png" mode="aspectFit" />
						<text class="section-title-green">前方观赛</text>
					</view>
					<view class="football-video-grid">
						<view class="football-video-card" v-for="(item, index) in liveVideos" :key="index">
							<view class="football-video-cover-wrap">
								<video 
									class="football-video-player" 
									:id="'live-video-' + index"
									:src="item.videoUrl" 
									:controls="false"
									:autoplay="true"
									:muted="videoStates['live-' + index] ? videoStates['live-' + index].muted : true"
									:loop="true"
									:show-center-play-btn="false"
									:enable-progress-gesture="false"
									object-fit="cover"
								/>
								<view class="football-video-bottom">
									<view class="football-video-stats">
										<text class="football-video-views">{{ item.views }}</text>
										<text class="football-video-danmaku">{{ item.danmaku }}</text>
									</view>
									<text class="football-video-duration">{{ item.duration }}</text>
								</view>
								<view class="video-controls-overlay">
									<view class="control-btn play-pause-btn" @click.stop="togglePlayPause('live', index)">
										<text class="control-icon">{{ videoStates['live-' + index]?.playing ? '⏸' : '▶' }}</text>
									</view>
									<view class="control-btn mute-btn" @click.stop="toggleMute('live', index)">
										<text class="control-icon">{{ videoStates['live-' + index]?.muted ? '🔇' : '🔊' }}</text>
									</view>
								</view>
							</view>
							<text class="football-video-title" @click="goVideoDetail(item)">{{ item.title }}</text>
						</view>
					</view>
					<view class="section-more-btn" @click="loadMore('live')">
						<text class="more-text-green">查看更多 ›</text>
					</view>
				</view>

				<!-- ===== 深度解读 ===== -->
				<view class="section-white-top section-deep">
					<view class="section-header-white">
						<image class="section-logo" src="/static/football/logo-deep.png" mode="aspectFit" />
						<text class="section-title-deep">深度解读</text>
					</view>
					<view class="football-video-grid">
						<view class="football-video-card" v-for="(item, index) in deepVideos" :key="index">
							<view class="football-video-cover-wrap">
								<video 
									class="football-video-player" 
									:id="'deep-video-' + index"
									:src="item.videoUrl" 
									:controls="false"
									:autoplay="true"
									:muted="videoStates['deep-' + index] ? videoStates['deep-' + index].muted : true"
									:loop="true"
									:show-center-play-btn="false"
									:enable-progress-gesture="false"
									object-fit="cover"
								/>
								<view class="football-video-bottom">
									<view class="football-video-stats">
										<text class="football-video-views">{{ item.views }}</text>
										<text class="football-video-danmaku">{{ item.danmaku }}</text>
									</view>
									<text class="football-video-duration">{{ item.duration }}</text>
								</view>
								<view class="video-controls-overlay">
									<view class="control-btn play-pause-btn" @click.stop="togglePlayPause('deep', index)">
										<text class="control-icon">{{ videoStates['deep-' + index]?.playing ? '⏸' : '▶' }}</text>
									</view>
									<view class="control-btn mute-btn" @click.stop="toggleMute('deep', index)">
										<text class="control-icon">{{ videoStates['deep-' + index]?.muted ? '🔇' : '🔊' }}</text>
									</view>
								</view>
							</view>
							<text class="football-video-title" @click="goVideoDetail(item)">{{ item.title }}</text>
						</view>
					</view>
					<view class="section-more-btn" @click="loadMore('deep')">
						<text class="more-text-gray">查看更多 ›</text>
					</view>
				</view>

				<!-- ===== UP评球室 ===== -->
				<view class="section-green-top section-up">
					<view class="section-header-green">
						<image class="section-logo" src="/static/football/logo-up.png" mode="aspectFit" />
						<text class="section-title-green">UP评球室</text>
					</view>
					<view class="football-video-grid">
						<view class="football-video-card" v-for="(item, index) in upVideos" :key="index">
							<view class="football-video-cover-wrap">
								<video 
									class="football-video-player" 
									:id="'up-video-' + index"
									:src="item.videoUrl" 
									:controls="false"
									:autoplay="true"
									:muted="videoStates['up-' + index] ? videoStates['up-' + index].muted : true"
									:loop="true"
									:show-center-play-btn="false"
									:enable-progress-gesture="false"
									object-fit="cover"
								/>
								<view class="football-video-bottom">
									<view class="football-video-stats">
										<text class="football-video-views">{{ item.views }}</text>
										<text class="football-video-danmaku">{{ item.danmaku }}</text>
									</view>
									<text class="football-video-duration">{{ item.duration }}</text>
								</view>
								<view class="video-controls-overlay">
									<view class="control-btn play-pause-btn" @click.stop="togglePlayPause('up', index)">
										<text class="control-icon">{{ videoStates['up-' + index]?.playing ? '⏸' : '▶' }}</text>
									</view>
									<view class="control-btn mute-btn" @click.stop="toggleMute('up', index)">
										<text class="control-icon">{{ videoStates['up-' + index]?.muted ? '🔇' : '🔊' }}</text>
									</view>
								</view>
							</view>
							<text class="football-video-title" @click="goVideoDetail(item)">{{ item.title }}</text>
						</view>
					</view>
					<view class="section-more-btn" @click="loadMore('up')">
						<text class="more-text-green">查看更多 ›</text>
					</view>
				</view>

				<!-- ===== 热门话题 ===== -->
				<view class="section-blue-top section-topics">
					<view class="section-header-blue">
						<image class="section-logo" src="/static/football/logo-topics.png" mode="aspectFit" />
						<text class="section-title-blue">热门话题</text>
					</view>
					<view class="topics-card">
						<view class="topic-item" v-for="(item, index) in hotTopics" :key="index" @click="handleTopic(item)">
							<text class="topic-hash">#</text>
							<text class="topic-title">{{ item.title }}</text>
							<view class="topic-btn" @click.stop="handleTopicBtn(item)">
								<text class="topic-btn-text">点击查看</text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- ===== 推荐Tab：大卡片推荐 ===== -->
			<view v-else-if="currentTab === 1" class="recommend-section">
				<!-- 推荐大卡片 -->
				<view class="rec-card" @click="goVideoDetail(recommendVideo)">
					<view class="rec-card-cover" :style="{ background: recommendVideo.gradient }">
						<image class="rec-card-image" :src="recommendVideo.cover" mode="aspectFill" lazy-load />
						<view class="rec-card-stats">
							<text class="rec-stat">{{ recommendVideo.views }}</text>
							<text class="rec-stat">{{ recommendVideo.danmaku }}</text>
						</view>
						<view class="rec-card-duration">{{ recommendVideo.duration }}</view>
					</view>
					<view class="rec-card-info">
						<text class="rec-card-title">{{ recommendVideo.title }}</text>
						<view class="rec-card-meta">
							<text class="rec-card-author">{{ recommendVideo.author }}</text>
						</view>
					</view>
				</view>
				<!-- 推荐视频瀑布流 -->
				<view class="video-list">
					<view class="video-item" v-for="item in videoList" :key="item.id" @click="goVideoDetail(item)">
						<view class="video-cover-wrap" :style="{ background: item.gradient }">
							<image class="video-cover" :src="item.cover" mode="aspectFill" lazy-load />
							<view class="video-stats">
								<text class="video-stat">{{ item.views }}</text>
								<text class="video-stat">{{ item.danmaku }}</text>
							</view>
							<view class="video-duration">{{ item.duration }}</view>
						</view>
						<view class="video-info">
							<text class="video-title text-ellipsis-2">{{ item.title }}</text>
							<view class="video-author-row">
								<view class="video-author-left">
									<text v-if="item.tag" class="author-tag" :class="{ followed: item.followed }">{{ item.tag }}</text>
									<text class="author-name text-ellipsis">{{ item.author }}</text>
								</view>
								<text class="video-more"></text>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- ===== 会员购Tab：商城样式 ===== -->
			<view v-else-if="currentTab === 2" class="member-mall-section">
				<view class="wc-banner" :style="{ background: wcBanner.gradient }" @click="openMallBanner">
					<view class="wc-banner-content">
						<text class="wc-banner-badge">{{ wcBanner.badge }}</text>
						<text class="wc-banner-title">{{ wcBanner.title }}</text>
						<text class="wc-banner-subtitle">{{ wcBanner.subtitle }}</text>
						<view class="wc-banner-tags">
							<text class="wc-banner-tag" v-for="(tag, index) in wcBanner.tags" :key="index">{{ tag }}</text>
						</view>
						<view class="wc-banner-action">
							<text class="wc-banner-action-text">{{ wcBanner.actionText }}</text>
						</view>
					</view>
					<view class="wc-banner-visual">
						<view class="wc-banner-visual-card wc-banner-visual-main">
							<text class="wc-banner-visual-icon">🧸</text>
							<text class="wc-banner-visual-label">手办雕像</text>
						</view>
						<view class="wc-banner-visual-card wc-banner-visual-side wc-banner-visual-top">
							<text class="wc-banner-visual-icon">🎁</text>
						</view>
						<view class="wc-banner-visual-card wc-banner-visual-side wc-banner-visual-bottom">
							<text class="wc-banner-visual-icon">🎫</text>
						</view>
					</view>
				</view>
				<view class="wc-entries">
					<view class="wc-entry" v-for="(entry, index) in wcEntries" :key="index" @click="handleMenu(entry)">
						<view class="wc-entry-icon">
							<image class="wc-entry-icon-img" :src="entry.icon" mode="aspectFit" lazy-load />
						</view>
						<text class="wc-entry-name">{{ entry.name }}</text>
					</view>
				</view>
				<view class="wc-hot-section">
					<view class="wc-hot-header">
						<view class="wc-hot-logo">
							<text class="wc-hot-logo-icon">M</text>
							<text class="wc-hot-logo-text">会员购精选</text>
						</view>
						<text class="wc-hot-more" @click="openMallMore">更多</text>
					</view>
					<view class="wc-goods-grid">
						<view class="wc-good-card" v-for="item in wcGoods" :key="item.id" @click="openMallDetail(item)">
							<view class="wc-good-cover" :style="{ background: item.coverGradient }">
								<text v-if="item.coverTag" class="wc-good-cover-tag">{{ item.coverTag }}</text>
								<image class="wc-good-cover-img" :src="item.cover" mode="aspectFill" lazy-load />
							</view>
							<view class="wc-good-info">
								<text class="wc-good-title text-ellipsis-2">{{ item.title }}</text>
								<text class="wc-good-desc text-ellipsis">{{ item.desc }}</text>
								<view class="wc-good-meta">
									<text class="wc-good-price">¥{{ item.price }}</text>
									<text class="wc-good-want">{{ item.want }}</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- ===== 其他Tab：普通瀑布流 ===== -->
			<view v-else class="video-list">
				<view class="video-item" v-for="item in videoList" :key="item.id" @click="goVideoDetail(item)">
					<view class="video-cover-wrap" :style="{ background: item.gradient }">
						<image class="video-cover" :src="item.cover" mode="aspectFill" lazy-load />
						<view class="video-stats">
							<text class="video-stat">{{ item.views }}</text>
							<text class="video-stat">{{ item.danmaku }}</text>
						</view>
						<view class="video-duration">{{ item.duration }}</view>
					</view>
					<view class="video-info">
						<text class="video-title text-ellipsis-2">{{ item.title }}</text>
						<view class="video-author-row">
							<view class="video-author-left">
								<text v-if="item.tag" class="author-tag" :class="{ followed: item.followed }">{{ item.tag }}</text>
								<text class="author-name text-ellipsis">{{ item.author }}</text>
							</view>
							<text class="video-more"></text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 加载更多 -->
			<view class="load-more">
				<text class="load-more-text">- 到底啦 -</text>
			</view>
		</scroll-view>
		
		<!-- 悬浮发布按钮 -->
		<view class="floating-publish" @click="openPublish" v-if="!isSearching">
			<text class="floating-publish-icon">+</text>
		</view>
		<custom-tab-bar />
	</view>
</template>

<script>
import { getVideos, getRecommendedVideos, searchVideos } from '@/data/video.js'
import CustomTabBar from '@/components/custom-tab-bar/custom-tab-bar.vue'

// 标签列表
const tabs = ['直播', '推荐', '足球季', '热门', '追番', '影视', '动画', '音乐', '游戏', '知识', '科技', '美食']

// 搜索框轮播文字
const searchTexts = [
	'乡村艳艳艳·8分钟...',
	'原神4.5版本攻略',
	'今日美食推荐',
	'最新番剧排行',
	'科技数码评测'
]

// 搜索发现（推荐标签）
const searchSuggestions = [
	'欧阳春晓少女背',
	'一数老师 高中数学',
	'帕梅拉全身燃脂',
	'小黄人电影',
	'我的自卑杀死了我的青春',
	'爽哥好爽w',
	'欧阳春晓 练背',
	'幼儿英语启蒙磨耳朵',
	'一数老师',
	'小远vlog',
	'帕梅拉',
	'一数老师初中数学'
]

// bilibili热搜 - 左列
const hotSearchLeft = [
	{ text: '盘点世界杯历史上最佳射手', emoji: '', badge: { text: '新', type: 'new' } },
	{ text: '马宁世界杯首场比赛确定', emoji: '', badge: { text: '热', type: 'hot' } },
	{ text: '复盘方博0-3不敌黄友政', emoji: '', badge: { text: '新', type: 'new' } },
	{ text: '人类灭蚊新手段', emoji: '', badge: null },
	{ text: '猛烈梅雨来了', emoji: '', badge: null },
]

// bilibili热搜 - 右列
const hotSearchRight = [
	{ text: 'KSG战胜重庆狼队 KPL', emoji: '', badge: null },
	{ text: '绿龙第三阶段晋级Vlog', emoji: '', badge: null },
	{ text: '朱正廷哈妮克孜心间错开播', emoji: '', badge: null },
	{ text: '英格兰vs克罗地亚前瞻', emoji: '', badge: { text: '新', type: 'new' } },
	{ text: '葡萄牙对战刚果赛事前瞻', emoji: '', badge: null },
]

export default {
	components: { CustomTabBar },
	data() {
		return {
			tabs,
			currentTab: 1,
			scrollIntoView: 'tab-1',
			videoList: [],
			statusBarHeight: 0,
			headerHeight: 0,
			isRefreshing: false,
			isSearching: false,
			searchKeyword: '',
			searchTextIndex: 0,
			searchText: searchTexts[0],
			userAvatar: 'https://picsum.photos/60/60?random=900',
			isDarkMode: false,
			banners: [
				{ image: 'https://picsum.photos/750/300?random=100', gradient: 'linear-gradient(135deg, #4A90D9 0%, #357ABD 100%)' }
			],
			// 视频状态管理
			videoStates: {},
			// 搜索发现标签（严格对照截图）
			discoverList: [
				{ text: '哔哩哔哩足球赛事', sub: '' },
				{ text: '足球赛直播', sub: '' },
				{ text: '2026美加墨', sub: '' },
				{ text: '凡人修仙传', sub: '' },
				{ text: '球赛直播', sub: '' },
				{ text: '小黄人电影', sub: '' },
				{ text: '每天一遍 防止早恋', sub: '' },
				{ text: '足球比赛全场回放', sub: '' },
				{ text: '那兔那年那些事第一季', sub: '' },
				{ text: '小学生室内操', sub: '' },
				{ text: '国足搞笑名场面', sub: '' },
				{ text: '人生一次', sub: '' },
			],
			searchResults: [],
			// bilibili热搜数据
			hotSearchLeft: [
				{ text: '盘点世界杯历史上最佳射手', emoji: '', badge: { text: '新', type: 'new' } },
				{ text: '马宁世界杯首场比赛确定', emoji: '', badge: { text: '热', type: 'hot' } },
				{ text: '复盘方博0-3不敌黄友政', emoji: '', badge: { text: '新', type: 'new' } },
				{ text: '人类灭蚊新手段', emoji: '', badge: null },
				{ text: '猛烈梅雨来了', emoji: '', badge: null },
			],
			hotSearchRight: [
				{ text: 'KSG战胜重庆狼队 KPL', emoji: '', badge: null },
				{ text: '绿龙第三阶段晋级Vlog', emoji: '', badge: null },
				{ text: '朱正廷哈妮克孜心间错开播', emoji: '', badge: null },
				{ text: '英格兰vs克罗地亚前瞻', emoji: '', badge: { text: '新', type: 'new' } },
				{ text: '葡萄牙对战刚果赛事前瞻', emoji: '', badge: null },
			],
			// 骨架屏 loading 状态
			isLoading: false,
			// 推荐大卡片数据
			recommendVideo: {
				id: 'rec-001',
				title: '【36集全】英语训练课程 | 出国旅游篇，每天坚持听30分钟，你的英文听力进步神速！旅游英文 机场英文...',
				cover: 'https://picsum.photos/750/420?random=rec',
				views: '3.7万',
				danmaku: '3',
				duration: '1:07:08',
				author: '海风英语',
				gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
			},
			// 会员购Banner数据
			wcBanner: {
				id: 'wc-001',
				badge: '会员购',
				title: '超值周边每日上新',
				subtitle: '手办雕像、盲盒、漫展演出一站逛齐',
				tags: ['独家特典', '人气手办', '热门票务'],
				actionText: '立即逛逛',
				gradient: 'linear-gradient(135deg, #FF7EA8 0%, #FF9E7A 48%, #8D84FF 100%)'
			},
			// 会员购功能入口 - 使用static/category SVG图标
			wcEntries: [
				{ name: '手办雕像', icon: '/static/category/figure.svg' },
				{ name: '盲盒', icon: '/static/category/box.svg' },
				{ name: '漫展演出', icon: '/static/category/event.svg' },
				{ name: '惊喜赏', icon: '/static/category/lottery.svg' },
				{ name: '全部分类', icon: '/static/category/more.svg' }
			],
			wcGoods: [
				{
					id: 'mall-001',
					title: 'GSAS 天官赐福 谢怜 太子悦神Ver. 手办 附特典',
					desc: '3.9万人想要',
					price: '1599',
					want: '3.9万人想要',
					cover: '/static/wangyeneirong/7.jpg',
					coverTag: '独家特典',
					coverGradient: 'linear-gradient(135deg, #F5E6FF 0%, #E8D5F5 100%)'
				},
				{
					id: 'mall-002',
					title: 'Myethos Fate/Grand Order Archer/吉尔伽美什 手办',
					desc: '3.1万人想要',
					price: '759',
					want: '3.1万人想要',
					cover: '/static/wangyeneirong/8.jpg',
					coverTag: '热卖爆品',
					coverGradient: 'linear-gradient(135deg, #FFE0EC 0%, #FFD5E5 100%)'
				},
				{
					id: 'mall-003',
					title: 'MOSHOWTOYS 先祖效应 卓越级 慕君·缒扞众筹',
					desc: '2764人想要',
					price: '398',
					want: '2764人想要',
					cover: '/static/wangyeneirong/9.jpg',
					coverTag: '独家首发',
					coverGradient: 'linear-gradient(135deg, #FFE8D5 0%, #FFDCC0 100%)'
				},
				{
					id: 'mall-004',
					title: '蔚蓝档案 Q版阿洛娜手办 老师入职纪念礼盒',
					desc: '4985人想要',
					price: '328',
					want: '4985人想要',
					cover: '/static/wangyeneirong/10.jpg',
					coverTag: '礼盒装',
					coverGradient: 'linear-gradient(135deg, #D5F5E8 0%, #C5EDDA 100%)'
				}
			],
			// 足球季数据
			featureList: [
				{ name: '全部赛程', icon: '/static/football/icon-schedule.png' },
				{ name: '征稿活动', icon: '/static/football/icon-activity.png' },
				{ name: '爆款速递', icon: '/static/football/icon-hot.png' },
				{ name: '球迷必看', icon: '/static/football/icon-fan.png' },
				{ name: '夺金盛宴', icon: '/static/football/icon-gold.png' }
			],
			// 热点直击 - 4个视频
			hotVideos: [
				{ title: '还有冷门！C罗两度失良机，葡萄牙1比1爆冷战平民主刚果，...', cover: '/static/football/hot1.jpg', videoUrl: '/static/football/video/hot-haiyoulengmen.mp4', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', views: '7.2万', danmaku: '93', duration: '0:20' },
				{ title: '梅西vs马拉多纳？现场阿根廷球迷说...', cover: '/static/football/hot2.jpg', videoUrl: '/static/football/video/hot-meixivsmaladuona.mp4', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', views: '6.3万', danmaku: '94', duration: '3:15' },
				{ title: 'C罗：撕掉那些没有CR7的剧本', cover: '/static/football/hot3.jpg', videoUrl: '/static/football/video/hot-Cluo.mp4', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', views: '9.4万', danmaku: '7', duration: '3:07' },
				{ title: '【B站独家】现场见证梅西帽子戏法！登顶世界杯历史射手榜！', cover: '/static/football/hot4.jpg', videoUrl: '/static/football/video/hot-Bzhandujia.mp4', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', views: '8.9万', danmaku: '858', duration: '6:02' }
			],
			// 前方观赛 - 4个视频
			liveVideos: [
				{ title: '葡萄牙第一粒进球也太快了！', cover: '/static/football/live1.jpg', videoUrl: '/static/football/video/live1-portugal-goal.mp4', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', views: '1797', danmaku: '7', duration: '0:22' },
				{ title: '现场见证梅西帽子戏法！这才是我第一次看梅西啊！', cover: '/static/football/live2.jpg', videoUrl: '/static/football/video/live2-messi-king.mp4', gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)', views: '14.2万', danmaku: '695', duration: '8:27' },
				{ title: '艺高人胆大！世界杯省钱大法，勇闯墨西哥长途汽车！', cover: '/static/football/live3.jpg', videoUrl: '/static/football/video/dingbudiyige.mp4', gradient: 'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)', views: '7万', danmaku: '14', duration: '2:27' },
				{ title: '美加墨现场 德国vs库拉索 Vlog', cover: '/static/football/live4.jpg', videoUrl: '/static/football/video/live4-germany-vlog.mp4', gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)', views: '2612', danmaku: '10', duration: '4:47' }
			],
			// 深度解读 - 4个视频
			deepVideos: [
				{ title: '参加美加墨世界杯，伊朗队却差点进不了美国。当世界杯遇上...', cover: '/static/football/deep1.jpg', videoUrl: '/static/football/video/deep1-iran-usa.mp4', gradient: 'linear-gradient(135deg, #f5576c 0%, #ff6b6b 100%)', views: '4.2万', danmaku: '50', duration: '7:28' },
				{ title: '拜仁双护法助姆总重拾自信，法国队找到赢球钥匙仍是超级热...', cover: '/static/football/deep2.jpg', videoUrl: '/static/football/video/deep2-france-trophy.mp4', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', views: '4.7万', danmaku: '428', duration: '7:49' },
				{ title: '罗之要疯！葡萄牙群星战术疯狂喂饼，C罗压力山大今晚必整...', cover: '/static/football/deep3.jpg', videoUrl: '/static/football/video/hot-Cluo.mp4', gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)', views: '31.4万', danmaku: '345', duration: '3:15' },
				{ title: '为什么亚洲球队总能爆冷，却无法稳定赢球？【从爆冷到常态...', cover: '/static/football/deep4.jpg', videoUrl: '/static/football/video/deep4-asia-upset.mp4', gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)', views: '7550', danmaku: '151', duration: '8:40' }
			],
			// UP评球室 - 4个视频
			upVideos: [
				{ title: '姆巴佩梅开二度！法国3比1战胜塞内加尔', cover: '/static/football/up1.jpg', videoUrl: '/static/football/video/up1-france-senegal.mp4', gradient: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)', views: '8.4万', danmaku: '8', duration: '0:59' },
				{ title: '赛后情书：梅西帽子戏法，足球之神统治世界。', cover: '/static/football/up2.jpg', videoUrl: '/static/football/video/up2-post-match.mp4', gradient: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)', views: '24.3万', danmaku: '968', duration: '5:40' },
				{ title: 'C罗：撕掉那些没有CR7的剧本', cover: '/static/football/up3.jpg', videoUrl: '/static/football/video/up3-cr7-rip-script.mp4', gradient: 'linear-gradient(135deg, #f5576c 0%, #ff6b6b 100%)', views: '9.4万', danmaku: '7', duration: '3:07' },
				{ title: '【B站独家】法国队也有软肋？英格兰要防冷！', cover: '/static/football/up4.jpg', videoUrl: '/static/football/video/up4-england-defense.mp4', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', views: '7.6万', danmaku: '198', duration: '5:04' }
			],
			// 热门话题
			hotTopics: [
				{ title: '上B站！与世界干杯' },
				{ title: '足球天才UP招募令' },
				{ title: '其实我也是球迷' }
			]
		}
	},
	onShow() {
		const isLogin = uni.getStorageSync('isLogin')
		// 读取夜间模式状态
		this.isDarkMode = uni.getStorageSync('isDarkMode') === 'true'
		if (!isLogin) {
			uni.reLaunch({ url: '/pages/login/login' })
			return
		}
	},
	onLoad() {
		const systemInfo = uni.getSystemInfoSync()
		this.statusBarHeight = systemInfo.statusBarHeight
		this.headerHeight = systemInfo.statusBarHeight + 96

		// 读取夜间模式偏好
		const savedDarkMode = uni.getStorageSync('isDarkMode')
		if (savedDarkMode !== '') {
			this.isDarkMode = savedDarkMode === 'true'
		}
		
		// 监听全局夜间模式变化
		uni.$on('darkModeChange', (isDarkMode) => {
			this.isDarkMode = isDarkMode
		})

		this.loadVideos()
		// 搜索文字轮播
		this.startSearchTextRotation()
	},
	onUnload() {
		clearInterval(this.searchTimer)
	},
	methods: {
		startSearchTextRotation() {
			this.searchTimer = setInterval(() => {
				this.searchTextIndex = (this.searchTextIndex + 1) % searchTexts.length
				this.searchText = searchTexts[this.searchTextIndex]
			}, 3000)
		},
		loadVideos() {
			this.isLoading = true
			this.videoList = []
			setTimeout(() => {
				if (this.currentTab === 1) {
					this.videoList = getRecommendedVideos(20)
				} else if (this.currentTab === 2) {
					this.videoList = []
				} else {
					const tag = tabs[this.currentTab]
					this.videoList = getVideos(tag, 10)
				}
				this.isLoading = false
			}, 300)
		},
		switchTab(index) {
			this.currentTab = index
			this.scrollIntoView = 'tab-' + index
			this.loadVideos()
		},
		showMoreTabs() {
			uni.showToast({ title: '更多频道', icon: 'none' })
		},
		onRefresh() {
			this.isRefreshing = true
			setTimeout(() => {
				this.loadVideos()
				this.isRefreshing = false
			}, 500)
		},
		toggleSearch() {
			this.isSearching = true
			this.searchKeyword = ''
			this.searchResults = []
		},
		cancelSearch() {
			this.isSearching = false
			this.searchKeyword = ''
			this.searchResults = []
		},
		exitSearch() {
			this.isSearching = false
			this.searchKeyword = ''
			this.searchResults = []
		},
		clearSearchKeyword() {
			this.searchKeyword = ''
			this.searchResults = []
		},
		onSearchInput() {
			if (!this.searchKeyword.trim()) {
				this.searchResults = []
				return
			}
			this.searchResults = searchVideos(this.searchKeyword)
		},
		doSearch() {
			if (!this.searchKeyword.trim()) {
				return
			}
			this.searchResults = searchVideos(this.searchKeyword)
		},
		selectHotSearch(keyword) {
			this.searchKeyword = keyword
			this.searchResults = searchVideos(keyword)
		},
		// 聚焦输入框
		focusInput() {
			// 点击输入框区域自动聚焦
		},
		// 显示搜索建议
		showSuggestions() {},
		hideSuggestions() {},
		// 刷新搜索发现
		refreshDiscover() {
			uni.showToast({ title: '已刷新', icon: 'none' })
		},
		// 打开发布页
		openPublish() {
			const isLogin = uni.getStorageSync('isLogin')
			if (isLogin) {
				uni.navigateTo({ url: '/pages/publish/publish' })
			} else {
				uni.navigateTo({ url: '/pages/login/login' })
			}
		},
		// 浏览历史
		viewHistory() {
			uni.showToast({ title: '搜索历史', icon: 'none' })
		},
		// 完整榜单
		handleHotMore() {
			uni.showToast({ title: '完整榜单', icon: 'none' })
		},
		goMy() {
			uni.switchTab({ url: '/pages/my/my' })
		},
		goVideoDetail(item) {
			uni.showToast({ title: `播放: ${item.title.slice(0, 10)}...`, icon: 'none' })
		},
		loadMore() {
			if (this.currentTab === 2) {
				return
			}
			const tag = this.currentTab === 1 ? '' : tabs[this.currentTab]
			if (!tag) {
				const more = getRecommendedVideos(10)
				this.videoList = [...this.videoList, ...more]
			} else {
				const more = getVideos(tag, 6)
				this.videoList = [...this.videoList, ...more]
			}
		},
		handleMenu(entry) {
			uni.showToast({ title: `进入${entry.name}`, icon: 'none' })
		},
		openMallBanner() {
			uni.showToast({ title: '进入会员购会场', icon: 'none' })
		},
		openMallMore() {
			uni.showToast({ title: '查看更多会员购商品', icon: 'none' })
		},
		openMallDetail(item) {
			uni.showToast({ title: `查看商品: ${item.title.slice(0, 8)}...`, icon: 'none' })
		},
		// 游戏中心
		handleGame() {
			uni.navigateTo({ url: '/pages/game/game' })
		},
		// 消息
		handleMail() {
			uni.navigateTo({ url: '/pages/message/message' })
		},
		// 足球季功能入口
		handleFeature(item) {
			uni.showToast({ title: item.name, icon: 'none' })
		},
		// 黄健翔入驻通知
		handleNotice() {
			uni.showToast({ title: '黄健翔入驻B站', icon: 'none' })
		},
		// 足球季查看更多
		loadMore(type) {
			uni.showToast({ title: '加载更多', icon: 'none' })
		},
		// 足球季话题
		handleTopic(item) {
			uni.showToast({ title: item.title, icon: 'none' })
		},
		handleTopicBtn(item) {
			uni.showToast({ title: '查看: ' + item.title, icon: 'none' })
		},
		// 视频控制：播放/暂停
		togglePlayPause(section, index) {
			const key = section + '-' + index
			const state = this.videoStates[key] || { playing: true, muted: true }
			const videoId = section + '-video-' + index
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
		toggleMute(section, index) {
			const key = section + '-' + index
			const state = this.videoStates[key] || { playing: true, muted: true }
			const newMuted = !state.muted
			this.$set(this.videoStates, key, { ...state, muted: newMuted })
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background-color: $bili-bg-color-page;
	min-height: 100vh;
}

/* 顶部导航 */
.header {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 100;
	background-color: #FFFFFF;
}

/* 顶部栏 */
.top-bar {
	display: flex;
	align-items: center;
	padding: $bili-spacing-sm $bili-spacing-base;
}

.top-avatar {
	width: 64rpx;
	height: 64rpx;
	border-radius: $bili-radius-circle;
}

.search-box {
	flex: 1;
	display: flex;
	align-items: center;
	background-color: #F5F5F5;
	border: 2rpx solid #E0E0E0;
	border-radius: $bili-radius-lg;
	padding: $bili-spacing-sm $bili-spacing-base;
	margin: 0 $bili-spacing-base;
}

.search-icon {
	width: 28rpx;
	height: 28rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23999"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>') no-repeat center;
	background-size: contain;
	margin-right: $bili-spacing-xs;
}

.search-text {
	font-size: $bili-font-size-sm;
	color: $bili-text-color-secondary;
}

.top-right {
	display: flex;
	align-items: center;
}

.top-icon-wrap {
	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 56rpx;
	height: 56rpx;
	margin-left: $bili-spacing-sm;
}

.top-icon {
	font-size: 48rpx;
	color: #666;
}

.top-icon-badge {
	position: absolute;
	top: 4rpx;
	right: 4rpx;
	width: 12rpx;
	height: 12rpx;
	background-color: #FB7299;
	border-radius: 50%;
}

/* 游戏手柄图标 */
.game-icon {
	width: 48rpx;
	height: 48rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h4M8 9v4"/><circle cx="15" cy="12" r="1"/><circle cx="18" cy="10" r="1"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.544-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>') no-repeat center;
	background-size: contain;
}

/* 邮件图标 */
.mail-icon {
	width: 48rpx;
	height: 48rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23666" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>') no-repeat center;
	background-size: contain;
}

/* 标签栏 */
.tab-scroll {
	white-space: nowrap;
}

.tab-list {
	display: inline-flex;
	align-items: center;
	padding: 0 $bili-spacing-base;
}

.tab-item {
	padding: $bili-spacing-sm $bili-spacing-base;
	position: relative;
	white-space: nowrap;
}

.tab-text {
	font-size: $bili-font-size-base;
	color: #666;
	white-space: nowrap;
}

.tab-text.active {
	color: #FB7299;
	font-weight: bold;
	font-size: $bili-font-size-lg;
}

.tab-item.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 48rpx;
	height: 6rpx;
	background-color: #FB7299;
	border-radius: 3rpx;
}

.tab-more {
	padding: $bili-spacing-sm;
}

.tab-more-icon {
	font-size: $bili-font-size-lg;
	color: rgba(255,255,255,0.7);
}

/* ===== 搜索页面样式 ===== */
.search-page-overlay {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	height: 100vh;
	z-index: 200;
	background-color: #FFFFFF;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

/* 状态栏占位 */
.search-status-bar {
	flex-shrink: 0;
	background-color: #FFFFFF;
}

/* bilibili热搜标题行 */
.hot-search-header-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 24rpx 0 16rpx;
}

.hot-search-title {
	font-size: 32rpx;
	color: #222;
	font-weight: bold;
}

.hot-search-more {
	display: flex;
	align-items: center;
}

.hot-search-more-text {
	font-size: 24rpx;
	color: #999;
}

/* 搜索顶部栏 */
.search-top-bar {
	display: flex;
	align-items: center;
	padding: 0 24rpx;
	height: 88rpx;
	box-sizing: border-box;
	background-color: #FFFFFF;
	flex-shrink: 0;
	margin-top: 30px;
}

/* 搜索内容区 */
.search-content {
	flex: 1;
	overflow-y: auto;
	-webkit-overflow-scrolling: touch;
	padding: 0 32rpx 40rpx;
	box-sizing: border-box;
}

.hot-search-title,
.section-title {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.search-back-arrow {
	font-size: 48rpx;
	color: #333;
	padding-right: 24rpx;
	line-height: 1;
	font-weight: 300;
	flex-shrink: 0;
}

.search-bar-input {
	flex: 1;
	display: flex;
	align-items: center;
	background-color: #F5F5F5;
	border-radius: 36rpx;
	padding: 14rpx 28rpx;
	height: 68rpx;
}

.search-bar-icon {
	width: 32rpx;
	height: 32rpx;
	background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23999"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>') no-repeat center;
	background-size: contain;
	margin-right: 12rpx;
	flex-shrink: 0;
}

.search-bar-field {
	flex: 1;
	font-size: 30rpx;
	height: 44rpx;
	color: #222;
}

.search-bar-field::placeholder {
	color: #B0B0B0;
}

.search-bar-btn {
	font-size: 32rpx;
	color: #FB7299;
	font-weight: bold;
	padding-left: 28rpx;
	flex-shrink: 0;
}

/* 搜索内容区 */
.search-content {
	padding: 0 32rpx 40rpx;
}

/* bilibili热搜区域 */
.hot-search-section {
	margin-bottom: 44rpx;
}

.hot-search-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 28rpx;
}

.hot-search-title {
	font-size: 32rpx;
	color: #222;
	font-weight: bold;
}

.hot-search-more {
	display: flex;
	align-items: center;
}

.hot-search-more-text {
	font-size: 24rpx;
	color: #999;
}

/* 热搜双列布局 */
.hot-search-list {
	display: flex;
	gap: 32rpx;
}

.hot-search-col {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.hot-search-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 14rpx 0;
	min-height: 48rpx;
}

.hot-search-text {
	font-size: 28rpx;
	color: #222;
	flex: 1;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.hot-search-emoji {
	font-size: 30rpx;
	margin-left: 8rpx;
	flex-shrink: 0;
}

.hot-search-badge {
	margin-left: 10rpx;
	flex-shrink: 0;
	display: inline-block;
}

.badge-text {
	font-size: 20rpx;
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
	font-weight: bold;
	line-height: 1.3;
	white-space: nowrap;
}

/* 黄色新标 - 浅黄底黑字 */
.badge-new {
	background-color: #FFD54F;
	color: #333;
}

/* 红色热标 - 浅红底白字 */
.badge-hot {
	background-color: #FF8A80;
	color: #fff;
}

/* 粉色独家标 - 粉底白字 */
.badge-exclusive {
	background-color: #FB7299;
	color: #fff;
}

/* 搜索发现区域 */
.search-discover-section {
	margin-bottom: 48rpx;
}

.section-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 28rpx;
}

.section-title {
	font-size: 32rpx;
	color: #222;
	font-weight: bold;
}

.section-icons {
	display: flex;
	align-items: center;
	gap: 24rpx;
}

.section-icon {
	font-size: 32rpx;
	color: #999;
}

/* 搜索发现标签 */
.discover-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 20rpx 0;
}

.discover-tag {
	width: calc(50% - 10rpx);
	padding: 20rpx 24rpx;
	background-color: #F6F6F6;
	border-radius: 10rpx;
	display: flex;
	flex-direction: column;
	justify-content: center;
	box-sizing: border-box;
}

.discover-tag-text {
	font-size: 28rpx;
	color: #222;
	line-height: 1.4;
}

.discover-tag-sub {
	font-size: 22rpx;
	color: #999;
	margin-top: 6rpx;
}

/* 搜索反馈 */
.search-feedback {
	display: flex;
	justify-content: center;
	padding: 20rpx 0 100rpx;
}

.feedback-btn {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 14rpx 40rpx;
	background-color: #FFFFFF;
	border: 1rpx solid #E8E8E8;
	border-radius: 30rpx;
	gap: 8rpx;
}

.feedback-text {
	font-size: 26rpx;
	color: #999;
}

.feedback-icon {
	font-size: 26rpx;
	color: #999;
}

/* 搜索结果 */
.search-result-content {
	padding: 24rpx 32rpx;
}

.result-list {
	display: flex;
	flex-direction: column;
	gap: 32rpx;
}

.result-item {
	display: flex;
	gap: 20rpx;
}

.result-cover-wrap {
	position: relative;
	width: 240rpx;
	height: 136rpx;
	border-radius: 8rpx;
	overflow: hidden;
	flex-shrink: 0;
}

.result-cover {
	width: 100%;
	height: 100%;
}

.result-duration {
	position: absolute;
	bottom: 4rpx;
	right: 8rpx;
	background-color: rgba(0, 0, 0, 0.7);
	color: #fff;
	font-size: 20rpx;
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
}

.result-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	padding: 4rpx 0;
}

.result-title {
	font-size: 28rpx;
	color: #222;
	line-height: 1.4;
}

.result-meta {
	display: flex;
	align-items: center;
	gap: 16rpx;
}

.result-stat,
.result-author {
	font-size: 22rpx;
	color: #999;
}

/* 内容区域 */
.video-scroll {
	position: fixed;
	bottom: 50px;
	left: 0;
	right: 0;
	overflow-y: auto;
}

/* Banner */
.banner-wrapper {
	padding: $bili-spacing-base;
}

.banner-image-wrap {
	width: 100%;
	height: 300rpx;
	border-radius: $bili-radius-lg;
	overflow: hidden;
}

.banner-image {
	width: 100%;
	height: 100%;
}

/* 视频列表 */
.video-list {
	display: flex;
	flex-wrap: wrap;
	padding: 0 $bili-spacing-base;
}

.video-item {
	width: 50%;
	padding: 0 $bili-spacing-xs $bili-spacing-base;
	box-sizing: border-box;
}

.video-cover-wrap {
	position: relative;
	width: 100%;
	padding-top: 50%;
	overflow: hidden;
	border-radius: $bili-radius-sm;
}

.video-cover {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
}

.video-stats {
	position: absolute;
	bottom: 4rpx;
	left: 8rpx;
	display: flex;
	align-items: center;
}

.video-stat {
	font-size: 20rpx;
	color: #fff;
	margin-right: $bili-spacing-sm;
	text-shadow: 0 1rpx 2rpx rgba(0,0,0,0.5);
}

.video-duration {
	position: absolute;
	bottom: 4rpx;
	right: 8rpx;
	background-color: rgba(0, 0, 0, 0.6);
	color: #fff;
	font-size: 20rpx;
	padding: 2rpx 8rpx;
	border-radius: $bili-radius-sm;
}

.video-info {
	padding: 8rpx 0 0;
}

.video-title {
	font-size: $bili-font-size-sm;
	color: $bili-text-color;
	line-height: 1.4;
	height: 64rpx;
	overflow: hidden;
}

.video-author-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-top: 4rpx;
}

.video-author-left {
	display: flex;
	align-items: center;
	flex: 1;
	overflow: hidden;
}

.author-tag {
	font-size: 20rpx;
	color: $bili-text-color-secondary;
	background-color: $bili-bg-color-tag;
	padding: 2rpx 8rpx;
	border-radius: $bili-radius-sm;
	margin-right: $bili-spacing-xs;
	flex-shrink: 0;
}

.author-tag.followed {
	color: $bili-color-primary;
	background-color: rgba(251, 114, 153, 0.1);
}

.author-name {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
}

.video-more {
	font-size: $bili-font-size-lg;
	color: $bili-text-color-secondary;
	padding: $bili-spacing-xs;
}

.load-more {
	text-align: center;
	padding: $bili-spacing-lg;
}

.load-more-text {
	font-size: $bili-font-size-sm;
	color: $bili-text-color-secondary;
}

/* ===== 推荐Tab样式 ===== */
.recommend-section {
	padding-bottom: $bili-spacing-base;
}

/* 推荐大卡片 */
.rec-card {
	margin: $bili-spacing-base;
	border-radius: $bili-radius-md;
	overflow: hidden;
	background-color: $bili-bg-color;
}

.rec-card-cover {
	position: relative;
	width: 100%;
	height: 420rpx;
	overflow: hidden;
}

.rec-card-image {
	width: 100%;
	height: 100%;
}

.rec-card-stats {
	position: absolute;
	bottom: 12rpx;
	left: 16rpx;
	display: flex;
	align-items: center;
}

.rec-stat {
	font-size: $bili-font-size-xs;
	color: #fff;
	margin-right: $bili-spacing-base;
	text-shadow: 0 1rpx 2rpx rgba(0,0,0,0.5);
}

.rec-card-duration {
	position: absolute;
	bottom: 12rpx;
	right: 16rpx;
	background-color: rgba(0, 0, 0, 0.6);
	color: #fff;
	font-size: $bili-font-size-xs;
	padding: 4rpx 12rpx;
	border-radius: $bili-radius-sm;
}

.rec-card-info {
	padding: $bili-spacing-base;
}

.rec-card-title {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	line-height: 1.5;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
}

.rec-card-meta {
	margin-top: $bili-spacing-xs;
}

.rec-card-author {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
}

/* ===== 会员购专题样式 ===== */
.member-mall-section {
	padding-bottom: $bili-spacing-base;
}

.wc-banner {
	display: flex;
	align-items: stretch;
	justify-content: space-between;
	margin: $bili-spacing-sm $bili-spacing-base 0;
	padding: 34rpx 30rpx;
	min-height: 316rpx;
	border-radius: 32rpx;
	overflow: hidden;
	box-shadow: 0 20rpx 48rpx rgba(255, 123, 164, 0.18);
}

.wc-banner-content {
	position: relative;
	z-index: 2;
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	width: 58%;
}

.wc-banner-badge {
	height: 40rpx;
	line-height: 40rpx;
	padding: 0 18rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.22);
	color: #FFFFFF;
	font-size: 22rpx;
	font-weight: bold;
}

.wc-banner-title {
	margin-top: 20rpx;
	font-size: 40rpx;
	color: #FFFFFF;
	font-weight: bold;
	line-height: 1.3;
}

.wc-banner-subtitle {
	margin-top: 12rpx;
	font-size: 24rpx;
	line-height: 1.5;
	color: rgba(255, 255, 255, 0.9);
}

.wc-banner-tags {
	display: flex;
	flex-wrap: wrap;
	margin-top: 18rpx;
	gap: 12rpx;
}

.wc-banner-tag {
	padding: 8rpx 18rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.16);
	color: #FFFFFF;
	font-size: 20rpx;
}

.wc-banner-action {
	margin-top: 24rpx;
	padding: 0 26rpx;
	height: 56rpx;
	border-radius: 999rpx;
	background: #FFFFFF;
	display: flex;
	align-items: center;
	justify-content: center;
}

.wc-banner-action-text {
	font-size: 24rpx;
	color: #FF6F9B;
	font-weight: bold;
}

.wc-banner-visual {
	position: relative;
	width: 220rpx;
	min-height: 240rpx;
	flex-shrink: 0;
}

.wc-banner-visual-card {
	position: absolute;
	border-radius: 28rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	background: rgba(255, 255, 255, 0.2);
	box-shadow: 0 16rpx 32rpx rgba(110, 74, 203, 0.16);
	backdrop-filter: blur(8rpx);
}

.wc-banner-visual-main {
	right: 8rpx;
	bottom: 0;
	width: 172rpx;
	height: 196rpx;
	flex-direction: column;
}

.wc-banner-visual-side {
	width: 92rpx;
	height: 92rpx;
}

.wc-banner-visual-top {
	right: 128rpx;
	top: 12rpx;
}

.wc-banner-visual-bottom {
	right: 120rpx;
	bottom: 30rpx;
}

.wc-banner-visual-icon {
	font-size: 56rpx;
}

.wc-banner-visual-label {
	margin-top: 10rpx;
	font-size: 22rpx;
	color: #FFFFFF;
	font-weight: bold;
}

.wc-entries {
	display: flex;
	justify-content: space-between;
	margin: 20rpx $bili-spacing-base 0;
	padding: 26rpx 24rpx;
	background-color: #FFFFFF;
	border-radius: 28rpx;
	box-shadow: 0 12rpx 30rpx rgba(17, 24, 39, 0.04);
}

.wc-entry {
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 20%;
}

.wc-entry-icon {
	width: 80rpx;
	height: 80rpx;
	border-radius: 28rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: $bili-spacing-xs;
	background: #fff;
	box-shadow: 0 10rpx 20rpx rgba(255, 125, 160, 0.14);
	overflow: hidden;
}

.wc-entry-icon-img {
	width: 56rpx;
	height: 56rpx;
}

.wc-entry-name {
	font-size: $bili-font-size-xs;
	color: $bili-text-color;
	white-space: nowrap;
	line-height: 1.4;
}

.wc-hot-section {
	padding: $bili-spacing-lg $bili-spacing-base 0;
}

.wc-hot-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: $bili-spacing-base;
}

.wc-hot-logo {
	display: flex;
	align-items: center;
}

.wc-hot-logo-icon {
	width: 36rpx;
	height: 36rpx;
	border-radius: 50%;
	background: linear-gradient(135deg, #FF7DAA 0%, #8C88FF 100%);
	color: #FFFFFF;
	font-size: 22rpx;
	font-weight: bold;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-right: $bili-spacing-xs;
}

.wc-hot-logo-text {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	font-weight: bold;
}

.wc-hot-more {
	font-size: 24rpx;
	color: #999999;
}

.wc-goods-grid {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.wc-good-card {
	width: calc(50% - 10rpx);
	margin-bottom: 20rpx;
	background: #FFFFFF;
	border-radius: 24rpx;
	overflow: hidden;
	box-shadow: 0 12rpx 30rpx rgba(17, 24, 39, 0.04);
}

.wc-good-cover {
	position: relative;
	height: 220rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
}

.wc-good-cover-img {
	width: 100%;
	height: 100%;
	object-fit: cover;
}

.wc-good-cover-tag {
	position: absolute;
	top: 16rpx;
	left: 16rpx;
	padding: 6rpx 14rpx;
	border-radius: 999rpx;
	background: rgba(255, 255, 255, 0.92);
	color: #FF6F99;
	font-size: 20rpx;
	font-weight: bold;
	z-index: 1;
}

.wc-good-cover-emoji {
	font-size: 78rpx;
}

.wc-good-info {
	padding: 18rpx 18rpx 20rpx;
}

.wc-good-title {
	display: block;
	font-size: 26rpx;
	line-height: 1.45;
	color: #222222;
	min-height: 74rpx;
}

.wc-good-desc {
	display: block;
	margin-top: 8rpx;
	font-size: 22rpx;
	color: #999999;
}

.wc-good-meta {
	display: flex;
	align-items: flex-end;
	justify-content: space-between;
	margin-top: 18rpx;
}

.wc-good-price {
	font-size: 32rpx;
	line-height: 1;
	color: #FB7299;
	font-weight: bold;
}

.wc-good-want {
	font-size: 20rpx;
	color: #A0A0A0;
}

/* ===== 骨架屏样式 ===== */
.skeleton-container {
	padding: $bili-spacing-base;
}

.skeleton-card {
	margin-bottom: $bili-spacing-base;
}

.skeleton-card-cover {
	width: 100%;
	height: 420rpx;
	border-radius: $bili-radius-md;
}

.skeleton-card-info {
	padding: $bili-spacing-base 0;
}

.skeleton-grid {
	display: flex;
	flex-wrap: wrap;
	padding: 0 $bili-spacing-xs;
}

.skeleton-item {
	width: 50%;
	padding: 0 $bili-spacing-xs $bili-spacing-base;
	box-sizing: border-box;
}

.skeleton-cover {
	width: 100%;
	height: 200rpx;
	border-radius: $bili-radius-sm;
}

.skeleton-info {
	padding: $bili-spacing-xs 0;
}

.skeleton-line {
	height: 20rpx;
	border-radius: $bili-radius-sm;
	margin-bottom: $bili-spacing-xs;
}

.skeleton-animate {
	background: linear-gradient(90deg, #F0F0F0 25%, #E0E0E0 37%, #F0F0F0 63%);
	background-size: 400% 100%;
	animation: skeleton-loading 1.5s ease-in-out infinite;
}

@keyframes skeleton-loading {
	0% { background-position: 100% 50%; }
	100% { background-position: 0 50%; }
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

/* ===== 足球季样式 ===== */
.football-section {
	padding-bottom: 40rpx;
}

/* Header标签 */
.football-header-banner {
	display: flex;
	align-items: center;
	justify-content: center;
	background: linear-gradient(135deg, #D42D63 0%, #6B3FA0 30%, #3A5BBD 60%, #1E3A8A 100%);
	padding: 24rpx 0 16rpx;
}

.header-text {
	font-size: 36rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.header-mascot {
	width: 60rpx;
	height: 60rpx;
	margin: 0 4rpx;
}

.header-text-right {
	font-size: 36rpx;
	font-weight: bold;
	color: #FFFFFF;
}

/* 顶部视频 */
.football-top-video-wrap {
	margin: 0 16rpx;
	border-radius: 16rpx;
	overflow: hidden;
	height: 400rpx;
}

.football-top-video {
	width: 100%;
	height: 100%;
}

.football-top-video-caption {
	display: block;
	padding: 16rpx 20rpx;
	font-size: 28rpx;
	font-weight: bold;
	color: #212121;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

/* 轮播横幅 */
.football-swiper-wrap {
	margin: 0 16rpx;
	border-radius: 16rpx;
	overflow: hidden;
}

.football-swiper {
	width: 100%;
	height: 320rpx;
}

.swiper-slide {
	position: relative;
	width: 100%;
	height: 100%;
}

.swiper-image {
	width: 100%;
	height: 100%;
}

.swiper-overlay {
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	padding: 24rpx;
	background: linear-gradient(transparent, rgba(0,0,0,0.6));
}

.swiper-subtitle {
	font-size: 32rpx;
	color: #FB7299;
	font-weight: bold;
}

.swiper-desc {
	font-size: 24rpx;
	color: #FFFFFF;
	margin-top: 4rpx;
}

/* 5个功能入口 */
.football-feature-row {
	display: flex;
	justify-content: space-around;
	padding: 24rpx 16rpx;
}

.feature-box {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.feature-icon-wrap {
	width: 96rpx;
	height: 96rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 12rpx;
}

.feature-color-1 {
	background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
}

.feature-color-2 {
	background: linear-gradient(135deg, #7CFC00 0%, #32CD32 100%);
}

.feature-color-3 {
	background: linear-gradient(135deg, #FF69B4 0%, #FF1493 100%);
}

.feature-color-4 {
	background: linear-gradient(135deg, #4169E1 0%, #1E90FF 100%);
}

.feature-color-5 {
	background: linear-gradient(135deg, #FF4500 0%, #FF8C00 100%);
}

.feature-emoji {
	font-size: 48rpx;
}

.feature-label {
	font-size: 24rpx;
	color: #333;
}

/* 通知栏 */
.notice-bar {
	display: flex;
	align-items: center;
	padding: 20rpx 24rpx;
	background-color: #FFFFFF;
	margin: 0 16rpx 16rpx;
	border-radius: 12rpx;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.06);
}

.notice-avatar {
	width: 56rpx;
	height: 56rpx;
	border-radius: 50%;
	margin-right: 16rpx;
}

.notice-text {
	flex: 1;
	font-size: 26rpx;
	color: #333;
}

.notice-arrow {
	font-size: 32rpx;
	color: #999;
}

/* ===== 区块容器 ===== */
/* 蓝色顶部圆角区块 */
.section-blue-top {
	background: linear-gradient(180deg, #1E50FF 0%, #1E50FF 80rpx, transparent 80rpx);
	margin: 0 0 16rpx;
	padding: 0 16rpx 16rpx;
}

/* 绿色顶部圆角区块 */
.section-green-top {
	background: linear-gradient(180deg, #7ED321 0%, #7ED321 80rpx, transparent 80rpx);
	margin: 0 0 16rpx;
	padding: 0 16rpx 16rpx;
}

/* 白色顶部圆角区块 */
.section-white-top {
	background: linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 80rpx, transparent 80rpx);
	margin: 0 0 16rpx;
	padding: 0 16rpx 16rpx;
}

/* ===== 区块标题 ===== */
.section-header-blue {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24rpx 0 20rpx;
}

.section-header-green {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24rpx 0 20rpx;
}

.section-header-white {
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 24rpx 0 20rpx;
}

.section-logo {
	width: 40rpx;
	height: 40rpx;
	margin-right: 8rpx;
}

.section-title-blue {
	font-size: 38rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.section-title-green {
	font-size: 38rpx;
	font-weight: bold;
	color: #FFFFFF;
}

.section-title-deep {
	font-size: 38rpx;
	font-weight: bold;
	color: #333;
}

/* ===== 视频网格 ===== */
.football-video-grid {
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 16rpx;
}

.football-video-card {
	background-color: #FFFFFF;
	border-radius: 12rpx;
	overflow: hidden;
}

.football-video-cover-wrap {
	position: relative;
	width: 100%;
	height: 200rpx;
}

.football-video-player {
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

.football-video-cover {
	width: 100%;
	height: 200rpx;
	display: block;
}

.football-video-bottom {
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 8rpx 12rpx;
	background: linear-gradient(transparent, rgba(0,0,0,0.6));
}

.football-video-stats {
	display: flex;
	align-items: center;
}

.football-video-views {
	font-size: 20rpx;
	color: #FFFFFF;
	margin-right: 12rpx;
}

.football-video-danmaku {
	font-size: 20rpx;
	color: #FFFFFF;
}

.football-video-duration {
	font-size: 20rpx;
	color: #FFFFFF;
	background-color: rgba(0,0,0,0.5);
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
}

.football-video-title {
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
	overflow: hidden;
	font-size: 24rpx;
	color: #333;
	padding: 12rpx;
	line-height: 1.4;
}

/* ===== 查看更多按钮 ===== */
.section-more-btn {
	display: flex;
	justify-content: center;
	padding: 20rpx 0 8rpx;
}

.more-text-blue {
	font-size: 26rpx;
	color: #FFFFFF;
}

.more-text-green {
	font-size: 26rpx;
	color: #FFFFFF;
}

.more-text-gray {
	font-size: 26rpx;
	color: #999;
}

/* ===== 热门话题 ===== */
.topics-card {
	background-color: #FFFFFF;
	border-radius: 24rpx;
	padding: 24rpx;
	margin: 0 16rpx;
}

.topic-item {
	display: flex;
	align-items: center;
	padding: 20rpx 0;
	border-bottom: 1rpx solid #F0F0F0;
}

.topic-item:last-child {
	border-bottom: none;
}

.topic-hash {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
	margin-right: 12rpx;
}

.topic-title {
	flex: 1;
	font-size: 28rpx;
	color: #333;
}

.topic-btn {
	background-color: #FB7299;
	border-radius: 24rpx;
	padding: 10rpx 24rpx;
}

.topic-btn-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

/* ===== 保留旧样式兼容 ===== */

.video-stats {
	position: absolute;
	bottom: 8rpx;
	left: 8rpx;
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.video-stat {
	font-size: 20rpx;
	color: #FFFFFF;
	background-color: rgba(0,0,0,0.6);
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
}

.video-duration {
	position: absolute;
	bottom: 8rpx;
	right: 8rpx;
	font-size: 20rpx;
	color: #FFFFFF;
	background-color: rgba(0,0,0,0.6);
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
}

.video-info {
	padding: 12rpx;
}

.video-title {
	font-size: 24rpx;
	color: #333;
	line-height: 1.4;
}

/* 查看更多 */
.section-more {
	text-align: center;
	padding: 20rpx 0;
}

.more-text {
	font-size: 28rpx;
	color: #FFFFFF;
}

.section-deep .more-text {
	color: #666;
}

/* 热门话题 */
.topic-list {
	background-color: #FFFFFF;
	border-radius: 16rpx;
	padding: 20rpx;
}

.topic-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 20rpx 0;
	border-bottom: 1rpx solid #F0F0F0;
}

.topic-item:last-child {
	border-bottom: none;
}

.topic-left {
	display: flex;
	align-items: center;
}

.topic-hash {
	font-size: 32rpx;
	color: #FB7299;
	margin-right: 10rpx;
}

.topic-name {
	font-size: 28rpx;
	color: #333;
}

.topic-btn {
	background-color: #FB7299;
	padding: 10rpx 30rpx;
	border-radius: 30rpx;
}

.topic-btn-text {
	font-size: 24rpx;
	color: #FFFFFF;
}

/* ===== 夜间模式样式 ===== */

/* 月亮图标样式 */
.dark-mode-icon {
	font-size: 40rpx;
	transition: all 0.3s ease;
	opacity: 0.6;
}

.dark-mode-icon.dark-mode-active {
	opacity: 1;
	transform: scale(1.1);
}

/* 夜间模式 - 页面背景 */
.page.dark-mode {
	background-color: #1a1a1a;
	transition: background-color 0.3s ease;
}

/* 夜间模式 - 顶部导航 */
.page.dark-mode .header {
	background-color: #2a2a2a;
	transition: background-color 0.3s ease;
}

/* 夜间模式 - 搜索框 */
.page.dark-mode .search-box {
	background-color: #3a3a3a;
	border-color: #4a4a4a;
	transition: all 0.3s ease;
}

.page.dark-mode .search-text {
	color: #b0b0b0;
}

/* 夜间模式 - 图标 */
.page.dark-mode .top-icon {
	color: #e0e0e0;
}

.page.dark-mode .search-icon {
	filter: brightness(1.5);
}

/* 夜间模式 - 标签栏 */
.page.dark-mode .tab-text {
	color: #b0b0b0;
}

.page.dark-mode .tab-text.active {
	color: #FB7299;
}

/* 夜间模式 - 搜索页面 */
.page.dark-mode .search-page-overlay {
	background-color: #1a1a1a;
}

.page.dark-mode .search-status-bar {
	background-color: #2a2a2a;
}

.page.dark-mode .search-top-bar {
	background-color: #2a2a2a;
}

.page.dark-mode .search-bar-input {
	background-color: #3a3a3a;
	border-color: #4a4a4a;
}

.page.dark-mode .search-bar-field {
	color: #f5f5f5;
}

.page.dark-mode .search-bar-field::placeholder {
	color: #888;
}

.page.dark-mode .search-bar-btn {
	color: #FB7299;
}

.page.dark-mode .search-back-arrow {
	color: #e0e0e0;
}

.page.dark-mode .hot-search-title {
	color: #f5f5f5;
}

.page.dark-mode .hot-search-more-text {
	color: #888;
}

.page.dark-mode .hot-search-text {
	color: #e0e0e0;
}

.page.dark-mode .section-title {
	color: #f5f5f5;
}

.page.dark-mode .section-icon {
	color: #e0e0e0;
}

.page.dark-mode .discover-tag {
	background-color: #2a2a2a;
	border-color: #3a3a3a;
}

.page.dark-mode .discover-tag-text {
	color: #e0e0e0;
}

.page.dark-mode .discover-tag-sub {
	color: #888;
}

.page.dark-mode .feedback-text {
	color: #888;
}

.page.dark-mode .feedback-icon {
	color: #888;
}

.page.dark-mode .result-title {
	color: #f5f5f5;
}

.page.dark-mode .result-stat {
	color: #888;
}

.page.dark-mode .result-author {
	color: #888;
}

/* 夜间模式 - 视频卡片 */
.page.dark-mode .video-title {
	color: #e0e0e0;
}

.page.dark-mode .video-author {
	color: #888;
}

.page.dark-mode .video-stats-text {
	color: #888;
}

/* 夜间模式 - 足球季 */
.page.dark-mode .football-header-banner {
	background-color: #2a2a2a;
}

.page.dark-mode .header-text {
	color: #f5f5f5;
}

.page.dark-mode .section-header-title {
	color: #f5f5f5;
}

.page.dark-mode .section-more-text {
	color: #888;
}

.page.dark-mode .video-card {
	background-color: #2a2a2a;
}

.page.dark-mode .notice-bar {
	background-color: #2a2a2a;
	border-color: #3a3a3a;
}

.page.dark-mode .notice-text {
	color: #e0e0e0;
}

.page.dark-mode .topic-item {
	border-color: #3a3a3a;
}

.page.dark-mode .topic-hash {
	color: #FB7299;
}

.page.dark-mode .topic-name {
	color: #e0e0e0;
}

/* 夜间模式 - 骨架屏 */
.page.dark-mode .skeleton-animate {
	background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
}

/* 夜间模式 - 会员购 */
.page.dark-mode .mall-banner {
	background-color: #2a2a2a;
}

.page.dark-mode .mall-entry-name {
	color: #e0e0e0;
}

.page.dark-mode .mall-product-title {
	color: #e0e0e0;
}

.page.dark-mode .mall-product-desc {
	color: #888;
}

.page.dark-mode .load-more-text {
	color: #888;
}
</style>