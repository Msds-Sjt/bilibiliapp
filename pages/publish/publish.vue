<template>
	<view class="page">
		<view class="header" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-bar">
				<text class="nav-back" @click="goBack">✕</text>
				<text class="nav-title">发布</text>
				<text class="nav-submit" @click="handlePublish">发布</text>
			</view>
		</view>

		<scroll-view
			class="content-scroll"
			scroll-y
			:style="{ top: headerHeight + 'px' }"
		>
			<view class="section-card">
				<view class="cover-wrap" @click="chooseCover">
					<image v-if="coverImage" class="cover-image" :src="coverImage" mode="aspectFill" />
					<view v-else class="cover-placeholder">
						<text class="cover-add-icon">+</text>
						<text class="cover-tip">添加封面</text>
					</view>
				</view>
				<view v-if="coverImage" class="cover-repick" @click="chooseCover">
					<text>重新选择封面</text>
				</view>
			</view>

			<view class="section-card">
				<textarea
					class="title-input"
					placeholder="填写标题，会有更多赞哦~"
					v-model="title"
					:maxlength="80"
					:auto-height="true"
				/>
				<view class="char-row">
					<text class="char-count">{{ title.length }}/80</text>
				</view>
			</view>

			<view class="section-card">
				<textarea
					class="desc-input"
					placeholder="填写更全面的描述信息，让更多人找到你的视频"
					v-model="description"
					:maxlength="500"
					:auto-height="true"
				/>
				<view class="char-row">
					<text class="char-count">{{ description.length }}/500</text>
				</view>
			</view>

			<view class="section-card">
				<view class="section-header">
					<text class="section-title">添加标签</text>
					<text class="section-sub">(最多5个)</text>
				</view>
				<view class="tag-grid">
					<view
						v-for="(tag, idx) in presetTags"
						:key="idx"
						class="tag-chip"
						:class="{ selected: selectedTags.includes(tag) }"
						@click="toggleTag(tag)"
					>
						<text># {{ tag }}</text>
					</view>
					<view class="tag-chip tag-custom" @click="addCustomTag">
						<text class="tag-plus-icon">+</text>
						<text>自定义</text>
					</view>
				</view>
				<view v-if="selectedTags.length" class="selected-tags">
					<view v-for="(tag, idx) in selectedTags" :key="idx" class="selected-tag">
						<text class="selected-tag-text">{{ tag }}</text>
						<text class="selected-tag-remove" @click.stop="removeTag(tag)">✕</text>
					</view>
				</view>
			</view>

			<view class="section-card">
				<view class="setting-row" @click="showCategoryPicker = true">
					<text class="row-label">分区</text>
					<view class="row-right">
						<text class="row-value" :class="{ empty: !category }">{{ category || '选择分区' }}</text>
						<text v-if="category" class="row-clear" @click.stop="clearCategory">✕</text>
						<text class="row-arrow">›</text>
					</view>
				</view>
			</view>

			<view class="section-card">
				<view class="setting-row">
					<text class="row-label">允许转载</text>
					<switch :checked="allowReprint" @change="e => allowReprint = e.detail.value" color="#FB7299" />
				</view>
				<view class="setting-row no-border">
					<text class="row-label">定时发布</text>
					<switch :checked="scheduleEnabled" @change="onScheduleToggle" color="#FB7299" />
				</view>
			</view>

			<view v-if="scheduleEnabled" class="section-card schedule-card">
				<picker mode="date" :value="scheduleDate" @change="onDateChange">
					<view class="schedule-picker-row">
						<text class="row-label">日期</text>
						<view class="row-right">
							<text class="row-value">{{ scheduleDate }}</text>
							<text class="row-arrow">›</text>
						</view>
					</view>
				</picker>
				<picker mode="time" :value="scheduleTime" @change="onTimeChange">
					<view class="schedule-picker-row no-border">
						<text class="row-label">时间</text>
						<view class="row-right">
							<text class="row-value">{{ scheduleTime }}</text>
							<text class="row-arrow">›</text>
						</view>
					</view>
				</picker>
			</view>

			<view class="bottom-spacer"></view>
		</scroll-view>

		<view v-if="showCategoryPicker" class="picker-overlay" @click="showCategoryPicker = false">
			<view class="picker-panel" @click.stop>
				<view class="picker-header">
					<text class="picker-title">选择分区</text>
					<text class="picker-close" @click="showCategoryPicker = false">✕</text>
				</view>
				<scroll-view class="picker-body" scroll-y>
					<view
						v-for="(cat, idx) in categories"
						:key="idx"
						class="picker-item"
						:class="{ checked: category === cat }"
						@click="selectCategory(cat)"
					>
						<text class="picker-item-text">{{ cat }}</text>
						<text v-if="category === cat" class="picker-check">✓</text>
					</view>
				</scroll-view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			statusBarHeight: 0,
			headerHeight: 0,
			coverImage: '',
			title: '',
			description: '',
			presetTags: ['日常', '生活', '搞笑', '美食', '游戏', '音乐', '科技', '动画', '影视', '时尚', '运动', '知识'],
			selectedTags: [],
			category: '',
			categories: ['日常', '生活', '搞笑', '游戏', '动漫', '音乐', '舞蹈', '影视', '科技', '数码', '美食', '运动', '时尚', '知识', '资讯'],
			showCategoryPicker: false,
			allowReprint: false,
			scheduleEnabled: false,
			scheduleDate: '',
			scheduleTime: '10:00'
		}
	},
	onLoad() {
		const systemInfo = uni.getSystemInfoSync()
		this.statusBarHeight = systemInfo.statusBarHeight
		this.headerHeight = systemInfo.statusBarHeight + 44
		const tomorrow = new Date()
		tomorrow.setDate(tomorrow.getDate() + 1)
		const y = tomorrow.getFullYear()
		const m = String(tomorrow.getMonth() + 1).padStart(2, '0')
		const d = String(tomorrow.getDate()).padStart(2, '0')
		this.scheduleDate = `${y}-${m}-${d}`
	},
	methods: {
		goBack() {
			const pages = getCurrentPages()
			if (pages.length > 1) {
				uni.navigateBack()
			} else {
				uni.switchTab({ url: '/pages/index/index' })
			}
		},

		chooseCover() {
			uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: (res) => {
					this.coverImage = res.tempFilePaths[0]
				}
			})
		},

		toggleTag(tag) {
			const index = this.selectedTags.indexOf(tag)
			if (index > -1) {
				this.selectedTags.splice(index, 1)
			} else {
				if (this.selectedTags.length >= 5) {
					uni.showToast({ title: '最多选择5个标签', icon: 'none' })
					return
				}
				this.selectedTags.push(tag)
			}
		},

		removeTag(tag) {
			const index = this.selectedTags.indexOf(tag)
			if (index > -1) {
				this.selectedTags.splice(index, 1)
			}
		},

		addCustomTag() {
			uni.showModal({
				title: '添加自定义标签',
				editable: true,
				placeholderText: '请输入标签名称（最多8个字）',
				success: (res) => {
					if (res.confirm && res.content && res.content.trim()) {
						const tag = res.content.trim()
						if (tag.length > 8) {
							uni.showToast({ title: '标签最多8个字', icon: 'none' })
							return
						}
						if (this.selectedTags.length >= 5) {
							uni.showToast({ title: '最多选择5个标签', icon: 'none' })
							return
						}
						if (!this.presetTags.includes(tag)) {
							this.presetTags.push(tag)
						}
						this.toggleTag(tag)
					}
				}
			})
		},

		selectCategory(cat) {
			this.category = cat
			this.showCategoryPicker = false
		},

		clearCategory() {
			this.category = ''
		},

		onScheduleToggle(e) {
			this.scheduleEnabled = e.detail.value
		},

		onDateChange(e) {
			this.scheduleDate = e.detail.value
		},

		onTimeChange(e) {
			this.scheduleTime = e.detail.value
		},

		handlePublish() {
			if (!this.coverImage) {
				uni.showToast({ title: '请选择封面', icon: 'none' })
				return
			}
			if (!this.title.trim()) {
				uni.showToast({ title: '请输入标题', icon: 'none' })
				return
			}
			uni.showLoading({ title: '发布中...' })
			const publishData = {
				cover: this.coverImage,
				title: this.title.trim(),
				description: this.description.trim(),
				tags: [...this.selectedTags],
				category: this.category,
				allowReprint: this.allowReprint,
				scheduled: this.scheduleEnabled,
				scheduleDate: this.scheduleEnabled ? this.scheduleDate : null,
				scheduleTime: this.scheduleEnabled ? this.scheduleTime : null
			}
			console.log('发布数据:', publishData)
			setTimeout(() => {
				uni.hideLoading()
				uni.showToast({ title: '发布成功', icon: 'success' })
				setTimeout(() => {
					uni.navigateBack()
				}, 1200)
			}, 1200)
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background-color: $bili-bg-color-page;
	min-height: 100vh;
}

