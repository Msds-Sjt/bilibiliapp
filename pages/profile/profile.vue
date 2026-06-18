<template>
	<view class="page">
		<scroll-view class="profile-scroll" scroll-y>
			<!-- 头像 -->
			<view class="profile-item" @click="chooseAvatar">
				<text class="profile-item-label">头像</text>
				<view class="profile-item-right">
					<image class="profile-avatar" :src="profile.avatar" mode="aspectFill" />
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 昵称 -->
			<view class="profile-item" @click="editNickname">
				<text class="profile-item-label">昵称</text>
				<view class="profile-item-right">
					<text class="profile-item-value">{{ profile.nickname }}</text>
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 性别 -->
			<view class="profile-item" @click="showGenderPicker = true">
				<text class="profile-item-label">性别</text>
				<view class="profile-item-right">
					<text class="profile-item-value profile-item-value-gray">{{ profile.gender }}</text>
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 出生年月 -->
			<view class="profile-item" @click="showBirthdayCalendar = true">
				<text class="profile-item-label">出生年月</text>
				<view class="profile-item-right">
					<text class="profile-item-value profile-item-value-gray">{{ profile.birthday || '生日当天会收到祝福' }}</text>
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 个性签名 -->
			<view class="profile-item" @click="editSignature">
				<text class="profile-item-label">个性签名</text>
				<view class="profile-item-right">
					<text class="profile-item-value profile-item-value-gray">{{ profile.signature || '这个人很神秘，什么都没有写' }}</text>
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 学校 -->
			<view class="profile-item" @click="editSchool">
				<text class="profile-item-label">学校</text>
				<view class="profile-item-right">
					<text class="profile-item-value profile-item-value-gray">{{ profile.school || '填写学校发现更多校友 ~' }}</text>
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 头像挂件 -->
			<view class="profile-item profile-item-divider-top" @click="showAvatarFramePicker = true">
				<text class="profile-item-label">头像挂件</text>
				<text class="profile-item-arrow">›</text>
			</view>

			<!-- UID -->
			<view class="profile-item profile-item-divider-top">
				<text class="profile-item-label">UID</text>
				<text class="profile-item-value profile-item-value-gray">{{ profile.uid }}</text>
			</view>

			<!-- 二维码名片 -->
			<view class="profile-item" @click="showQRCode">
				<text class="profile-item-label">二维码名片</text>
				<view class="profile-item-right">
					<text class="profile-item-qr">▦</text>
					<text class="profile-item-arrow">›</text>
				</view>
			</view>

			<!-- 哔哩哔哩认证 -->
			<view class="profile-item profile-item-divider-top" @click="showCertification">
				<text class="profile-item-label">哔哩哔哩认证</text>
				<text class="profile-item-arrow">›</text>
			</view>

			<!-- 底部留白 -->
			<view class="bottom-space"></view>
		</scroll-view>

		<!-- 性别选择器 -->
		<view v-if="showGenderPicker" class="picker-mask" @click="showGenderPicker = false">
			<view class="picker-content" @click.stop>
				<view class="picker-header">
					<text class="picker-cancel" @click="showGenderPicker = false">取消</text>
					<text class="picker-title">选择性别</text>
					<text class="picker-confirm" @click="confirmGender">确定</text>
				</view>
				<view class="picker-options">
					<view 
						v-for="item in genderOptions" 
						:key="item" 
						class="picker-option"
						:class="{ active: tempGender === item }"
						@click="tempGender = item"
					>
						<text class="picker-option-text">{{ item }}</text>
						<text v-if="tempGender === item" class="picker-check">✓</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 头像挂件选择器 -->
		<view v-if="showAvatarFramePicker" class="picker-mask" @click="showAvatarFramePicker = false">
			<view class="picker-content picker-content-large" @click.stop>
				<view class="picker-header">
					<text class="picker-cancel" @click="showAvatarFramePicker = false">取消</text>
					<text class="picker-title">选择头像挂件</text>
					<text class="picker-confirm" @click="confirmAvatarFrame">确定</text>
				</view>
				<view class="avatar-frame-grid">
					<view 
						v-for="(item, index) in avatarFrameOptions" 
						:key="index" 
						class="avatar-frame-item"
						:class="{ active: tempAvatarFrame === item.name }"
						@click="tempAvatarFrame = item.name"
					>
						<view class="avatar-frame-preview" :style="{ background: item.color }">
							<text class="avatar-frame-icon">{{ item.icon }}</text>
						</view>
						<text class="avatar-frame-name">{{ item.name }}</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 编辑输入弹窗 -->
		<view v-if="showEditModal" class="picker-mask" @click="showEditModal = false">
			<view class="edit-modal" @click.stop>
				<view class="edit-modal-header">
					<text class="edit-modal-title">{{ editModalTitle }}</text>
					<text class="edit-modal-close" @click="showEditModal = false">×</text>
				</view>
				<view class="edit-modal-body">
					<input 
						class="edit-input" 
						v-model="editValue" 
						:placeholder="editModalPlaceholder" 
						:maxlength="editModalMaxlength"
						focus
					/>
				</view>
				<view class="edit-modal-footer">
					<view class="edit-modal-btn edit-modal-btn-cancel" @click="showEditModal = false">
						<text class="edit-modal-btn-text">取消</text>
					</view>
					<view class="edit-modal-btn edit-modal-btn-confirm" @click="confirmEdit">
						<text class="edit-modal-btn-text">确定</text>
					</view>
				</view>
			</view>
		</view>

		<!-- 自定义生日日历弹窗 -->
		<view v-if="showBirthdayCalendar" class="birthday-mask" @click="showBirthdayCalendar = false">
			<view class="birthday-popup" @click.stop>
				<view class="birthday-title">生日选择</view>
				<view class="birthday-header">
					<text class="birthday-year">{{ calendarYear }}年</text>
					<text class="birthday-date">{{ calendarMonth }}月{{ calendarDay }}日{{ calendarWeekday }}</text>
				</view>
				<view class="calendar-nav">
					<text class="calendar-nav-btn" @click="prevMonth">‹</text>
					<text class="calendar-nav-title">{{ calendarYear }}年{{ calendarMonth }}月</text>
					<text class="calendar-nav-btn" @click="nextMonth">›</text>
				</view>
				<view class="calendar-weekdays">
					<text class="calendar-weekday" v-for="d in ['一','二','三','四','五','六','日']" :key="d">{{ d }}</text>
				</view>
				<view class="calendar-days">
					<view 
						v-for="(day, index) in calendarDays" 
						:key="index" 
						class="calendar-day"
						:class="{ 
							'calendar-day-today': day === calendarDay && calendarMonth === nowMonth && calendarYear === nowYear,
							'calendar-day-empty': day === -1,
							'calendar-day-future': day !== -1 && isFutureDate(day)
						}"
						@click="selectDay(day)"
					>
						<text class="calendar-day-text">{{ day > 0 ? day : '' }}</text>
					</view>
				</view>
				<view class="birthday-footer" @click="confirmBirthday">
					<text class="birthday-confirm-text">确定</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { getProfile, saveProfile, refreshCurrentAccount, getCurrentAccount } from '@/data/users.js'

