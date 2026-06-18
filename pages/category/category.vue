<template>
	<view class="category-page">
		<!-- 顶部搜索栏 -->
		<view class="search-bar">
			<view class="search-back" @click="goBack">
				<text class="back-icon">‹</text>
			</view>
			<view class="search-input-wrap">
					<text class="search-icon">🔍</text>
					<text class="search-placeholder">{{ currentKeyword }}</text>
				</view>
		</view>

		<!-- 主内容 -->
		<view class="category-content">
			<!-- 左侧分类导航 -->
			<scroll-view class="side-nav" scroll-y :scroll-into-view="scrollToId">
				<view 
					class="side-nav-item" 
					:class="{ active: currentGroup === index }" 
					v-for="(group, index) in categoryGroups" 
					:key="index"
					:id="'nav-' + index"
					@click="currentGroup = index"
				>
					<text class="side-nav-text">{{ group.name }}</text>
				</view>
			</scroll-view>

			<!-- 右侧内容区 -->
			<scroll-view class="main-content" scroll-y @scroll="onScroll">
				<view v-for="(group, gi) in categoryGroups" :key="gi" class="content-group" :id="'group-' + gi">
					<view class="group-header">
						<text class="group-title">{{ group.name }}</text>
						<text v-if="!group.coverImage || group.moreText" class="group-more" @click="viewAll(group)">{{ group.moreText || '查看全部' }}</text>
					</view>
					<image v-if="group.coverImage" class="group-cover-img" :src="group.coverImage" mode="widthFix" lazy-load />
					<view v-else class="sub-items">
						<view class="sub-item" v-for="(sub, si) in group.items" :key="si" @click="handleSubItem(sub)">
							<image class="sub-item-img" :src="sub.icon" mode="aspectFill" lazy-load />
							<text class="sub-item-name">{{ sub.name }}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			categoryName: '',
			currentGroup: 0,
			scrollToId: '',
			currentKeyword: '',
			keywords: ['原神', '鬼灭之刃', '初音未来', '手办', '盲盒', '漫画', '周边', '模型'],
			categoryGroups: [
				{
					name: '手办雕像',
					coverImage: '/static/wangyeneirong/26.jpg',
					items: [
						{ name: '比例手办', icon: '/static/wangyeneirong/26.jpg' },
						{ name: '景品', icon: '/static/wangyeneirong/26.jpg' },
						{ name: 'Q版手办', icon: '/static/wangyeneirong/26.jpg' },
						{ name: '可动手办', icon: '/static/wangyeneirong/26.jpg' },
						{ name: '盒蛋', icon: '/static/wangyeneirong/26.jpg' },
						{ name: '雕像', icon: '/static/wangyeneirong/26.jpg' },
						{ name: '周边配件', icon: '/static/wangyeneirong/26.jpg' }
					]
				},
				{
					name: '周边',
					coverImage: '/static/wangyeneirong/27.jpg',
					items: [
						{ name: '谷子', icon: '/static/wangyeneirong/27.jpg' },
						{ name: '日用品', icon: '/static/wangyeneirong/27.jpg' },
						{ name: '服饰鞋包', icon: '/static/wangyeneirong/27.jpg' },
						{ name: '文创文具', icon: '/static/wangyeneirong/27.jpg' },
						{ name: '扭蛋', icon: '/static/wangyeneirong/27.jpg' },
						{ name: '其他', icon: '/static/wangyeneirong/27.jpg' }
					]
				},
				{
					name: '模型兵人',
					coverImage: '/static/wangyeneirong/28.jpg',
					items: [
						{ name: '拼装模型', icon: '/static/wangyeneirong/28.jpg' },
						{ name: '成品模型', icon: '/static/wangyeneirong/28.jpg' },
						{ name: '兵人', icon: '/static/wangyeneirong/28.jpg' },
						{ name: '车模', icon: '/static/wangyeneirong/28.jpg' }
					]
				},
				{
					name: '图书漫画',
					coverImage: '/static/wangyeneirong/29.jpg',
					items: [
						{ name: '漫画', icon: '/static/wangyeneirong/29.jpg' },
						{ name: '画集', icon: '/static/wangyeneirong/29.jpg' },
						{ name: '小说', icon: '/static/wangyeneirong/29.jpg' }
					]
				},
				{
					name: '卡牌',
					coverImage: '/static/wangyeneirong/30.jpg',
					items: [
						{ name: '集换式卡牌', icon: '/static/wangyeneirong/30.jpg' },
						{ name: '桌游', icon: '/static/wangyeneirong/30.jpg' }
					]
				},
				{
					name: '潮玩潮物',
					coverImage: '/static/wangyeneirong/31.jpg',
					items: [
						{ name: '盲盒', icon: '/static/wangyeneirong/31.jpg' },
						{ name: '手办', icon: '/static/wangyeneirong/31.jpg' },
						{ name: '毛绒', icon: '/static/wangyeneirong/31.jpg' }
					]
				},
				{
					name: '漫展演出',
					coverImage: '/static/wangyeneirong/32.jpg',
					moreText: '人气排行',
					items: [
						{ name: '漫展', icon: '/static/wangyeneirong/32.jpg' },
						{ name: '演出', icon: '/static/wangyeneirong/32.jpg' }
					]
				},
				{
					name: '盲盒',
					coverImage: '/static/wangyeneirong/33.jpg',
					items: [
						{ name: '盲盒', icon: '/static/wangyeneirong/33.jpg' },
						{ name: '一番赏', icon: '/static/wangyeneirong/33.jpg' }
					]
				},
				{
					name: '赏赏赏',
					coverImage: '/static/wangyeneirong/34.jpg',
					items: [
						{ name: '一番赏', icon: '/static/wangyeneirong/34.jpg' },
						{ name: '赏品', icon: '/static/wangyeneirong/34.jpg' }
					]
				},
				{
					name: '装机助手',
					coverImage: '/static/wangyeneirong/37.jpg',
					items: [
						{ name: '键盘', icon: '/static/wangyeneirong/37.jpg' },
						{ name: '鼠标', icon: '/static/wangyeneirong/37.jpg' },
						{ name: '外设', icon: '/static/wangyeneirong/37.jpg' }
					]
				},
				{
					name: '众筹',
					coverImage: '/static/wangyeneirong/38.jpg',
					items: [
						{ name: '手办众筹', icon: '/static/wangyeneirong/38.jpg' },
						{ name: '模型众筹', icon: '/static/wangyeneirong/38.jpg' }
					]
				},
				{
					name: '原创商品',
					coverImage: '/static/wangyeneirong/39.jpg',
					items: [
						{ name: 'B站原创', icon: '/static/wangyeneirong/39.jpg' },
						{ name: 'UP主联名', icon: '/static/wangyeneirong/39.jpg' }
					]
				},
				{
					name: 'B站独家',
					coverImage: '/static/wangyeneirong/40.jpg',
					items: [
						{ name: '独家手办', icon: '/static/wangyeneirong/40.jpg' },
						{ name: '独家周边', icon: '/static/wangyeneirong/40.jpg' }
					]
				},
				{
					name: '服饰穿搭',
					coverImage: '/static/wangyeneirong/41.jpg',
					items: [
						{ name: 'T恤', icon: '/static/wangyeneirong/41.jpg' },
						{ name: '卫衣', icon: '/static/wangyeneirong/41.jpg' },
						{ name: '帽子', icon: '/static/wangyeneirong/41.jpg' }
					]
				},
				{
					name: '鞋靴箱包',
					coverImage: '/static/wangyeneirong/42.jpg',
					items: [
						{ name: '包包', icon: '/static/wangyeneirong/42.jpg' },
						{ name: '鞋子', icon: '/static/wangyeneirong/42.jpg' }
					]
				},
				{
					name: 'IP',
					coverImage: '/static/wangyeneirong/36.jpg',
					moreText: '全部IP',
					items: [
						{ name: '初音未来', icon: '/static/wangyeneirong/36.jpg' },
						{ name: '原神', icon: '/static/wangyeneirong/36.jpg' },
						{ name: '鬼灭之刃', icon: '/static/wangyeneirong/36.jpg' }
					]
				},
				{
					name: '品牌',
					coverImage: '/static/wangyeneirong/35.jpg',
					items: [
						{ name: 'Good Smile', icon: '/static/wangyeneirong/35.jpg' },
						{ name: 'ALTER', icon: '/static/wangyeneirong/35.jpg' },
						{ name: 'Myethos', icon: '/static/wangyeneirong/35.jpg' }
					]
				}
			]
		}
	},
	onLoad(options) {
		if (options.name) {
			this.categoryName = options.name;
			const idx = this.categoryGroups.findIndex(g => g.name === options.name);
			if (idx !== -1) {
				this.currentGroup = idx;
			}
		}
		this.currentKeyword = this.keywords[0];
		this.startKeywordLoop();
	},
	onUnload() {
		if (this.keywordTimer) {
			clearInterval(this.keywordTimer);
		}
	},
	watch: {
		currentGroup(newVal) {
			this.scrollToId = 'nav-' + newVal;
		}
	},
	methods: {
		goBack() {
			uni.navigateBack();
		},
		handleSubItem(sub) {
			uni.showToast({ title: sub.name, icon: 'none' });
		},
		viewAll(group) {
			uni.showToast({ title: `查看全部${group.name}`, icon: 'none' });
		},
		onScroll(e) {
			const scrollTop = e.detail.scrollTop;
			const groupHeight = 200;
			const currentIndex = Math.floor(scrollTop / groupHeight);
			if (currentIndex >= 0 && currentIndex < this.categoryGroups.length) {
				this.currentGroup = currentIndex;
			}
		},
		startKeywordLoop() {
			this.keywordTimer = setInterval(() => {
				const randomIndex = Math.floor(Math.random() * this.keywords.length);
				this.currentKeyword = this.keywords[randomIndex];
			}, 2000);
		}
	}
}
</script>

