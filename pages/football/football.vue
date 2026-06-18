<template>
	<view class="football-page">
		<!-- 顶部Banner -->
		<view class="football-banner">
			<view class="banner-bg"></view>
			<view class="banner-content">
				<text class="banner-title">上B站 与世界干杯</text>
				<view class="countdown-wrap">
					<text class="countdown-label">距离2026世界杯还有</text>
					<text class="countdown-num">181</text>
					<text class="countdown-unit">天</text>
				</view>
			</view>
			<image class="banner-mascot" src="/static/football/mascot.png" mode="aspectFit" />
		</view>

		<!-- 功能入口 -->
		<view class="feature-bar">
			<view class="feature-item" v-for="(item, index) in featureList" :key="index" @click="handleFeature(item)">
				<view class="feature-icon-wrap" :style="{ background: item.bgColor }">
					<image class="feature-icon-img" :src="item.icon" mode="aspectFit" />
				</view>
				<text class="feature-name">{{ item.name }}</text>
			</view>
		</view>

		<!-- 热点直击 -->
		<view class="section section-blue">
			<view class="section-header">
				<text class="section-icon"></text>
				<text class="section-title">热点直击</text>
				<view class="section-more-btn" @click="loadMore('hot')">
					<text class="more-btn-text">查看更多</text>
				</view>
			</view>
			<!-- 大视频卡片 -->
			<view class="big-video-card" @click="playVideo(hotVideos[0])">
				<view class="big-video-cover">
					<view class="cover-gradient" :style="{ background: coverColors[0] }"></view>
					<view class="play-btn-big">
						<text class="play-icon">▶</text>
					</view>
					<view class="big-video-duration">{{ hotVideos[0].duration }}</view>
				</view>
				<text class="big-video-title">{{ hotVideos[0].title }}</text>
				<view class="big-video-meta">
					<text class="meta-item">{{ hotVideos[0].views }}播放</text>
					<text class="meta-item">{{ hotVideos[0].danmaku }}弹幕</text>
				</view>
			</view>
			<!-- 小视频列表 -->
			<view class="small-video-list">
				<view class="small-video-card" v-for="(item, index) in hotVideos.slice(1)" :key="index" @click="playVideo(item)">
					<view class="small-video-cover">
						<view class="cover-gradient" :style="{ background: coverColors[(index + 1) % coverColors.length] }"></view>
						<view class="play-btn-small">
							<text class="play-icon-sm">▶</text>
						</view>
						<view class="small-duration">{{ item.duration }}</view>
					</view>
					<view class="small-video-info">
						<text class="small-title">{{ item.title }}</text>
						<view class="small-meta">
							<text class="small-meta-text">{{ item.views }}播放</text>
							<text class="small-meta-text">{{ item.danmaku }}弹幕</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 前方观赛 -->
		<view class="section section-green">
			<view class="section-header">
				<text class="section-icon">📡</text>
				<text class="section-title">前方观赛</text>
				<view class="section-more-btn" @click="loadMore('live')">
					<text class="more-btn-text">查看更多</text>
				</view>
			</view>
			<view class="video-row">
				<view class="video-row-card" v-for="(item, index) in liveVideos" :key="index" @click="playVideo(item)">
					<view class="row-video-cover">
						<view class="cover-gradient" :style="{ background: coverColors[(index + 4) % coverColors.length] }"></view>
						<view class="play-btn-small">
							<text class="play-icon-sm">▶</text>
						</view>
						<view class="small-duration">{{ item.duration }}</view>
					</view>
					<view class="row-video-info">
						<text class="row-title">{{ item.title }}</text>
						<view class="row-meta">
							<text class="small-meta-text">{{ item.views }}播放</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 深度解读 -->
		<view class="section section-blue2">
			<view class="section-header">
				<text class="section-icon">📖</text>
				<text class="section-title">深度解读</text>
				<view class="section-more-btn" @click="loadMore('deep')">
					<text class="more-btn-text">查看更多</text>
				</view>
			</view>
			<view class="video-row">
				<view class="video-row-card" v-for="(item, index) in deepVideos" :key="index" @click="playVideo(item)">
					<view class="row-video-cover">
						<view class="cover-gradient" :style="{ background: coverColors[(index + 7) % coverColors.length] }"></view>
						<view class="play-btn-small">
							<text class="play-icon-sm">▶</text>
						</view>
						<view class="small-duration">{{ item.duration }}</view>
					</view>
					<view class="row-video-info">
						<text class="row-title">{{ item.title }}</text>
						<view class="row-meta">
							<text class="small-meta-text">{{ item.views }}播放</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- UP评球室 -->
		<view class="section section-green2">
			<view class="section-header">
				<text class="section-icon"></text>
				<text class="section-title">UP评球室</text>
				<view class="section-more-btn" @click="loadMore('up')">
					<text class="more-btn-text">查看更多</text>
				</view>
			</view>
			<view class="video-row">
				<view class="video-row-card" v-for="(item, index) in upVideos" :key="index" @click="playVideo(item)">
					<view class="row-video-cover">
						<view class="cover-gradient" :style="{ background: coverColors[(index + 10) % coverColors.length] }"></view>
						<view class="play-btn-small">
							<text class="play-icon-sm">▶</text>
						</view>
						<view class="small-duration">{{ item.duration }}</view>
					</view>
					<view class="row-video-info">
						<text class="row-title">{{ item.title }}</text>
						<view class="row-meta">
							<text class="small-meta-text">{{ item.views }}播放</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 热门话题 -->
		<view class="section section-blue3">
			<view class="section-header">
				<text class="section-icon">#</text>
				<text class="section-title">热门话题</text>
			</view>
			<view class="topic-list">
				<view class="topic-item" v-for="(item, index) in topicList" :key="index" @click="handleTopic(item)">
					<view class="topic-left">
						<text class="topic-hash">#</text>
						<text class="topic-name">{{ item.name }}</text>
					</view>
					<view class="topic-btn">
						<text class="topic-btn-text">去围观</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 特别关注 -->
		<view class="section section-special">
			<view class="section-header">
				<text class="section-icon">⭐</text>
				<text class="section-title-dark">特别关注</text>
			</view>
			<view class="up-list">
				<view class="up-item" v-for="(item, index) in upList" :key="index">
					<view class="up-avatar" :style="{ background: upColors[index % upColors.length] }">
						<text class="up-avatar-text">{{ item.name.charAt(0) }}</text>
					</view>
					<text class="up-name">{{ item.name }}</text>
					<view class="up-follow-btn" :class="item.followed ? 'followed' : ''" @click="toggleFollow(index)">
						<text class="up-follow-text">{{ item.followed ? '已关注' : '+ 关注' }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 特别推荐 -->
		<view class="section section-recommend">
			<view class="section-header">
				<text class="section-icon"></text>
				<text class="section-title-dark">特别推荐</text>
			</view>
			<view class="recommend-banner" @click="playVideo(headerVideo)">
				<view class="recommend-bg"></view>
				<view class="recommend-content">
					<text class="recommend-title">2026世界杯全程直播</text>
					<text class="recommend-sub">上B站 看精彩赛事</text>
					<view class="recommend-btn">
						<text class="recommend-btn-text">立即观看</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 底部 -->
		<view class="footer">
			<text class="footer-text">Bilibili 足球季 · 与世界干杯</text>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			headerVideo: {
				title: '英格兰4-2克罗地亚！哈里凯恩梅开二度，贝林厄姆破门',
				cover: '/static/football/video/dingbudiyige.mp4',
				thumbnail: '/static/football/cover-header.png',
				views: '15.2万',
				danmaku: '1024',
				duration: '2:30'
			},
			coverColors: [
				'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
				'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
				'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
				'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
				'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
				'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
				'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
				'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
				'linear-gradient(135deg, #f5576c 0%, #ff6b6b 100%)',
				'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
				'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
				'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
				'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
				'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)'
			],
			upColors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'],
			featureList: [
				{ name: '全部赛程', icon: '/static/football/icon-schedule.png', bgColor: '#E8F0FE' },
				{ name: '征稿活动', icon: '/static/football/icon-activity.png', bgColor: '#FFF0E6' },
				{ name: '爆款速递', icon: '/static/football/icon-hot.png', bgColor: '#FFE8E8' },
				{ name: '球迷必看', icon: '/static/football/icon-fan.png', bgColor: '#E6FFF0' },
				{ name: '夺金盛宴', icon: '/static/football/icon-gold.png', bgColor: '#FFF8E6' }
			],
			hotVideos: [
				{ title: '还有冷门！C罗两度失良机，葡萄牙1比1爆冷战平民主刚果', cover: '/static/football/video/hot-haiyoulengmen.mp4', thumbnail: '/static/football/cover-hot-0.png', views: '7.2万', danmaku: '93', duration: '0:20' },
				{ title: '梅西vs马拉多纳？现场阿根廷球迷说...', cover: '/static/football/video/hot-meixivsmaladuona.mp4', thumbnail: '/static/football/cover-hot-1.png', views: '6.3万', danmaku: '94', duration: '3:15' },
				{ title: 'C罗：撕掉那些没有CR7的剧本', cover: '/static/football/video/hot-Cluo.mp4', thumbnail: '/static/football/cover-hot-2.png', views: '9.4万', danmaku: '7', duration: '3:07' },
				{ title: '【B站独家】现场见证梅西帽子戏法！登顶世界杯历史射手榜', cover: '/static/football/video/hot-Bzhandujia.mp4', thumbnail: '/static/football/cover-hot-3.png', views: '8.9万', danmaku: '858', duration: '6:02' }
			],
			liveVideos: [
				{ title: '现场见证！葡萄牙进球瞬间全场沸腾', cover: '/static/football/video/live1-portugal-goal.mp4', thumbnail: '/static/football/cover-live-0.png', views: '12.7万', danmaku: '628', duration: '8:27' },
				{ title: '梅西封王！这才是我第一次看梅西啊', cover: '/static/football/video/live2-messi-king.mp4', thumbnail: '/static/football/cover-live-1.png', views: '7万', danmaku: '14', duration: '2:27' },
				{ title: '德国球迷vlog：世界杯现场体验', cover: '/static/football/video/live4-germany-vlog.mp4', thumbnail: '/static/football/cover-live-2.png', views: '5.1万', danmaku: '230', duration: '4:15' }
			],
			deepVideos: [
				{ title: '伊朗队差点进不了美国？世界杯遇上签证危机', cover: '/static/football/video/deep1-iran-usa.mp4', thumbnail: '/static/football/cover-deep-0.png', views: '4.2万', danmaku: '50', duration: '7:28' },
				{ title: '拜仁双护法助姆总重拾自信，法国仍是超级热门', cover: '/static/football/video/deep2-france-trophy.mp4', thumbnail: '/static/football/cover-deep-1.png', views: '4.2万', danmaku: '404', duration: '7:49' },
				{ title: '为什么亚洲球队总能爆冷，却无法稳定赢球？', cover: '/static/football/video/deep4-asia-upset.mp4', thumbnail: '/static/football/cover-deep-2.png', views: '7550', danmaku: '151', duration: '8:40' }
			],
			upVideos: [
				{ title: '姆巴佩梅开二度！法国3比1战胜塞内加尔', cover: '/static/football/video/up1-france-senegal.mp4', thumbnail: '/static/football/cover-up-0.png', views: '8.3万', danmaku: '8', duration: '0:59' },
				{ title: '赛后情书：梅西帽子戏法，足球之神统治世界', cover: '/static/football/video/up2-post-match.mp4', thumbnail: '/static/football/cover-up-1.png', views: '23.3万', danmaku: '948', duration: '5:40' },
				{ title: 'C罗：撕掉那些没有CR7的剧本', cover: '/static/football/video/up3-cr7-rip-script.mp4', thumbnail: '/static/football/cover-up-2.png', views: '8.7万', danmaku: '7', duration: '3:07' },
				{ title: '法国队也有软肋？英格兰要防冷！', cover: '/static/football/video/up4-england-defense.mp4', thumbnail: '/static/football/cover-up-3.png', views: '5.2万', danmaku: '192', duration: '5:04' }
			],
			topicList: [
				{ name: '上B站！与世界干杯' },
				{ name: '足球天才UP招募令' },
				{ name: '我的世界杯记忆' },
				{ name: '谁是你心中的球王' }
			],
			upList: [
				{ name: '足球解说员', followed: false },
				{ name: '世界杯前线', followed: false },
				{ name: '绿茵传奇', followed: true },
				{ name: '战术分析室', followed: false },
				{ name: '球迷俱乐部', followed: false },
				{ name: '赛事集锦', followed: true },
				{ name: '足球课堂', followed: false },
				{ name: '球星故事', followed: false }
			]
		}
	},
	methods: {
		handleFeature(item) {
			uni.showToast({ title: item.name, icon: 'none' })
		},
		playVideo(item) {
			uni.navigateTo({
				url: '/pages/video-player/video-player?url=' + encodeURIComponent(item.cover) + '&title=' + encodeURIComponent(item.title) + '&views=' + encodeURIComponent(item.views) + '&danmaku=' + encodeURIComponent(item.danmaku)
			})
		},
		loadMore(type) {
			uni.showToast({ title: '加载更多', icon: 'none' })
		},
		handleTopic(item) {
			uni.showToast({ title: item.name, icon: 'none' })
		},
		toggleFollow(index) {
			this.upList[index].followed = !this.upList[index].followed
		}
	}
}
</script>

