<template>
	<view class="page">
		<scroll-view class="settings-scroll" scroll-y>
			<!-- 账号资料 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('账号资料')">
					<text class="settings-item-text">账号资料</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 安全隐私 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('安全隐私')">
					<text class="settings-item-text">安全隐私</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 收货信息 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('收货信息')">
					<text class="settings-item-text">收货信息</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 分屏画面设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('分屏画面设置')">
					<text class="settings-item-text">分屏画面设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 首页推荐设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('首页推荐设置')">
					<view class="settings-item-left">
						<text class="settings-item-text">首页推荐设置</text>
						<text class="settings-item-desc">双列/Wi-Fi免流/移动网络下自动播放</text>
					</view>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 首页头像插入设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('首页头像插入设置')">
					<text class="settings-item-text">首页头像插入设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 播放设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('播放设置')">
					<text class="settings-item-text">播放设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 离线设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('离线设置')">
					<text class="settings-item-text">离线设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 追番/追剧设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('追番/追剧设置')">
					<text class="settings-item-text">追番/追剧设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 推送设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('推送设置')">
					<text class="settings-item-text">推送设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 消息设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('消息设置')">
					<text class="settings-item-text">消息设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 下载管理 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('下载管理')">
					<text class="settings-item-text">下载管理</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 清理存储空间 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('清理存储空间')">
					<text class="settings-item-text">清理存储空间</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 其他设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('其他设置')">
					<text class="settings-item-text">其他设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 定时关闭 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('定时关闭')">
					<view class="settings-item-left">
						<text class="settings-item-text">定时关闭</text>
						<text class="settings-item-desc">不开启</text>
					</view>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 睡眠提醒 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('睡眠提醒')">
					<view class="settings-item-left">
						<text class="settings-item-text">睡眠提醒</text>
						<text class="settings-item-desc">不提醒</text>
					</view>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 深色设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('深色设置')">
					<text class="settings-item-text">深色设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 我的客服 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('我的客服')">
					<text class="settings-item-text">我的客服</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 关于哔哩哔哩 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('关于哔哩哔哩')">
					<text class="settings-item-text">关于哔哩哔哩</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 商务合作 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('商务合作')">
					<text class="settings-item-text">商务合作</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 用户协议 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('用户协议')">
					<text class="settings-item-text">用户协议</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 隐私政策 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('隐私政策')">
					<text class="settings-item-text">隐私政策</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 隐私权限设置 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('隐私权限设置')">
					<text class="settings-item-text">隐私权限设置</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 个人信息收集清单 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('个人信息收集清单')">
					<text class="settings-item-text">个人信息收集清单</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 第三方信息共享清单 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('第三方信息共享清单')">
					<text class="settings-item-text">第三方信息共享清单</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 哔哩哔哩（基本功能）隐私政策 -->
			<view class="settings-group">
				<view class="settings-item" @click="handleItem('哔哩哔哩（基本功能）隐私政策')">
					<text class="settings-item-text">哔哩哔哩（基本功能）隐私政策</text>
					<text class="settings-item-arrow">›</text>
				</view>
			</view>

			<!-- 账号切换 -->
			<view class="settings-group">
				<view class="settings-item settings-item-center" @click="handleItem('账号切换')">
					<text class="settings-item-text settings-item-text-center">账号切换</text>
				</view>
			</view>

			<!-- 退出登录 -->
			<view class="settings-group">
				<view class="settings-item settings-item-center settings-item-logout" @click="handleLogout">
					<text class="settings-item-text settings-item-text-center settings-item-text-logout">退出登录</text>
				</view>
			</view>

			<!-- 底部留白 -->
			<view class="bottom-space"></view>
		</scroll-view>
	</view>
</template>

<script>
import { logout } from '@/data/users.js'

export default {
	data() {
		return {}
	},
	methods: {
		handleItem(name) {
			if (name === '账号资料') {
				uni.navigateTo({ url: '/pages/profile/profile' })
			} else if (name === '安全隐私') {
				uni.navigateTo({ url: '/pages/security/security' })
			} else if (name === '收货信息') {
				uni.navigateTo({ url: '/pages/address/address' })
			} else {
				uni.showToast({ title: name, icon: 'none' })
			}
		},
		handleLogout() {
			uni.showModal({
				title: '提示',
				content: '确定要退出登录吗？',
				success: (res) => {
					if (res.confirm) {
						logout()
						uni.showToast({ title: '已退出登录', icon: 'none' })
						setTimeout(() => {
							uni.navigateBack()
						}, 1000)
					}
				}
			})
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

.settings-scroll {
	width: 100%;
	height: 100%;
}

.settings-group {
	background-color: #FFFFFF;
	margin-top: 16rpx;
}

.settings-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 28rpx 32rpx;
	border-bottom: 1rpx solid #F0F0F0;
}

.settings-item:last-child {
	border-bottom: none;
}

.settings-item-center {
	justify-content: center;
}

.settings-item-left {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.settings-item-text {
	font-size: 30rpx;
	color: #212121;
}

.settings-item-text-center {
	text-align: center;
}

.settings-item-text-logout {
	color: #FB7299;
}

.settings-item-desc {
	font-size: 24rpx;
	color: #999999;
	margin-top: 8rpx;
}

.settings-item-arrow {
	font-size: 32rpx;
	color: #CCCCCC;
	margin-left: 16rpx;
}

.settings-item-logout {
	border-bottom: none;
}

.bottom-space {
	height: 40rpx;
}
</style>
