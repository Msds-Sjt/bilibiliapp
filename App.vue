<script>
	export default {
		globalData: {
			isDarkMode: false
		},
		onLaunch: function() {
			console.log('App Launch')
			// 读取夜间模式偏好
			const savedDarkMode = uni.getStorageSync('isDarkMode')
			if (savedDarkMode === 'true') {
				this.globalData.isDarkMode = true
			}
			// 监听中间按钮点击
			uni.onTabBarMidButtonTap(() => {
				uni.navigateTo({
					url: '/pages/publish/publish'
				})
			})
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/* 每个页面公共css */
	
	/* 全局夜间模式变量 */
	page {
		--bg-color: #FFFFFF;
		--bg-color-secondary: #F5F5F5;
		--text-color: #333333;
		--text-color-secondary: #666666;
		--text-color-tertiary: #999999;
		--border-color: #E5E5E5;
		--card-bg: #FFFFFF;
	}
	
	page.dark-mode {
		--bg-color: #1a1a1a;
		--bg-color-secondary: #2a2a2a;
		--text-color: #f5f5f5;
		--text-color-secondary: #e0e0e0;
		--text-color-tertiary: #888888;
		--border-color: #3a3a3a;
		--card-bg: #2a2a2a;
	}
	
	/* 全局夜间模式样式 */
	page.dark-mode {
		background-color: #1a1a1a !important;
	}
</style>