<style lang="scss" scoped>
.football-page {
	background-color: #F0F2F5;
	min-height: 100vh;
	padding-bottom: 40rpx;
}

/* Banner */
.football-banner {
	position: relative;
	width: 100%;
	height: 360rpx;
	overflow: hidden;
}

.banner-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: linear-gradient(135deg, #1a237e 0%, #283593 30%, #3949ab 60%, #1565c0 100%);
}

.banner-content {
	position: relative;
	z-index: 2;
	padding: 40rpx 30rpx 20rpx;
}

.banner-title {
	font-size: 40rpx;
	color: #FFFFFF;
	font-weight: bold;
	display: block;
	margin-bottom: 20rpx;
	text-shadow: 0 2rpx 8rpx rgba(0,0,0,0.3);
}

.countdown-wrap {
	display: flex;
	align-items: baseline;
}

.countdown-label {
	font-size: 24rpx;
	color: rgba(255,255,255,0.8);
	margin-right: 10rpx;
}

.countdown-num {
	font-size: 56rpx;
	color: #FFD700;
	font-weight: bold;
	margin-right: 6rpx;
}

.countdown-unit {
	font-size: 24rpx;
	color: rgba(255,255,255,0.8);
}

.banner-mascot {
	position: absolute;
	right: 20rpx;
	bottom: 0;
	width: 200rpx;
	height: 200rpx;
	z-index: 1;
}