.header {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	z-index: 100;
	background-color: #FFFFFF;
	border-bottom: 1rpx solid #ECECEC;
}

.nav-bar {
	height: 44px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 16px;
}

.nav-back {
	font-size: 22px;
	color: #212121;
	font-weight: 400;
	width: 40px;
	text-align: left;
}

.nav-title {
	font-size: 17px;
	font-weight: 600;
	color: #212121;
}

.nav-submit {
	font-size: 15px;
	color: #FB7299;
	font-weight: 600;
	width: 40px;
	text-align: right;
}

.content-scroll {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	overflow-y: auto;
	background-color: $bili-bg-color-page;
}

.section-card {
	background-color: #FFFFFF;
	margin: 8px 12px;
	border-radius: 8px;
	overflow: hidden;
}

/* 封面 */
.cover-wrap {
	width: 100%;
	height: 360rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	position: relative;
}

.cover-image {
	width: 100%;
	height: 100%;
}

.cover-placeholder {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	width: 100%;
	height: 100%;
	background-color: #F7F7F8;
}

.cover-add-icon {
	font-size: 56rpx;
	color: #CCCCCC;
	line-height: 1;
	margin-bottom: 8rpx;
}

.cover-tip {
	font-size: 14px;
	color: #9499A0;
}

.cover-repick {
	display: flex;
	justify-content: center;
	padding: 8px 0 12px;
	font-size: 13px;
	color: #FB7299;
}