const STORAGE_KEY = 'bilibili_profile_avatar_cache_'

export default {
	data() {
		const now = new Date()
		// 初始化默认 profile
		const defaultProfile = {
			avatar: 'https://picsum.photos/100/100?random=1',
			nickname: '星河八分甜甜_',
			gender: '保密',
			birthday: '',
			signature: '',
			school: '',
			avatarFrame: '无',
			uid: '3546383581710437'
		}

		return {
			profile: { ...defaultProfile },
			showGenderPicker: false,
			showAvatarFramePicker: false,
			showEditModal: false,
			showBirthdayCalendar: false,
			tempGender: '保密',
			tempAvatarFrame: '无',
			editModalTitle: '',
			editModalPlaceholder: '',
			editModalMaxlength: 50,
			editValue: '',
			editType: '',
			genderOptions: ['男', '女', '保密'],
			avatarFrameOptions: [
				{ name: '无', icon: '✕', color: '#F5F5F5' },
				{ name: '粉色爱心', icon: '💗', color: '#FFE0EB' },
				{ name: '星星', icon: '⭐', color: '#FFF3CD' },
				{ name: '皇冠', icon: '👑', color: '#FFF0D4' },
				{ name: '花朵', icon: '🌸', color: '#FFE8F0' },
				{ name: '月亮', icon: '🌙', color: '#E8F4FD' }
			],
			// 日历相关
			calendarYear: now.getFullYear(),
			calendarMonth: now.getMonth() + 1,
			calendarDay: 1,
			calendarDays: [],
			nowMonth: now.getMonth() + 1,
			nowYear: now.getFullYear(),
			// 头像缓存
			cachedAvatar: ''
		}
	},
	computed: {
		calendarWeekday() {
			const d = new Date(this.calendarYear, this.calendarMonth - 1, this.calendarDay)
			const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
			return days[d.getDay()]
		}
	},
	onShow() {
		this.loadProfile()
	},
	onLoad() {
		this.loadProfile()
		this.initCalendar()
	},
	methods: {
		loadProfile() {
			const account = getCurrentAccount()
			if (!account) return

			const saved = getProfile()
			let profileData = null

			if (saved) {
				// 有保存的资料，使用保存的数据
				profileData = { ...saved }
			} else {
				// 没有保存的资料，使用账户默认数据
				profileData = {
					avatar: account.avatar || 'https://picsum.photos/100/100?random=1',
					nickname: account.username || '星河八分甜甜_',
					gender: '保密',
					birthday: '',
					signature: '',
					school: '',
					avatarFrame: '无',
					uid: account.uid || '3546383581710437'
				}
			}

			// 尝试加载缓存的头像 base64
			const cachedAvatarKey = STORAGE_KEY + profileData.uid
			const cachedAvatar = uni.getStorageSync(cachedAvatarKey)
			if (cachedAvatar && cachedAvatar.startsWith('data:image')) {
				profileData.avatar = cachedAvatar
				this.cachedAvatar = cachedAvatar
			} else {
				this.cachedAvatar = profileData.avatar
			}

			this.profile = profileData
			this.tempGender = profileData.gender || '保密'
			this.tempAvatarFrame = profileData.avatarFrame || '无'
		},
		// 保存资料到持久化存储
		saveToStorage() {
			saveProfile(this.profile)
			// 如果有缓存的头像base64，保存到独立key
			if (this.cachedAvatar && this.cachedAvatar.startsWith('data:image')) {
				uni.setStorageSync(STORAGE_KEY + this.profile.uid, this.cachedAvatar)
			}
			// 同步更新账户信息
			refreshCurrentAccount()
		},
		// 选择头像
		chooseAvatar() {
			uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: (res) => {
					const filePath = res.tempFilePaths[0]
					// 尝试使用小程序 API 转为base64以持久化存储
					if (typeof uni.getFileSystemManager === 'function') {
						const fs = uni.getFileSystemManager()
						fs.readFile({
							filePath: filePath,
							encoding: 'base64',
							success: (readRes) => {
								const base64 = 'data:image/jpeg;base64,' + readRes.data
								this.profile.avatar = base64
								this.cachedAvatar = base64
								this.saveToStorage()
								uni.showToast({ title: '头像已更新', icon: 'success' })
							},
							fail: () => {
								this._handleAvatarFallback(filePath)
							}
						})
					} else {
						// H5环境使用 FileReader
						this._convertImageToBase64(filePath)
					}
				}
			})
		},
		// 头像base64转换 - H5环境
		_convertImageToBase64(url) {
			const xhr = new XMLHttpRequest()
			xhr.open('GET', url, true)
			xhr.responseType = 'blob'
			xhr.onload = () => {
				if (xhr.status === 200) {
					const reader = new FileReader()
					reader.onloadend = () => {
						const base64 = reader.result
						this.profile.avatar = base64
						this.cachedAvatar = base64
						this.saveToStorage()
						uni.showToast({ title: '头像已更新', icon: 'success' })
					}
					reader.readAsDataURL(xhr.response)
				} else {
					this._handleAvatarFallback(url)
				}
			}
			xhr.onerror = () => {
				this._handleAvatarFallback(url)
			}
			xhr.send()
		},
		// 头像回退处理
		_handleAvatarFallback(filePath) {
			// 对于H5环境，尝试使用URL作为持久化标识
			if (filePath.startsWith('blob:') || filePath.startsWith('data:')) {
				this.profile.avatar = filePath
				this.cachedAvatar = filePath
				this.saveToStorage()
			} else {
				// 如果是临时路径，保留当前头像不变
				uni.showToast({ title: '头像更新失败', icon: 'none' })
				return
			}
			uni.showToast({ title: '头像已更新', icon: 'success' })
		},
		// 编辑昵称
		editNickname() {
			this.editType = 'nickname'
			this.editModalTitle = '修改昵称'
			this.editModalPlaceholder = '请输入昵称'
			this.editModalMaxlength = 20
			this.editValue = this.profile.nickname
			this.showEditModal = true
		},
		// 编辑签名
		editSignature() {
			this.editType = 'signature'
			this.editModalTitle = '修改个性签名'
			this.editModalPlaceholder = '写点什么吧...'
			this.editModalMaxlength = 100
			this.editValue = this.profile.signature
			this.showEditModal = true
		},
		// 编辑学校
		editSchool() {
			this.editType = 'school'
			this.editModalTitle = '修改学校'
			this.editModalPlaceholder = '请输入学校名称'
			this.editModalMaxlength = 50
			this.editValue = this.profile.school
			this.showEditModal = true
		},
		// 确认编辑
		confirmEdit() {
			if (this.editType === 'nickname') {
				if (!this.editValue.trim()) {
					uni.showToast({ title: '昵称不能为空', icon: 'none' })
					return
				}
				this.profile.nickname = this.editValue.trim()
			} else if (this.editType === 'signature') {
				this.profile.signature = this.editValue.trim()
			} else if (this.editType === 'school') {
				this.profile.school = this.editValue.trim()
			}
			this.showEditModal = false
			this.saveToStorage()
			uni.showToast({ title: '修改成功', icon: 'success' })
		},
		// 确认性别
		confirmGender() {
			this.profile.gender = this.tempGender
			this.showGenderPicker = false
			this.saveToStorage()
			uni.showToast({ title: '修改成功', icon: 'success' })
		},
		// 确认头像挂件
		confirmAvatarFrame() {
			this.profile.avatarFrame = this.tempAvatarFrame
			this.showAvatarFramePicker = false
			this.saveToStorage()
			uni.showToast({ title: '修改成功', icon: 'success' })
		},
		// 显示二维码
		showQRCode() {
			uni.showToast({ title: '二维码名片', icon: 'none' })
		},
		// 显示认证信息
		showCertification() {
			uni.showToast({ title: '哔哩哔哩认证', icon: 'none' })
		},

		// ========== 自定义日历 ==========
		initCalendar() {
			// 如果已有生日，解析并定位到该月份
			if (this.profile.birthday) {
				const parts = this.profile.birthday.split('-')
				if (parts.length === 3) {
					this.calendarYear = parseInt(parts[0])
					this.calendarMonth = parseInt(parts[1])
					this.calendarDay = parseInt(parts[2])
				}
			}
			this.buildCalendarDays()
		},
		buildCalendarDays() {
			const firstDay = new Date(this.calendarYear, this.calendarMonth - 1, 1)
			// 周一为第一天：getDay() 返回 0=周日, 1=周一 ...
			// 转换为 周一=0, ..., 周日=6
			let startDay = firstDay.getDay() - 1
			if (startDay < 0) startDay = 6

			const daysInMonth = new Date(this.calendarYear, this.calendarMonth, 0).getDate()
			const totalCells = Math.ceil((startDay + daysInMonth) / 7) * 7

			this.calendarDays = []
			for (let i = 0; i < totalCells; i++) {
				if (i < startDay) {
					this.calendarDays.push(-1)
				} else if (i >= startDay + daysInMonth) {
					this.calendarDays.push(-1)
				} else {
					this.calendarDays.push(i - startDay + 1)
				}
			}
		},
		prevMonth() {
			if (this.calendarMonth === 1) {
				this.calendarMonth = 12
				this.calendarYear--
			} else {
				this.calendarMonth--
			}
			this.buildCalendarDays()
		},
		nextMonth() {
			if (this.calendarMonth === 12) {
				this.calendarMonth = 1
				this.calendarYear++
			} else {
				this.calendarMonth++
			}
			this.buildCalendarDays()
		},
		isFutureDate(day) {
			const now = new Date()
			const sel = new Date(this.calendarYear, this.calendarMonth - 1, day)
			return sel > now
		},
		selectDay(day) {
			if (day <= 0 || this.isFutureDate(day)) return
			this.calendarDay = day
		},
		confirmBirthday() {
			const m = this.calendarMonth.toString().padStart(2, '0')
			const d = this.calendarDay.toString().padStart(2, '0')
			this.profile.birthday = `${this.calendarYear}-${m}-${d}`
			this.showBirthdayCalendar = false
			this.saveToStorage()
			uni.showToast({ title: '修改成功', icon: 'success' })
		}
	}
}
</script>

