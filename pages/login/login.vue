<template>
	<view class="page">
		<view class="login-container">
			<!-- Logo 区域 -->
			<view class="logo-area">
				<image class="logo" src="/static/bilibililogo.png" mode="aspectFill" />
				<text class="app-name">bilibili</text>
			</view>
			
			<!-- Tab 切换 -->
			<view class="tabs">
				<view class="tab-item" :class="{ active: activeTab === 0 }" @click="activeTab = 0">
					<text class="tab-text" :class="{ active: activeTab === 0 }">登录</text>
				</view>
				<view class="tab-item" :class="{ active: activeTab === 1 }" @click="activeTab = 1">
					<text class="tab-text" :class="{ active: activeTab === 1 }">注册</text>
				</view>
			</view>
			
			<!-- 登录表单 -->
			<view v-if="activeTab === 0" class="form-area">
				<view class="input-group">
					<view class="input-wrapper">
					<text class="input-prefix">+86</text>
					<input class="input" type="number" maxlength="11" placeholder="请输入手机号" v-model="phone" />
				</view>
				</view>
				<view class="input-group">
					<view class="input-wrapper">
						<text class="input-prefix">密码</text>
						<input class="input" type="password" placeholder="请输入密码" v-model="password" autocomplete="new-password" />
					</view>
				</view>
				<view class="login-btn" :class="{ active: canLogin }" @click="handleLogin">
					<text class="login-btn-text">登录</text>
				</view>
				<view class="agreement">
					<text class="agreement-text">
						登录即代表你同意
						<text class="agreement-link">《用户协议》</text>和<text class="agreement-link">《隐私政策》</text>
					</text>
				</view>
			</view>
			
			<!-- 注册表单 -->
			<view v-else class="form-area">
				<view class="input-group">
					<view class="input-wrapper">
					<text class="input-prefix">昵称</text>
					<input class="input" type="text" placeholder="请输入昵称" v-model="regUsername" autocomplete="off" />
				</view>
			</view>
			<view class="input-group">
				<view class="input-wrapper">
					<text class="input-prefix">+86</text>
					<input class="input" type="number" maxlength="11" placeholder="请输入手机号" v-model="regPhone" />
				</view>
			</view>
			<view class="input-group">
				<view class="input-wrapper">
					<text class="input-prefix">密码</text>
					<input class="input" type="password" placeholder="请设置密码（6位以上）" v-model="regPassword" autocomplete="new-password" />
				</view>
			</view>
				<view class="login-btn" :class="{ active: canRegister }" @click="handleRegister">
					<text class="login-btn-text">注册</text>
				</view>
				<view class="agreement">
					<text class="agreement-text">
						注册即代表你同意
						<text class="agreement-link">《用户协议》</text>和<text class="agreement-link">《隐私政策》</text>
					</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { login, register } from '@/data/users.js'

export default {
	data() {
		return {
			activeTab: 0,
			phone: '',
			password: '',
			regUsername: '',
			regPhone: '',
			regPassword: ''
		}
	},
	computed: {
		canLogin() {
			return this.phone.length === 11 && this.password.length >= 6
		},
		canRegister() {
			return this.regUsername && this.regPhone.length === 11 && this.regPassword.length >= 6
		}
	},
	methods: {
		// 清除浏览器自动填充的内容
		clearAutoFill() {
			// 当输入框获得焦点时，如果是浏览器自动填充的陌生手机号，清空它
			const autoFilledPhone = this.phone
			if (autoFilledPhone && autoFilledPhone.length !== 11 && !autoFilledPhone.startsWith('1')) {
				this.phone = ''
			}
		},
		handleLogin() {
			if (!this.canLogin) {
				uni.showToast({ title: '请输入11位手机号和6位以上密码', icon: 'none' })
				return
			}
			const result = login(this.phone, this.password)
			if (result.success) {
				uni.showToast({ title: '登录成功', icon: 'success' })
				setTimeout(() => {
					uni.switchTab({ url: '/pages/index/index' })
				}, 1000)
			} else {
				uni.showToast({ title: result.message, icon: 'none' })
			}
		},
		handleRegister() {
			if (!this.canRegister) {
				uni.showToast({ title: '请填写完整信息', icon: 'none' })
				return
			}
			const result = register(this.regUsername, this.regPhone, this.regPassword)
			if (result.success) {
				uni.showToast({ title: '注册成功，请登录', icon: 'success' })
				this.activeTab = 0
				this.phone = this.regPhone
				this.password = ''
				this.regUsername = ''
				this.regPhone = ''
				this.regPassword = ''
			} else {
				uni.showToast({ title: result.message, icon: 'none' })
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.page {
	background-color: $bili-bg-color;
	min-height: 100vh;
}

.login-container {
	padding: $bili-spacing-xxl $bili-spacing-xl;
}

.logo-area {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-top: 80rpx;
	margin-bottom: 60rpx;
}

.logo {
	width: 120rpx;
	height: 120rpx;
	border-radius: $bili-radius-lg;
}

.app-name {
	font-size: $bili-font-size-xxl;
	color: $bili-color-primary;
	font-weight: bold;
	margin-top: $bili-spacing-base;
}

/* Tab 切换 */
.tabs {
	display: flex;
	justify-content: center;
	margin-bottom: 40rpx;
}

.tab-item {
	padding: $bili-spacing-base $bili-spacing-xl;
}

.tab-text {
	font-size: $bili-font-size-xl;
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
	width: 60rpx;
	height: 4rpx;
	background-color: $bili-color-primary;
	border-radius: 2rpx;
}

/* 表单 */
.form-area {
	margin-bottom: 60rpx;
}

.input-group {
	margin-bottom: $bili-spacing-lg;
}

.input-wrapper {
	display: flex;
	align-items: center;
	border-bottom: 1rpx solid $bili-border-color;
	padding-bottom: $bili-spacing-sm;
}

.input-prefix {
	font-size: $bili-font-size-base;
	color: $bili-text-color;
	margin-right: $bili-spacing-base;
}

.input {
	flex: 1;
	font-size: $bili-font-size-base;
	color: $bili-text-color;
}

/* 按钮 */
.login-btn {
	background-color: $bili-bg-color-tag;
	border-radius: $bili-radius-lg;
	padding: $bili-spacing-lg 0;
	text-align: center;
	margin-bottom: $bili-spacing-xl;
	transition: all 0.3s;
}

.login-btn.active {
	background-color: $bili-color-primary;
}

.login-btn-text {
	font-size: $bili-font-size-lg;
	color: $bili-text-color-white;
}

/* 协议 */
.agreement {
	text-align: center;
}

.agreement-text {
	font-size: $bili-font-size-xs;
	color: $bili-text-color-secondary;
}

.agreement-link {
	color: $bili-color-primary;
}
</style>