/* 输入区域 */
.title-input {
	font-size: 16px;
	color: #212121;
	width: 100%;
	padding: 14px 14px 0;
	min-height: 48px;
	line-height: 1.5;
	box-sizing: border-box;
}

.desc-input {
	font-size: 14px;
	color: #212121;
	width: 100%;
	padding: 14px 14px 0;
	min-height: 80px;
	line-height: 1.6;
	box-sizing: border-box;
}

.char-row {
	display: flex;
	justify-content: flex-end;
	padding: 6px 14px 10px;
}

.char-count {
	font-size: 12px;
	color: #9499A0;
}

/* 标签 */
.section-header {
	display: flex;
	align-items: baseline;
	padding: 14px 14px 6px;
}

.section-title {
	font-size: 15px;
	font-weight: 500;
	color: #212121;
}

.section-sub {
	font-size: 12px;
	color: #9499A0;
	margin-left: 4px;
}

.tag-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	padding: 0 14px 10px;
}

.tag-chip {
	padding: 6px 16px;
	border-radius: 18px;
	background-color: #F4F4F5;
	font-size: 13px;
	color: #61666D;
	display: flex;
	align-items: center;
	gap: 2px;
}

.tag-chip.selected {
	background-color: #FB7299;
	color: #FFFFFF;
}

.tag-custom {
	border: 1px dashed #CCCCCC;
	background-color: transparent;
	color: #9499A0;
}

.tag-plus-icon {
	font-size: 16px;
	line-height: 1;
}

.selected-tags {
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	padding: 0 14px 14px;
}

.selected-tag {
	display: flex;
	align-items: center;
	gap: 4px;
	background-color: rgba(251, 114, 153, 0.1);
	border: 1px solid rgba(251, 114, 153, 0.25);
	border-radius: 14px;
	padding: 5px 12px;
}

.selected-tag-text {
	font-size: 12px;
	color: #FB7299;
}

.selected-tag-remove {
	font-size: 11px;
	color: #FB7299;
	padding: 2px;
}

/* 设置行 */
.setting-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 48px;
	padding: 0 14px;
	border-bottom: 1rpx solid #F4F4F5;
}

.setting-row.no-border {
	border-bottom: none;
}

.row-label {
	font-size: 15px;
	color: #212121;
}

.row-right {
	display: flex;
	align-items: center;
	gap: 4px;
}

.row-value {
	font-size: 14px;
	color: #61666D;
}

.row-value.empty {
	color: #9499A0;
}

.row-clear {
	width: 18px;
	height: 18px;
	border-radius: 50%;
	background-color: #C0C0C0;
	color: #FFFFFF;
	font-size: 10px;
	display: flex;
	align-items: center;
	justify-content: center;
}

.row-arrow {
	font-size: 20px;
	color: #CCCCCC;
	font-weight: 300;
}

/* 定时发布 */
.schedule-card {
	padding: 0;
}

.schedule-picker-row {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 48px;
	padding: 0 14px;
	border-bottom: 1rpx solid #F4F4F5;
}

.schedule-picker-row.no-border {
	border-bottom: none;
}

/* 底部分隔 */
.bottom-spacer {
	height: calc(40px + env(safe-area-inset-bottom));
}

/* 分区选择弹窗 */
.picker-overlay {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.45);
	z-index: 300;
	display: flex;
	align-items: flex-end;
	justify-content: center;
}

.picker-panel {
	width: 100%;
	max-height: 60vh;
	background-color: #FFFFFF;
	border-radius: 12px 12px 0 0;
	display: flex;
	flex-direction: column;
	animation: slideUp 0.25s ease-out;
}

@keyframes slideUp {
	from { transform: translateY(100%); }
	to { transform: translateY(0); }
}

.picker-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 16px 16px 12px;
	border-bottom: 1rpx solid #F4F4F5;
	flex-shrink: 0;
}

.picker-title {
	font-size: 16px;
	font-weight: 600;
	color: #212121;
}

.picker-close {
	font-size: 18px;
	color: #9499A0;
	padding: 0 4px;
}

.picker-body {
	flex: 1;
	overflow-y: auto;
	padding: 4px 0 20px;
	max-height: 50vh;
}

.picker-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	height: 46px;
	padding: 0 20px;
}

.picker-item:active {
	background-color: #F4F4F5;
}

.picker-item.checked {
	background-color: rgba(251, 114, 153, 0.06);
}

.picker-item-text {
	font-size: 15px;
	color: #212121;
}

.picker-item.checked .picker-item-text {
	color: #FB7299;
}

.picker-check {
	font-size: 16px;
	color: #FB7299;
	font-weight: 600;
}
</style>