<style scoped>
.page {
	width: 100%;
	height: 100vh;
	background-color: #F5F5F5;
}

.profile-scroll {
	width: 100%;
	height: 100%;
}

.profile-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
	background-color: #FFFFFF;
	border-bottom: 1rpx solid #F0F0F0;
}

.profile-item:last-child {
	border-bottom: none;
}

.profile-item-divider-top {
	margin-top: 16rpx;
}

.profile-item-label {
	font-size: 30rpx;
	color: #212121;
}

.profile-item-right {
	display: flex;
	align-items: center;
}

.profile-item-value {
	font-size: 28rpx;
	color: #212121;
	margin-right: 16rpx;
}

.profile-item-value-gray {
	color: #999999;
}

.profile-item-arrow {
	font-size: 32rpx;
	color: #CCCCCC;
}

.profile-avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	margin-right: 16rpx;
}

.profile-item-qr {
	font-size: 36rpx;
	color: #CCCCCC;
	margin-right: 16rpx;
}

.bottom-space {
	height: 40rpx;
}

/* 选择器遮罩 */
.picker-mask {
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

.picker-content {
	width: 100%;
	background-color: #FFFFFF;
	border-radius: 24rpx 24rpx 0 0;
	padding-bottom: env(safe-area-inset-bottom);
}

.picker-content-large {
	max-height: 70vh;
	overflow-y: auto;
}

.picker-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
	border-bottom: 1rpx solid #F0F0F0;
}