<style scoped>
.category-page {
	min-height: 100vh;
	background-color: #F5F5F5;
}

/* 顶部搜索栏 */
.search-bar {
	display: flex;
	align-items: center;
	padding: 10rpx 24rpx;
	background-color: #FFFFFF;
	height: 88rpx;
}

.search-back {
	width: 60rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.back-icon {
	font-size: 48rpx;
	color: #333;
	font-weight: bold;
}

.search-input-wrap {
	flex: 1;
	height: 64rpx;
	background-color: #F5F5F5;
	border-radius: 32rpx;
	display: flex;
	align-items: center;
	padding-left: 24rpx;
	margin-left: 16rpx;
}

.search-placeholder {
	font-size: 26rpx;
	color: #999;
}

/* 主内容区 */
.category-content {
	display: flex;
	height: calc(100vh - 88rpx);
}

/* 左侧导航 */
.side-nav {
	width: 180rpx;
	background-color: #F5F5F5;
	height: 100%;
}

.side-nav-item {
	padding: 28rpx 16rpx;
	text-align: center;
	position: relative;
}

.side-nav-item.active {
	background-color: #FFFFFF;
}

.side-nav-item.active::before {
	content: '';
	position: absolute;
	left: 0;
	top: 50%;
	transform: translateY(-50%);
	width: 6rpx;
	height: 32rpx;
	background-color: #FB7299;
	border-radius: 0 4rpx 4rpx 0;
}

.side-nav-text {
	font-size: 24rpx;
	color: #666;
}

.side-nav-item.active .side-nav-text {
	color: #333;
	font-weight: bold;
}

/* 右侧内容 */
.main-content {
	flex: 1;
	background-color: #FFFFFF;
	height: 100%;
	padding: 20rpx 16rpx;
}

.content-group {
	margin-bottom: 32rpx;
}

.group-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 20rpx;
}

.group-title {
	font-size: 28rpx;
	color: #333;
	font-weight: bold;
}

.group-more {
	font-size: 22rpx;
	color: #FB7299;
}

.group-cover-img {
	width: 100%;
	display: block;
	border-radius: 8rpx;
}

.sub-items {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
}

.sub-item {
	width: 30%;
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 24rpx;
}

.sub-item-img {
	width: 140rpx;
	height: 140rpx;
	border-radius: 16rpx;
	background-color: #F5F5F5;
}

.sub-item-name {
	font-size: 22rpx;
	color: #666;
	margin-top: 12rpx;
	text-align: center;
}
</style>