/* Feature Bar */
.feature-bar {
	display: flex;
	justify-content: space-around;
	padding: 24rpx 16rpx;
	background-color: #FFFFFF;
	margin: 0 16rpx;
	border-radius: 16rpx;
	margin-top: -20rpx;
	position: relative;
	z-index: 3;
	box-shadow: 0 2rpx 12rpx rgba(0,0,0,0.06);
}

.feature-item {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.feature-icon-wrap {
	width: 80rpx;
	height: 80rpx;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 8rpx;
}

.feature-icon-img {
	width: 56rpx;
	height: 56rpx;
}

.feature-name {
	font-size: 22rpx;
	color: #333;
}

/* Sections */
.section {
	margin: 16rpx;
	border-radius: 16rpx;
	overflow: hidden;
	padding: 24rpx;
}

.section-blue { background: linear-gradient(180deg, #1E50FF 0%, #3366FF 100%); }
.section-green { background: linear-gradient(180deg, #4CAF50 0%, #66BB6A 100%); }
.section-blue2 { background: linear-gradient(180deg, #1565C0 0%, #1E88E5 100%); }
.section-green2 { background: linear-gradient(180deg, #2E7D32 0%, #43A047 100%); }
.section-blue3 { background: linear-gradient(180deg, #1E50FF 0%, #3366FF 100%); }
.section-special { background: #FFFFFF; }
.section-recommend { background: #FFFFFF; }

.section-header {
	display: flex;
	align-items: center;
	margin-bottom: 20rpx;
}

.section-icon {
	font-size: 32rpx;
	margin-right: 10rpx;
}

.section-title {
	font-size: 34rpx;
	font-weight: bold;
	color: #FFFFFF;
	flex: 1;
}

.section-title-dark {
	font-size: 34rpx;
	font-weight: bold;
	color: #333;
	flex: 1;
}

.section-more-btn {
	padding: 8rpx 20rpx;
	background: rgba(255,255,255,0.2);
	border-radius: 20rpx;
}

.more-btn-text {
	font-size: 22rpx;
	color: #FFFFFF;
}

/* Big Video Card */
.big-video-card {
	margin-bottom: 20rpx;
}

.big-video-cover {
	position: relative;
	width: 100%;
	height: 360rpx;
	border-radius: 12rpx;
	overflow: hidden;
}

.cover-gradient {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}

.play-btn-big {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 100rpx;
	height: 100rpx;
	background: rgba(255,255,255,0.85);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 2;
	box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.3);
}

.play-icon {
	font-size: 40rpx;
	color: #333;
	margin-left: 6rpx;
}

.big-video-duration {
	position: absolute;
	bottom: 12rpx;
	right: 12rpx;
	font-size: 22rpx;
	color: #FFFFFF;
	background: rgba(0,0,0,0.7);
	padding: 4rpx 12rpx;
	border-radius: 6rpx;
	z-index: 2;
}

.big-video-title {
	display: block;
	font-size: 28rpx;
	color: #FFFFFF;
	font-weight: bold;
	margin-top: 14rpx;
	line-height: 1.4;
}

.big-video-meta {
	display: flex;
	margin-top: 8rpx;
}

.meta-item {
	font-size: 22rpx;
	color: rgba(255,255,255,0.7);
	margin-right: 20rpx;
}

/* Small Video List */
.small-video-list {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
}

.small-video-card {
	width: calc(50% - 8rpx);
	background: rgba(255,255,255,0.15);
	border-radius: 12rpx;
	overflow: hidden;
}

.small-video-cover {
	position: relative;
	width: 100%;
	height: 180rpx;
	overflow: hidden;
}

.play-btn-small {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 50rpx;
	height: 50rpx;
	background: rgba(255,255,255,0.8);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	z-index: 2;
}

.play-icon-sm {
	font-size: 20rpx;
	color: #333;
	margin-left: 3rpx;
}

.small-duration {
	position: absolute;
	bottom: 6rpx;
	right: 6rpx;
	font-size: 18rpx;
	color: #FFFFFF;
	background: rgba(0,0,0,0.6);
	padding: 2rpx 8rpx;
	border-radius: 4rpx;
	z-index: 2;
}

.small-video-info {
	padding: 10rpx;
}

.small-title {
	display: block;
	font-size: 22rpx;
	color: #FFFFFF;
	line-height: 1.4;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.small-meta {
	display: flex;
	margin-top: 6rpx;
}

.small-meta-text {
	font-size: 18rpx;
	color: rgba(255,255,255,0.6);
	margin-right: 12rpx;
}

/* Video Row */
.video-row {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
}

.video-row-card {
	width: calc(33.33% - 11rpx);
	background: rgba(255,255,255,0.15);
	border-radius: 12rpx;
	overflow: hidden;
}

.row-video-cover {
	position: relative;
	width: 100%;
	height: 160rpx;
	overflow: hidden;
}

.row-video-info {
	padding: 8rpx;
}

.row-title {
	display: block;
	font-size: 20rpx;
	color: #FFFFFF;
	line-height: 1.3;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.row-meta {
	margin-top: 4rpx;
}

/* Topic List */
.topic-list {
	background: rgba(255,255,255,0.15);
	border-radius: 12rpx;
	padding: 16rpx;
}

.topic-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 16rpx 0;
	border-bottom: 1rpx solid rgba(255,255,255,0.1);
}

.topic-item:last-child {
	border-bottom: none;
}

.topic-left {
	display: flex;
	align-items: center;
}

.topic-hash {
	font-size: 28rpx;
	color: #FFD700;
	margin-right: 10rpx;
	font-weight: bold;
}

.topic-name {
	font-size: 26rpx;
	color: #FFFFFF;
}

.topic-btn {
	background: #FFD700;
	padding: 8rpx 24rpx;
	border-radius: 20rpx;
}

.topic-btn-text {
	font-size: 22rpx;
	color: #333;
	font-weight: bold;
}

/* UP List */
.up-list {
	display: flex;
	flex-wrap: wrap;
	gap: 16rpx;
}

.up-item {
	width: calc(25% - 12rpx);
	display: flex;
	flex-direction: column;
	align-items: center;
}

.up-avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 8rpx;
}

.up-avatar-text {
	font-size: 28rpx;
	color: #FFFFFF;
	font-weight: bold;
}

.up-name {
	font-size: 22rpx;
	color: #333;
	text-align: center;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	width: 100%;
	margin-bottom: 8rpx;
}

.up-follow-btn {
	padding: 6rpx 20rpx;
	border-radius: 20rpx;
	border: 1rpx solid #FB7299;
}

.up-follow-btn.followed {
	background: #F5F5F5;
	border-color: #DDD;
}

.up-follow-text {
	font-size: 20rpx;
	color: #FB7299;
}

.followed .up-follow-text {
	color: #999;
}

/* Recommend Banner */
.recommend-banner {
	position: relative;
	width: 100%;
	height: 200rpx;
	border-radius: 12rpx;
	overflow: hidden;
}

.recommend-bg {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background: linear-gradient(135deg, #1a237e 0%, #283593 50%, #1565c0 100%);
}

.recommend-content {
	position: relative;
	z-index: 2;
	display: flex;
	flex-direction: column;
	justify-content: center;
	height: 100%;
	padding: 0 30rpx;
}

.recommend-title {
	font-size: 32rpx;
	color: #FFFFFF;
	font-weight: bold;
	margin-bottom: 8rpx;
}

.recommend-sub {
	font-size: 24rpx;
	color: rgba(255,255,255,0.7);
	margin-bottom: 16rpx;
}

.recommend-btn {
	background: #FB7299;
	padding: 10rpx 30rpx;
	border-radius: 20rpx;
	align-self: flex-start;
}

.recommend-btn-text {
	font-size: 24rpx;
	color: #FFFFFF;
	font-weight: bold;
}

/* Footer */
.footer {
	text-align: center;
	padding: 30rpx 0;
}

.footer-text {
	font-size: 22rpx;
	color: #999;
}
</style>