.picker-cancel {
	font-size: 28rpx;
	color: #999999;
}

.picker-title {
	font-size: 30rpx;
	font-weight: bold;
	color: #212121;
}

.picker-confirm {
	font-size: 28rpx;
	color: #FB7299;
}

/* 性别选择器 */
.picker-options {
	padding: 16rpx 0;
}

.picker-option {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
}

.picker-option.active {
	background-color: #FFF0F5;
}

.picker-option-text {
	font-size: 30rpx;
	color: #212121;
}

.picker-check {
	font-size: 32rpx;
	color: #FB7299;
}

/* 头像挂件网格 */
.avatar-frame-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 24rpx;
	padding: 32rpx;
}

.avatar-frame-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	padding: 24rpx 16rpx;
	border-radius: 16rpx;
	border: 2rpx solid transparent;
}

.avatar-frame-item.active {
	border-color: #FB7299;
	background-color: #FFF0F5;
}

.avatar-frame-preview {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	margin-bottom: 12rpx;
}

.avatar-frame-icon {
	font-size: 40rpx;
}

.avatar-frame-name {
	font-size: 24rpx;
	color: #666666;
}

/* 编辑弹窗 */
.edit-modal {
	width: 600rpx;
	margin: 0 auto;
	background-color: #FFFFFF;
	border-radius: 24rpx;
	overflow: hidden;
}

.edit-modal-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
	border-bottom: 1rpx solid #F0F0F0;
}

.edit-modal-title {
	font-size: 30rpx;
	font-weight: bold;
	color: #212121;
}

.edit-modal-close {
	font-size: 40rpx;
	color: #999999;
	line-height: 1;
}

.edit-modal-body {
	padding: 32rpx;
}

.edit-input {
	width: 100%;
	height: 80rpx;
	background-color: #F5F5F5;
	border-radius: 12rpx;
	padding: 0 24rpx;
	font-size: 28rpx;
	color: #212121;
}

.edit-modal-footer {
	display: flex;
	border-top: 1rpx solid #F0F0F0;
}

.edit-modal-btn {
	flex: 1;
	padding: 28rpx 0;
	text-align: center;
}

.edit-modal-btn-cancel {
	border-right: 1rpx solid #F0F0F0;
}

.edit-modal-btn-confirm {
	background-color: #FB7299;
}

.edit-modal-btn-text {
	font-size: 28rpx;
	color: #212121;
}

.edit-modal-btn-confirm .edit-modal-btn-text {
	color: #FFFFFF;
}

/* ========== 自定义生日日历 ========== */
.birthday-mask {
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	background-color: rgba(0, 0, 0, 0.5);
	z-index: 1001;
	display: flex;
	align-items: center;
	justify-content: center;
}

.birthday-popup {
	width: 600rpx;
	background-color: #FFFFFF;
	border-radius: 16rpx;
	overflow: hidden;
}

.birthday-title {
	font-size: 30rpx;
	color: #212121;
	text-align: center;
	padding: 24rpx 0;
	border-bottom: 1rpx solid #F0F0F0;
}

.birthday-header {
	background-color: #FB7299;
	padding: 32rpx;
	text-align: left;
}

.birthday-year {
	display: block;
	font-size: 28rpx;
	color: #FFFFFF;
	opacity: 0.8;
}

.birthday-date {
	display: block;
	font-size: 52rpx;
	font-weight: bold;
	color: #FFFFFF;
	margin-top: 8rpx;
}

.calendar-nav {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 20rpx 24rpx;
}

.calendar-nav-btn {
	font-size: 36rpx;
	color: #212121;
	padding: 8rpx 16rpx;
}

.calendar-nav-title {
	font-size: 28rpx;
	color: #212121;
	font-weight: bold;
}

.calendar-weekdays {
	display: flex;
	padding: 12rpx 16rpx 8rpx;
}

.calendar-weekday {
	flex: 1;
	text-align: center;
	font-size: 24rpx;
	color: #999999;
}

.calendar-days {
	display: flex;
	flex-wrap: wrap;
	padding: 0 16rpx 16rpx;
}

.calendar-day {
	width: 14.28%;
	height: 72rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.calendar-day-text {
	font-size: 26rpx;
	color: #212121;
	width: 60rpx;
	height: 60rpx;
	line-height: 60rpx;
	text-align: center;
	border-radius: 50%;
}

.calendar-day:not(.calendar-day-empty):not(.calendar-day-future) .calendar-day-text:active {
	background-color: #FB7299;
	color: #FFFFFF;
}

.calendar-day-today .calendar-day-text {
	background-color: #FB7299;
	color: #FFFFFF;
}

.calendar-day-future .calendar-day-text {
	color: #CCCCCC;
}

.calendar-day-empty .calendar-day-text {
	visibility: hidden;
}

.birthday-footer {
	padding: 24rpx;
	text-align: center;
	border-top: 1rpx solid #F0F0F0;
}

.birthday-confirm-text {
	font-size: 30rpx;
	color: #212121;
}
</style>
